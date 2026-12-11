// Asset: square_ottoman | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic square storage ottoman with hinged tufted cushion lid, turned walnut legs, and brass hardware.
// Rig: hinge_mechanism (lid_pivot) | Alignment: bottom-only | 4-View Studio Polish

export const meta = {
    id: 'square_ottoman',
    name: 'Square Ottoman',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'footrest', 'openable_storage', 'surface_placement'],
    sceneTags: ['ottoman', 'footstool', 'seating', 'lounge', 'living_room', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_velvet', options: ['emerald_velvet', 'cognac_leather', 'oatmeal_linen'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.70, min: 0.56, max: 0.86, step: 0.06 },
        tuftStyle: { type: 'select', group: 'structure', default: 'button_tufted', options: ['button_tufted', 'channel_piped', 'tray_top'] },
        hasBrassTrim: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Velvet Tufted',
            values: { colorway: 'emerald_velvet', widthSpan: 0.70, tuftStyle: 'button_tufted', hasBrassTrim: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Linen Footstool',
            values: { colorway: 'oatmeal_linen', widthSpan: 0.56, tuftStyle: 'channel_piped', hasBrassTrim: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Cognac Storage',
            values: { colorway: 'cognac_leather', widthSpan: 0.86, tuftStyle: 'button_tufted', hasBrassTrim: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lounge Tray',
            values: { colorway: 'emerald_velvet', widthSpan: 0.70, tuftStyle: 'tray_top', hasBrassTrim: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Channel-Piped Open',
            values: { colorway: 'cognac_leather', widthSpan: 0.74, tuftStyle: 'channel_piped', hasBrassTrim: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tufted_accent_armchair', 'walnut_coffee_table', 'linen_throw_pillow_set', 'midcentury_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_velvet', 'cognac_leather', 'oatmeal_linen'], 'emerald_velvet');
    const widthSpan = clamp(options.widthSpan, 0.56, 0.86, 0.70);
    const tuftStyle = pick(options.tuftStyle, ['button_tufted', 'channel_piped', 'tray_top'], 'button_tufted');
    const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.12, 1.0);

    setAppliedOptions({ colorway, widthSpan, tuftStyle, hasBrassTrim, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_velvet: {
            fabric: '#235B4E', piping: '#1A453B', lining: '#3B2F2F',
            wood: '#6E4726', trayWood: '#8A5B33', brass: '#D4A24C', iron: '#343A44',
            blanket: '#E8DFCF', ceramic: '#FFF6E5', book: '#9E3A47', glow: '#FFAE42',
            micro: 'cloth_fold', roughFabric: 0.84
        },
        cognac_leather: {
            fabric: '#9B562E', piping: '#733B1C', lining: '#43342B',
            wood: '#56361D', trayWood: '#754B29', brass: '#D8A852', iron: '#2B3038',
            blanket: '#D6C7B2', ceramic: '#F2ECE1', book: '#2F5D50', glow: '#FF9E2C',
            micro: 'leather', roughFabric: 0.74
        },
        oatmeal_linen: {
            fabric: '#D4C7B4', piping: '#B3A38E', lining: '#58524A',
            wood: '#A67A4B', trayWood: '#BC905E', brass: '#C7A258', iron: '#454C56',
            blanket: '#5E7C73', ceramic: '#FFFFFF', book: '#3A5878', glow: '#FFD17A',
            micro: 'cloth_fold', roughFabric: 0.86
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_velvet;

    const L = strictLayout({
        S,
        bodyW: widthSpan * S,
        bodyD: widthSpan * S,
        seatH: 0.44 * S,
        legH: 0.125 * S,
        plinthH: 0.048 * S,
        boxH: 0.165 * S,
        lidBaseY: 0.330 * S,
        lidH: 0.110 * S,
        wallT: 0.036 * S,
        cavityDepth: 0.132 * S,
        cavityFloorY: 0.198 * S,
        legInset: (widthSpan * 0.5 - 0.088) * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.031 * S,
        rStud: 0.0075 * S,
        maxOpenRad: (86 * Math.PI) / 180
    });

    const matFabric = makeMat('mat_ottoman_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: pal.roughFabric, metalness: 0.02,
        microTexture: true, microKind: pal.micro, weathering: roleProfile.weatheringPreset
    });
    const matPiping = makeMat('mat_ottoman_piping', 'secondary_trim', {
        color: pal.piping, roughness: Math.min(0.88, pal.roughFabric + 0.04), metalness: 0.02,
        microTexture: true, microKind: pal.micro
    });
    const matLining = makeMat('mat_ottoman_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_ottoman_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTrayWood = makeMat('mat_ottoman_tray_wood', 'wood_natural', {
        color: pal.trayWood, roughness: 0.64, metalness: 0.03
    });
    const matBrass = makeMat('mat_ottoman_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_ottoman_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBlanket = makeMat('mat_ottoman_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_ottoman_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.04
    });
    const matBook = makeMat('mat_ottoman_book', 'primary_surface', {
        color: pal.book, roughness: 0.76, metalness: 0.02
    });
    const matGlow = makeMat('mat_ottoman_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.04,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
    });

    const plaqueDecalMat = makeCanvasDecal('decal_ottoman_maker', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3D89A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 10', w * 0.5, h * 0.42, w - 44);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#C9A86A';
        ctx.fillText('HANDCRAFTED', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_velvet;
        if (matByName.mat_ottoman_fabric) matByName.mat_ottoman_fabric.color.set(p.fabric);
        if (matByName.mat_ottoman_piping) matByName.mat_ottoman_piping.color.set(p.piping);
        if (matByName.mat_ottoman_lining) matByName.mat_ottoman_lining.color.set(p.lining);
        if (matByName.mat_ottoman_wood) matByName.mat_ottoman_wood.color.set(p.wood);
        if (matByName.mat_ottoman_tray_wood) matByName.mat_ottoman_tray_wood.color.set(p.trayWood);
        if (matByName.mat_ottoman_brass) matByName.mat_ottoman_brass.color.set(p.brass);
        if (matByName.mat_ottoman_blanket) matByName.mat_ottoman_blanket.color.set(p.blanket);
        if (matByName.mat_ottoman_ceramic) matByName.mat_ottoman_ceramic.color.set(p.ceramic);
        if (matByName.mat_ottoman_book) matByName.mat_ottoman_book.color.set(p.book);
        if (matByName.mat_ottoman_glow) {
            matByName.mat_ottoman_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_ottoman_glow, p.glow, 0.04);
            setNightEmissive(matByName.mat_ottoman_glow, p.glow, 1.35);
        }
    });

    const baseGroup = makeGroup('ottoman_base_group');
    animGroup.add(baseGroup);

    // 1. Hardwood Plinth Base & Under-Frame
    const plinthW = L.bodyW - 0.014 * S;
    const plinthD = L.bodyD - 0.014 * S;
    const plinthY = L.legH + L.plinthH * 0.5;
    const plinthMesh = markNamedPart(makeMesh(
        'ottoman_wood_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW, L.plinthH, plinthD, 0.012 * S, 2, 2.45)),
        matWood
    ));
    plinthMesh.position.set(0, plinthY, 0);
    baseGroup.add(plinthMesh);

    const underLightBar = makeMesh(
        'ottoman_ambient_underlight',
        makeRoundedBox(plinthW * 0.58, 0.012 * S, plinthD * 0.58, 0.005 * S, 1, 2.5),
        matGlow,
        false
    );
    underLightBar.position.set(0, L.legH - 0.004 * S, 0);
    baseGroup.add(underLightBar);

    // 2. Turned Tapered Legs, Brass Ferrules & Floor Glides (embedded >= 0.016m into plinth)
    const legGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rLegBot, 0.008 * S],
        [L.rLegBot * 1.12, 0.042 * S],
        [L.rLegTop * 0.92, L.legH * 0.72],
        [L.rLegTop, L.legH + 0.018 * S],
        [0, L.legH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rLegBot * 1.06, 0.006 * S],
        [L.rLegBot * 1.18, 0.040 * S],
        [0, 0.040 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.94, 0],
        [L.rLegBot * 0.94, 0.008 * S],
        [0, 0.008 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInset;
            const lz = sz * L.legInset;
            const leg = markNamedPart(makeMesh(`ottoman_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`ottoman_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const glide = makeMesh(`ottoman_glide_${tag}`, glideGeo, matIron);
            glide.position.set(lx, 0, lz);
            baseGroup.add(leg, fer, glide);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // Subtle under-plinth steel cross-tie rails for structural continuity
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ottoman_under_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInset, L.legH - 0.010 * S, -L.legInset],
            [sx * L.legInset, L.legH - 0.010 * S, L.legInset],
            0.009 * S,
            matIron,
            { parent: baseGroup, embed: 0.014 * S }
        );
    }

    // 3. Upholstered Lower Storage Body (True +Y Recessed Cavity)
    const boxCenterY = L.lidBaseY - L.boxH * 0.5;
    const storageBox = markNamedPart(makeMesh(
        'ottoman_storage_box',
        makeRecessedPanel(L.bodyW, L.boxH, L.bodyD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' }),
        matFabric
    ));
    storageBox.position.set(0, boxCenterY, 0);
    baseGroup.add(storageBox);

    // Interior Velvet Liner, Wood Divider, Folded Throw Blanket & Interior Light Strip
    const innerW = L.bodyW - L.wallT * 2 - 0.014 * S;
    const innerD = L.bodyD - L.wallT * 2 - 0.014 * S;
    const cavityPad = makeMesh(
        'ottoman_cavity_liner',
        makeRoundedBox(innerW, 0.014 * S, innerD, 0.005 * S, 1, 2.4),
        matLining
    );
    cavityPad.position.set(0, L.cavityFloorY + 0.007 * S, 0);
    baseGroup.add(cavityPad);

    const divider = makeMesh(
        'ottoman_cavity_divider',
        makeRoundedBox(innerW - 0.008 * S, L.cavityDepth * 0.55, 0.016 * S, 0.005 * S, 1, 2.5),
        matTrayWood
    );
    divider.position.set(0, L.cavityFloorY + L.cavityDepth * 0.28, -innerD * 0.04);
    baseGroup.add(divider);

    const blanketW = innerW * 0.82;
    const blanketD = innerD * 0.36;
    const blanketH = 0.068 * S;
    const blanket = markNamedPart(makeMesh(
        'ottoman_folded_blanket',
        makeRoundedBox(blanketW, blanketH, blanketD, 0.024 * S, 2, 2.2),
        matBlanket
    ));
    blanket.position.set(0, L.cavityFloorY + 0.014 * S + blanketH * 0.5, -innerD * 0.27);
    blanket.rotation.y = 0.03;
    baseGroup.add(blanket);

    for (const sx of [-1, 1]) {
        const tie = makeMesh(
            `ottoman_blanket_tie_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.020 * S, blanketH + 0.008 * S, blanketD + 0.008 * S, 0.006 * S, 1, 2.4),
            matPiping
        );
        tie.position.set(sx * blanketW * 0.24, L.cavityFloorY + 0.014 * S + blanketH * 0.5, -innerD * 0.27);
        baseGroup.add(tie);
    }

    const innerLed = makeMesh(
        'ottoman_interior_led',
        makeRoundedBox(innerW * 0.54, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    innerLed.position.set(0, L.lidBaseY - 0.024 * S, innerD * 0.5 - 0.006 * S);
    baseGroup.add(innerLed);

    // 4. Exterior Corner Piping, Front Plaque + Decal, Clasp, Side Handles & Rear Hardware
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cornerPipe = makeMesh(
                `ottoman_corner_piping_${tag}`,
                makeRoundedBox(0.018 * S, L.boxH - 0.012 * S, 0.018 * S, 0.008 * S, 1, 2.3),
                matPiping
            );
            cornerPipe.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), boxCenterY, sz * (L.bodyD * 0.5 - 0.004 * S));
            baseGroup.add(cornerPipe);
        }
    }

    // Front Maker's Plaque (mounted cleanly proud of wood plinth +Z face)
    const plaqueFrame = makeMesh(
        'ottoman_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('ottoman_maker_decal', plaqueFrame, plaqueDecalMat, [0.098 * S, 0.024 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: baseGroup
    });

    // Front Brass Clasp Plate on upper storage rim
    const frontClasp = markNamedPart(makeMesh(
        'ottoman_front_clasp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    frontClasp.position.set(0, L.lidBaseY - 0.022 * S, L.bodyD * 0.5 + 0.006 * S);
    baseGroup.add(frontClasp);

    // Side Brass Carry Handles (±X)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const handleX = sx * (L.bodyW * 0.5 + 0.004 * S);
        const handleY = boxCenterY + 0.012 * S;
        const bailPts = [
            [handleX, handleY, -0.068 * S],
            [handleX + sx * 0.024 * S, handleY - 0.008 * S, -0.056 * S],
            [handleX + sx * 0.028 * S, handleY - 0.012 * S, 0],
            [handleX + sx * 0.024 * S, handleY - 0.008 * S, 0.056 * S],
            [handleX, handleY, 0.068 * S]
        ];
        const bail = markNamedPart(makeMesh(
            `ottoman_side_handle_${tag}`,
            makeTaperedTube(bailPts, 0.0085 * S, 12, 8),
            matBrass
        ));
        baseGroup.add(bail);
        for (const sz of [-1, 1]) {
            const esc = makeMesh(
                `ottoman_handle_mount_${tag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.014 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.5),
                matBrass
            );
            esc.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), handleY, sz * 0.068 * S);
            baseGroup.add(esc);
        }
    }

    // Back (-Z) Articulated Leaf Hinges & Breather Grommets (Back 3/4 Polish)
    const rearSeamPanel = makeMesh(
        'ottoman_rear_seam_panel',
        makeRoundedBox(L.bodyW * 0.72, L.boxH * 0.58, 0.014 * S, 0.006 * S, 1, 2.4),
        matPiping
    );
    rearSeamPanel.position.set(0, boxCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.004 * S);
    baseGroup.add(rearSeamPanel);

    const grommetGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.014 * S, 0.010 * S],
        [0.008 * S, 0.010 * S],
        [0, 0.006 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingePlate = markNamedPart(makeMesh(
            `ottoman_rear_hinge_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matBrass
        ));
        hingePlate.position.set(sx * L.bodyW * 0.28, L.lidBaseY - 0.004 * S, -L.bodyD * 0.5 - 0.005 * S);
        const grommet = makeMesh(`ottoman_rear_vent_${tag}`, grommetGeo, matBrass);
        grommet.rotation.x = -Math.PI * 0.5;
        grommet.position.set(sx * L.bodyW * 0.18, boxCenterY - 0.006 * S, -L.bodyD * 0.5 - 0.008 * S);
        baseGroup.add(hingePlate, grommet);
    }
    grommetGeo.dispose();

    // Optional Structural Brass Trim: Nailhead Studs & Corner Kick-Plates
    if (hasBrassTrim) {
        const studGeo = new THREE.SphereGeometry(L.rStud, 6, 5);
        const studY = L.legH + L.plinthH + 0.014 * S;
        const studCount = 5;
        const span = L.bodyW - 0.12 * S;
        for (let i = 0; i < studCount; i++) {
            const u = -0.5 + i / (studCount - 1);
            const offset = u * span;
            for (const sgn of [-1, 1]) {
                const tagZ = sgn > 0 ? 'f' : 'b';
                const studZ = makeMesh(`ottoman_stud_${tagZ}_${i}`, studGeo, matBrass, false);
                studZ.position.set(offset, studY, sgn * (L.bodyD * 0.5 + 0.003 * S));
                baseGroup.add(studZ);

                const tagX = sgn > 0 ? 'l' : 'r';
                const studX = makeMesh(`ottoman_stud_${tagX}_${i}`, studGeo, matBrass, false);
                studX.position.set(sgn * (L.bodyW * 0.5 + 0.003 * S), studY, offset);
                baseGroup.add(studX);
            }
        }
        studGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const kick = makeMesh(
                    `ottoman_plinth_bracket_${tag}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH + 0.004 * S, 0.056 * S, 0.008 * S, 1, 2.5)),
                    matBrass
                );
                kick.position.set(sx * (plinthW * 0.5 - 0.022 * S), plinthY, sz * (plinthD * 0.5 - 0.022 * S));
                baseGroup.add(kick);
            }
        }
    }

    // 5. Hinged Cushion Lid (lid_pivot at upper-rear rim -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, L.lidBaseY, -L.bodyD * 0.5 + 0.012 * S],
        {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-92, 0] },
            defaultOpenRatio: openAmount
        }
    ));

    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-openAmount * L.maxOpenRad, 0, 0]
    });

    const lidCenterZ = L.bodyD * 0.5 - 0.012 * S;
    const lidW = L.bodyW + 0.016 * S;
    const lidD = L.bodyD + 0.016 * S;

    const lidFrame = makeMesh(
        'ottoman_lid_frame',
        makeRoundedBox(innerW - 0.012 * S, 0.020 * S, innerD - 0.012 * S, 0.006 * S, 1, 2.4),
        matLining
    );
    lidFrame.position.set(0, -0.006 * S, lidCenterZ);
    lidOff.add(lidFrame);

    const cushionMesh = markNamedPart(makeMesh(
        'ottoman_lid_cushion',
        makeRoundedBox(lidW, L.lidH, lidD, 0.042 * S, 3, 2.2),
        matFabric
    ));
    cushionMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
    lidOff.add(cushionMesh);

    // Lower Cushion Perimeter Piping
    const pipeY = 0.016 * S;
    for (const sgn of [-1, 1]) {
        const pipeZ = makeMesh(
            `ottoman_lid_pipe_${sgn > 0 ? 'f' : 'b'}`,
            makeRoundedBox(lidW - 0.018 * S, 0.014 * S, 0.014 * S, 0.006 * S, 1, 2.3),
            matPiping
        );
        pipeZ.position.set(0, pipeY, lidCenterZ + sgn * (lidD * 0.5 - 0.002 * S));
        const pipeX = makeMesh(
            `ottoman_lid_pipe_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.014 * S, lidD - 0.018 * S, 0.006 * S, 1, 2.3),
            matPiping
        );
        pipeX.position.set(sgn * (lidW * 0.5 - 0.002 * S), pipeY, lidCenterZ);
        lidOff.add(pipeZ, pipeX);
    }

    // Front Lid Pull Tab (mated to clasp when closed)
    const lidPullTab = makeMesh(
        'ottoman_lid_pull_tab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    lidPullTab.position.set(0, 0.014 * S, lidCenterZ + lidD * 0.5 + 0.006 * S);
    lidOff.add(lidPullTab);

    // 6. Structural Top Styling (button_tufted | channel_piped | tray_top)
    if (tuftStyle === 'button_tufted') {
        const btnGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.019 * S, 0.008 * S],
            [0.013 * S, 0.014 * S],
            [0, 0.016 * S]
        ], 10);
        const gridSpan = lidW * 0.25;
        for (let ix = -1; ix <= 1; ix++) {
            for (let iz = -1; iz <= 1; iz++) {
                const bx = ix * gridSpan;
                const bz = lidCenterZ + iz * gridSpan;
                const btn = makeMesh(`ottoman_tuft_btn_${ix + 1}_${iz + 1}`, btnGeo, matPiping);
                btn.position.set(bx, L.lidH - 0.007 * S, bz);
                lidOff.add(btn);
            }
        }
        btnGeo.dispose();

        // Crisp diamond tuft seam cords linking adjacent buttons
        const seamY = L.lidH - 0.001 * S;
        const diagPairs = [
            [[-1, -1], [0, 0]], [[1, -1], [0, 0]], [[-1, 1], [0, 0]], [[1, 1], [0, 0]],
            [[-1, 0], [0, -1]], [[1, 0], [0, -1]], [[-1, 0], [0, 1]], [[1, 0], [0, 1]]
        ];
        for (const [idx, pair] of diagPairs.entries()) {
            const p0 = [pair[0][0] * gridSpan, seamY, lidCenterZ + pair[0][1] * gridSpan];
            const p1 = [pair[1][0] * gridSpan, seamY, lidCenterZ + pair[1][1] * gridSpan];
            const seam = makeMesh(
                `ottoman_tuft_seam_${idx}`,
                makeTaperedTube([p0, p1], 0.0045 * S, 4, 6),
                matPiping
            );
            lidOff.add(seam);
        }
    } else if (tuftStyle === 'channel_piped') {
        const channelCount = 4;
        const chW = (lidW - 0.09 * S) / channelCount;
        for (let i = 0; i < channelCount; i++) {
            const cx = (-0.5 + (i + 0.5) / channelCount) * (lidW - 0.09 * S);
            const bolster = makeMesh(
                `ottoman_channel_rib_${i}`,
                makeRoundedBox(chW - 0.012 * S, 0.026 * S, lidD - 0.09 * S, 0.012 * S, 2, 2.2),
                matFabric
            );
            bolster.position.set(cx, L.lidH + 0.004 * S, lidCenterZ);
            lidOff.add(bolster);
        }
        for (let i = 1; i < channelCount; i++) {
            const sx = (-0.5 + i / channelCount) * (lidW - 0.09 * S);
            const cord = makeMesh(
                `ottoman_channel_seam_${i}`,
                makeRoundedBox(0.008 * S, 0.010 * S, lidD - 0.10 * S, 0.004 * S, 1, 2.4),
                matPiping
            );
            cord.position.set(sx, L.lidH + 0.002 * S, lidCenterZ);
            lidOff.add(cord);
        }
    } else {
        // tray_top: Recessed wooden serving tray + brass handles + ceramic cup & hardcover book
        const trayW = lidW * 0.66;
        const trayD = lidD * 0.56;
        const trayH = 0.036 * S;
        const trayMesh = markNamedPart(makeMesh(
            'ottoman_serving_tray',
            makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
            matTrayWood
        ));
        trayMesh.position.set(0, L.lidH + trayH * 0.5 - 0.006 * S, lidCenterZ);
        lidOff.add(trayMesh);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const hx = sx * (trayW * 0.5 - 0.008 * S);
            const hy = L.lidH + trayH - 0.004 * S;
            const handlePts = [
                [hx, hy, lidCenterZ - 0.048 * S],
                [hx, hy + 0.022 * S, lidCenterZ - 0.036 * S],
                [hx, hy + 0.024 * S, lidCenterZ + 0.036 * S],
                [hx, hy, lidCenterZ + 0.048 * S]
            ];
            const trayHandle = makeMesh(
                `ottoman_tray_handle_${tag}`,
                makeTaperedTube(handlePts, 0.0055 * S, 10, 6),
                matBrass
            );
            lidOff.add(trayHandle);
        }

        const trayFloorY = L.lidH + trayH - 0.006 * S - 0.024 * S;
        const saucerGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.056 * S, 0.010 * S],
            [0.050 * S, 0.012 * S], [0.030 * S, 0.005 * S], [0, 0.005 * S]
        ], 12);
        const cupGeo = makeLatheProfile([
            [0, 0.005 * S], [0.024 * S, 0.005 * S], [0.036 * S, 0.062 * S],
            [0.032 * S, 0.064 * S], [0.020 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const saucer = makeMesh('ottoman_tea_saucer', saucerGeo, matCeramic);
        saucer.position.set(-trayW * 0.20, trayFloorY, lidCenterZ + 0.02 * S);
        const cup = makeMesh('ottoman_tea_cup', cupGeo, matCeramic);
        cup.position.set(-trayW * 0.20, trayFloorY, lidCenterZ + 0.02 * S);
        lidOff.add(saucer, cup);
        saucerGeo.dispose();
        cupGeo.dispose();

        const book = makeMesh(
            'ottoman_lounge_book',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.19 * S, 0.005 * S, 1, 2.5)),
            matBook
        );
        book.position.set(trayW * 0.18, trayFloorY + 0.012 * S, lidCenterZ - 0.01 * S);
        book.rotation.y = 0.035;
        lidOff.add(book);
    }

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', lidOff, [0, L.lidH, lidCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.016 * S, innerD * 0.22], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_ottoman_base', type: 'box', parentNode: animGroup, layer: 'prop' });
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