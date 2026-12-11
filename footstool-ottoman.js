// Asset: footstool_ottoman | Pack: interior | OpenPoly3D V1.0 Recipe
// Tufted storage footstool ottoman with hinged cushioned lid, recessed cedar-lined well,
// turned splayed wooden legs with brass ferrules, side handles, and optional slatted lower shelf.

export const meta = {
    id: 'footstool_ottoman',
    name: 'Tufted Storage Footstool Ottoman',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_footstool', 'openable_storage', 'surface_placement'],
    sceneTags: ['ottoman', 'footstool', 'furniture', 'interior', 'living_room', 'seating', 'storage', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_walnut', options: ['sage_walnut', 'cognac_leather', 'royal_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.70, min: 0.56, max: 0.88, step: 0.08 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Sage & Walnut Ottoman', values: { colorway: 'sage_walnut', accentColor: '', widthSpan: 0.70, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cognac Footstool', values: { colorway: 'cognac_leather', accentColor: '', widthSpan: 0.56, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Royal Storage Bench', values: { colorway: 'royal_velvet', accentColor: '', widthSpan: 0.88, hasLowerShelf: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Storage Glow', values: { colorway: 'sage_walnut', accentColor: '#FF9E2C', widthSpan: 0.72, hasLowerShelf: true, openAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Base Leather Pouf', values: { colorway: 'cognac_leather', accentColor: '#00E5FF', widthSpan: 0.76, hasLowerShelf: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mid_century_armchair', 'walnut_coffee_table', 'woven_floor_rug', 'brass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_walnut', 'cognac_leather', 'royal_velvet'], 'sage_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.56, 0.88, 0.70);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_walnut: {
            fabric: '#557A66', piping: '#3D5B4B', wood: '#7D4F2B', brass: '#D4A24C',
            lining: '#EFE6D5', blanket: '#D6B88D', book: '#9E3E44', glow: '#FF9E2C'
        },
        cognac_leather: {
            fabric: '#9E5831', piping: '#6E391D', wood: '#4D3222', brass: '#D9A74A',
            lining: '#E9DFCF', blanket: '#4A6670', book: '#355A4A', glow: '#FFB347'
        },
        royal_velvet: {
            fabric: '#365285', piping: '#24385E', wood: '#5A3A26', brass: '#DFB256',
            lining: '#F2EBE0', blanket: '#C96858', book: '#2F4D6D', glow: '#FFD07A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatH: 0.44 * S,
        bodyW: widthSpan * S,
        bodyD: 0.48 * S,
        legH: 0.155 * S,
        legInsetX: 0.075 * S,
        legInsetZ: 0.075 * S,
        plinthH: 0.042 * S,
        boxH: 0.150 * S,
        wallThick: 0.036 * S,
        cavityDepth: 0.118 * S,
        lidH: 0.102 * S,
        lidOverhang: 0.014 * S,
        shelfY: 0.068 * S,
        rButton: 0.015 * S,
        rStud: 0.0065 * S,
        rHandle: 0.0075 * S,
        rPin: 0.0065 * S,
        maxOpenDeg: 78,
        hasLowerShelf
    });

    const plinthBotY = L.legH - 0.008 * S;
    const plinthCenterY = plinthBotY + L.plinthH * 0.5;
    const boxBotY = plinthBotY + L.plinthH - 0.008 * S;
    const boxCenterY = boxBotY + L.boxH * 0.5;
    const boxTopY = boxBotY + L.boxH;
    const cavityFloorY = boxTopY - L.cavityDepth;
    const lidHingeY = boxTopY + 0.004 * S;
    const lidHingeZ = -L.bodyD * 0.5 + 0.014 * S;
    const lidCenterZFromHinge = L.bodyD * 0.5 - 0.014 * S;
    const lidTopLocalY = L.lidH + 0.006 * S;

    const isLeather = colorway === 'cognac_leather';
    const matFabric = makeMat('mat_ottoman_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: isLeather ? 0.72 : 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: isLeather ? 'leather' : 'cloth_fold'
    });
    const matPiping = makeMat('mat_ottoman_piping', 'cloth_accent', {
        color: pal.piping,
        roughness: isLeather ? 0.68 : 0.80,
        metalness: 0.02,
        microTexture: true,
        microKind: isLeather ? 'leather' : 'cloth_fold'
    });
    const matWood = makeMat('mat_ottoman_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_ottoman_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLining = makeMat('mat_ottoman_lining', 'secondary_trim', {
        color: pal.lining,
        roughness: 0.88,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth'
    });
    const matBlanket = makeMat('mat_ottoman_blanket', 'cloth_accent', {
        color: pal.blanket,
        roughness: 0.90,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matBook = makeMat('mat_ottoman_book', 'secondary_trim', {
        color: pal.book,
        roughness: 0.76,
        metalness: 0.02,
        microTexture: true,
        microKind: 'leather'
    });
    const matGlow = makeMat('mat_ottoman_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ottoman_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C9963E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5E3D12';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F5DA93';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3C240B';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.38, w - 48);
        ctx.font = '600 18px sans-serif';
        ctx.fillText('HANDCRAFTED', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
        const g = rHex(applied.accentColor, p.glow);
        const leatherMode = applied.colorway === 'cognac_leather';
        if (matByName.mat_ottoman_fabric) {
            matByName.mat_ottoman_fabric.color.set(p.fabric);
            setBasePbr(matByName.mat_ottoman_fabric, { roughness: leatherMode ? 0.72 : 0.86 });
        }
        if (matByName.mat_ottoman_piping) {
            matByName.mat_ottoman_piping.color.set(p.piping);
            setBasePbr(matByName.mat_ottoman_piping, { roughness: leatherMode ? 0.68 : 0.80 });
        }
        if (matByName.mat_ottoman_wood) matByName.mat_ottoman_wood.color.set(p.wood);
        if (matByName.mat_ottoman_brass) matByName.mat_ottoman_brass.color.set(p.brass);
        if (matByName.mat_ottoman_lining) matByName.mat_ottoman_lining.color.set(p.lining);
        if (matByName.mat_ottoman_blanket) matByName.mat_ottoman_blanket.color.set(p.blanket);
        if (matByName.mat_ottoman_book) matByName.mat_ottoman_book.color.set(p.book);
        if (matByName.mat_ottoman_glow) {
            matByName.mat_ottoman_glow.color.set(g);
            setDayEmissive(matByName.mat_ottoman_glow, g, 0.08);
            setNightEmissive(matByName.mat_ottoman_glow, g, 1.45);
        }
    });

    // 1. Solid Wooden Plinth Base & Turned Splayed Legs with Brass Ferrules
    const plinthMesh = markNamedPart(makeMesh(
        'ottoman_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, L.plinthH, L.bodyD + 0.012 * S, 0.010 * S, 2, roleProfile.smoothness || 2.45)),
        matWood
    ));
    plinthMesh.position.set(0, plinthCenterY, 0);
    animGroup.add(plinthMesh);

    const nightStrip = makeMesh(
        'ottoman_under_glow_strip',
        makeRoundedBox(L.bodyW * 0.56, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    nightStrip.position.set(0, plinthBotY + 0.002 * S, L.bodyD * 0.5 - 0.026 * S);
    animGroup.add(nightStrip);

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.015 * S, 0],
        [0.018 * S, 0.042 * S],
        [0.022 * S, 0.085 * S],
        [0.029 * S, L.legH + 0.016 * S],
        [0, L.legH + 0.016 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0165 * S, 0],
        [0.0195 * S, 0.044 * S],
        [0.0175 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 10);
    const legPosX = L.bodyW * 0.5 - L.legInsetX;
    const legPosZ = L.bodyD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const legGrp = makeOffsetGroup(animGroup, `ottoman_leg_grp_${tag}`, {
                pos: [sx * legPosX, 0, sz * legPosZ],
                rot: [sz * 0.075, 0, -sx * 0.075]
            });
            const leg = markNamedPart(makeMesh(`ottoman_leg_${tag}`, legGeo, matWood));
            const fer = makeMesh(`ottoman_ferrule_${tag}`, ferruleGeo, matBrass);
            legGrp.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Optional Slatted Lower Wood Shelf (Structural Silhouette Knob)
    if (L.hasLowerShelf) {
        const shelfSpanX = legPosX * 2 + 0.018 * S;
        const shelfSpanZ = legPosZ * 2 + 0.018 * S;
        for (const sz of [-1, 1]) {
            const rail = markNamedPart(makeMesh(
                `ottoman_shelf_rail_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(shelfSpanX, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5),
                matWood
            ));
            rail.position.set(0, L.shelfY, sz * legPosZ);
            animGroup.add(rail);
        }
        for (const sx of [-1, 1]) {
            const sideRail = makeMesh(
                `ottoman_shelf_side_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.024 * S, 0.022 * S, shelfSpanZ - 0.012 * S, 0.005 * S, 1, 2.5),
                matWood
            );
            sideRail.position.set(sx * legPosX, L.shelfY, 0);
            animGroup.add(sideRail);
        }
        const slatCount = Math.max(5, Math.round(L.bodyW / (0.115 * S)));
        const slatUsableW = (legPosX - 0.032 * S) * 2;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? (i / (slatCount - 1) - 0.5) : 0;
            const slat = makeMesh(
                `ottoman_shelf_slat_${i + 1}`,
                makeRoundedBox(0.038 * S, 0.014 * S, shelfSpanZ - 0.026 * S, 0.004 * S, 1, 2.5),
                matWood
            );
            slat.position.set(u * slatUsableW, L.shelfY + 0.009 * S, 0);
            animGroup.add(slat);
        }
    }

    // 3. Upholstered Storage Box with True Upward-Opening Recessed Cavity
    const storageBox = markNamedPart(makeMesh(
        'ottoman_storage_box',
        makeRecessedPanel(L.bodyW, L.boxH, L.bodyD, L.wallThick, L.cavityDepth, 0.012 * S, { upAxis: '+y' }),
        matFabric
    ));
    storageBox.position.set(0, boxCenterY, 0);
    animGroup.add(storageBox);

    // Interior Lining, Courtesy LED Bar & Cozy Stored Items
    const innerW = L.bodyW - L.wallThick * 2 - 0.012 * S;
    const innerD = L.bodyD - L.wallThick * 2 - 0.012 * S;
    const floorLiner = makeMesh(
        'ottoman_interior_liner',
        makeRoundedBox(innerW, 0.014 * S, innerD, 0.004 * S, 1, 2.5),
        matLining
    );
    floorLiner.position.set(0, cavityFloorY + 0.007 * S, 0);
    animGroup.add(floorLiner);

    const interiorLed = makeMesh(
        'ottoman_interior_led_bar',
        makeRoundedBox(innerW * 0.48, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    interiorLed.position.set(0, boxTopY - 0.018 * S, innerD * 0.5 - 0.006 * S);
    animGroup.add(interiorLed);

    const blanketBase = markNamedPart(makeMesh(
        'ottoman_folded_blanket',
        makeRoundedBox(innerW * 0.50, 0.056 * S, innerD * 0.72, 0.020 * S, 2, 2.2),
        matBlanket
    ));
    blanketBase.position.set(-innerW * 0.21, cavityFloorY + 0.040 * S, 0.006 * S);
    blanketBase.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(blanketBase);

    const blanketFold = makeMesh(
        'ottoman_blanket_top_fold',
        makeRoundedBox(innerW * 0.44, 0.028 * S, innerD * 0.64, 0.012 * S, 2, 2.2),
        matLining
    );
    blanketFold.position.set(-innerW * 0.20, cavityFloorY + 0.072 * S, 0.004 * S);
    blanketFold.rotation.y = 0.04;
    animGroup.add(blanketFold);

    const storedBook = makeMesh(
        'ottoman_stored_book',
        makeRoundedBox(innerW * 0.34, 0.030 * S, innerD * 0.58, 0.005 * S, 1, 2.6),
        matBook
    );
    storedBook.position.set(innerW * 0.24, cavityFloorY + 0.028 * S, -0.010 * S);
    storedBook.rotation.y = -0.07;
    animGroup.add(storedBook);

    // 4. Perimeter Brass Nailhead Studs (Front, Back, and Sides)
    const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);
    const studY = boxBotY + 0.020 * S;
    const frontStudCount = Math.max(7, Math.round(L.bodyW / (0.082 * S)));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < frontStudCount; i++) {
            const u = (i / (frontStudCount - 1) - 0.5) * (L.bodyW - 0.08 * S);
            const stud = makeMesh(`ottoman_stud_${tag}_${i + 1}`, studGeo, matBrass, false);
            stud.position.set(u, studY, sz * (L.bodyD * 0.5 + 0.002 * S));
            animGroup.add(stud);
        }
    }
    const sideStudCount = 5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (let i = 0; i < sideStudCount; i++) {
            const v = (i / (sideStudCount - 1) - 0.5) * (L.bodyD - 0.08 * S);
            const stud = makeMesh(`ottoman_stud_${tag}_${i + 1}`, studGeo, matBrass, false);
            stud.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), studY, v);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 5. Sculpted Brass Side Carrying Handles (+X and -X)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.bodyW * 0.5 + 0.003 * S);
        const plate = markNamedPart(makeMesh(
            `ottoman_handle_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.135 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        plate.position.set(hx, boxCenterY + 0.008 * S, 0);
        animGroup.add(plate);

        const bailPts = [
            [hx, boxCenterY + 0.012 * S, -0.048 * S],
            [hx + sx * 0.024 * S, boxCenterY + 0.004 * S, -0.046 * S],
            [hx + sx * 0.028 * S, boxCenterY - 0.014 * S, 0],
            [hx + sx * 0.024 * S, boxCenterY + 0.004 * S, 0.046 * S],
            [hx, boxCenterY + 0.012 * S, 0.048 * S]
        ];
        const bail = makeMesh(
            `ottoman_handle_bail_${tag}`,
            makeTaperedTube(bailPts, L.rHandle, 12, 8),
            matBrass
        );
        animGroup.add(bail);
    }

    // 6. Back 3/4 Polish: Rear Brass Maker's Plaque & Lower Hinge Leaves (-Z Face)
    const plaqueFrame = markNamedPart(makeMesh(
        'ottoman_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, plinthMesh, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('ottoman_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.080 * S, 0.024 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const hingeSpreadX = L.bodyW * 0.28;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lowerLeaf = makeMesh(
            `ottoman_hinge_lower_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        lowerLeaf.position.set(sx * hingeSpreadX, boxTopY - 0.018 * S, -L.bodyD * 0.5 - 0.002 * S);
        animGroup.add(lowerLeaf);
    }

    // 7. Hinged Tufted Cushion Lid (Zeroed lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));

    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * (L.maxOpenDeg * Math.PI / 180), 0, 0]
    });

    // Coaxial Brass Hinge Pins & Upper Strap Leaves
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.056 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pin = makeMesh(`ottoman_hinge_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sx * hingeSpreadX, 0, -0.015 * S);
        const upperLeaf = makeMesh(
            `ottoman_hinge_upper_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.030 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
            matBrass
        );
        upperLeaf.position.set(sx * hingeSpreadX, 0.016 * S, -0.016 * S);
        lidOff.add(pin, upperLeaf);
    }
    pinGeo.dispose();

    // Lid Wooden Under-Panel (Seats neatly above cavity rim)
    const lidUnderFrame = makeMesh(
        'ottoman_lid_underframe',
        makeRoundedBox(L.bodyW - 0.020 * S, 0.018 * S, L.bodyD - 0.020 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    lidUnderFrame.position.set(0, 0.005 * S, lidCenterZFromHinge);
    lidOff.add(lidUnderFrame);

    // Plush G2 Rounded Cushion Top
    const lidW = L.bodyW + L.lidOverhang * 2;
    const lidD = L.bodyD + L.lidOverhang * 2;
    const lidCushion = markNamedPart(makeMesh(
        'ottoman_lid_cushion',
        makeRoundedBox(lidW, L.lidH, lidD, 0.040 * S, 3, 2.22),
        matFabric
    ));
    lidCushion.position.set(0, L.lidH * 0.5 + 0.006 * S, lidCenterZFromHinge);
    lidOff.add(lidCushion);

    // Contrast Welt Piping Band around Lower Cushion Seam
    const pipeHalfW = lidW * 0.5 - 0.004 * S;
    const pipeHalfD = lidD * 0.5 - 0.004 * S;
    const pipeY = 0.016 * S;
    const pipePts = [
        [-pipeHalfW, pipeY, lidCenterZFromHinge - pipeHalfD],
        [pipeHalfW, pipeY, lidCenterZFromHinge - pipeHalfD],
        [pipeHalfW, pipeY, lidCenterZFromHinge + pipeHalfD],
        [-pipeHalfW, pipeY, lidCenterZFromHinge + pipeHalfD]
    ];
    const weltPiping = makeMesh(
        'ottoman_lid_piping',
        makeTaperedTube(pipePts, 0.0085 * S, 24, 8, { closed: true }),
        matPiping
    );
    lidOff.add(weltPiping);

    // Top-Down Diamond Tufting Buttons & Stitched Crease Ribs
    const tuftCols = widthSpan >= 0.78 ? 4 : 3;
    const tuftRows = 2;
    const tuftSpanX = lidW * 0.58;
    const tuftSpanZ = lidD * 0.44;
    const btnGeo = new THREE.SphereGeometry(L.rButton, 8, 6);
    btnGeo.scale(1.0, 0.55, 1.0);
    const dimpleGeo = new THREE.CylinderGeometry(L.rButton * 1.45, L.rButton * 1.05, 0.008 * S, 8);

    const tuftCoords = [];
    for (let r = 0; r < tuftRows; r++) {
        const vz = (r / (tuftRows - 1) - 0.5) * tuftSpanZ;
        for (let c = 0; c < tuftCols; c++) {
            const ux = tuftCols > 1 ? (c / (tuftCols - 1) - 0.5) * tuftSpanX : 0;
            const bx = ux;
            const bz = lidCenterZFromHinge + vz;
            tuftCoords.push([bx, bz]);
            const dimple = makeMesh(`ottoman_tuft_dimple_${r}_${c}`, dimpleGeo, matPiping, false);
            dimple.position.set(bx, lidTopLocalY - 0.002 * S, bz);
            const btn = makeMesh(`ottoman_tuft_btn_${r}_${c}`, btnGeo, matPiping);
            btn.position.set(bx, lidTopLocalY + 0.003 * S, bz);
            lidOff.add(dimple, btn);
        }
    }
    btnGeo.dispose();
    dimpleGeo.dispose();

    // Subtle Diagonal Tufting Crease Seams between Adjacent Buttons
    for (let c = 0; c < tuftCols - 1; c++) {
        const p00 = tuftCoords[c];
        const p01 = tuftCoords[c + 1];
        const p10 = tuftCoords[tuftCols + c];
        const p11 = tuftCoords[tuftCols + c + 1];
        const seamA = makeMesh(
            `ottoman_tuft_seam_a_${c}`,
            makeTaperedTube([[p00[0], lidTopLocalY + 0.001 * S, p00[1]], [p11[0], lidTopLocalY + 0.001 * S, p11[1]]], 0.0038 * S, 6, 6),
            matPiping, false
        );
        const seamB = makeMesh(
            `ottoman_tuft_seam_b_${c}`,
            makeTaperedTube([[p01[0], lidTopLocalY + 0.001 * S, p01[1]], [p10[0], lidTopLocalY + 0.001 * S, p10[1]]], 0.0038 * S, 6, 6),
            matPiping, false
        );
        lidOff.add(seamA, seamB);
    }

    // Front Brass Thumb-Lift Pull Tab (+Z Lid Rim)
    const frontPull = markNamedPart(makeMesh(
        'ottoman_lid_front_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
        matBrass
    ));
    frontPull.position.set(0, 0.018 * S, lidCenterZFromHinge + lidD * 0.5 + 0.004 * S);
    lidOff.add(frontPull);

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('seat_point', lidOff, [0, lidTopLocalY, lidCenterZFromHinge], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('top_stack', lidOff, [0, lidTopLocalY, lidCenterZFromHinge], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.014 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider([plinthMesh, storageBox], { name: 'col_ottoman_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidCushion, { name: 'col_ottoman_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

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