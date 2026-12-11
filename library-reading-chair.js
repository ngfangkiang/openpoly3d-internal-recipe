// Asset: library_reading_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (pull-out book drawer)
// Style: Cozy artisan wingback library reading chair with brass reading lamp & side caddy

export const meta = {
    id: 'library_reading_chair',
    name: 'Library Reading Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_chair', 'openable_drawer', 'reading_light', 'surface_placement'],
    sceneTags: ['chair', 'library', 'reading', 'wingback', 'furniture', 'interior', 'wood', 'leather', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'oxblood_walnut',
            options: ['oxblood_walnut', 'emerald_mahogany', 'oatmeal_oak']
        },
        widthSpan: {
            type: 'number',
            group: 'proportion',
            default: 0.82,
            min: 0.72,
            max: 0.94,
            step: 0.02
        },
        hasReadingLamp: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasSideBookPocket: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Oxblood Library Wingback',
            values: {
                colorway: 'oxblood_walnut',
                widthSpan: 0.82,
                hasReadingLamp: true,
                hasSideBookPocket: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Reading Nook',
            values: {
                colorway: 'oatmeal_oak',
                widthSpan: 0.72,
                hasReadingLamp: false,
                hasSideBookPocket: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Grand Study Armchair',
            values: {
                colorway: 'emerald_mahogany',
                widthSpan: 0.94,
                hasReadingLamp: true,
                hasSideBookPocket: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Midnight Reading Lamp',
            values: {
                colorway: 'oxblood_walnut',
                widthSpan: 0.84,
                hasReadingLamp: true,
                hasSideBookPocket: false,
                openAmount: 0.4,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Nordic Tweed Lounge',
            values: {
                colorway: 'oatmeal_oak',
                widthSpan: 0.88,
                hasReadingLamp: false,
                hasSideBookPocket: true,
                openAmount: 0.2,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'library_oak_bookshelf',
        'brass_bankers_floor_lamp',
        'carved_study_side_table',
        'tufted_reading_ottoman'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_walnut', 'emerald_mahogany', 'oatmeal_oak'], 'oxblood_walnut');
    const widthSpan = clamp(options.widthSpan, 0.72, 0.94, 0.82);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const hasSideBookPocket = options.hasSideBookPocket !== undefined ? Boolean(options.hasSideBookPocket) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, widthSpan, hasReadingLamp, hasSideBookPocket, openAmount, nightMode, scale: S
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oxblood_walnut: {
            upholstery: '#6E262B',
            pillow: '#C8A97E',
            wood: '#6A4226',
            brass: '#D4A24C',
            shade: '#1F5E43',
            bookA: '#2B4C7E',
            bookB: '#8C3B2B',
            pages: '#F4EBD6',
            glow: '#FFAD42',
            upholsteryMicro: 'leather'
        },
        emerald_mahogany: {
            upholstery: '#235340',
            pillow: '#D9BC8C',
            wood: '#542A1E',
            brass: '#DCAA52',
            shade: '#9A2E2A',
            bookA: '#6D3D2A',
            bookB: '#2A4E59',
            pages: '#F5EDD9',
            glow: '#FFB854',
            upholsteryMicro: 'leather'
        },
        oatmeal_oak: {
            upholstery: '#C9B99F',
            pillow: '#3D5B6B',
            wood: '#A67A4B',
            brass: '#C79B4B',
            shade: '#2C5C54',
            bookA: '#7A3E3E',
            bookB: '#3B5C47',
            pages: '#F8F2E4',
            glow: '#FFE08A',
            upholsteryMicro: 'cloth_fold'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_walnut;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const chairW = widthSpan * S;
    const chairD = 0.78 * S;
    const armThick = 0.088 * S;
    const innerSeatW = chairW - armThick * 2 - 0.02 * S;
    const legH = 0.21 * S;
    const apronH = 0.135 * S;
    const seatH = 0.125 * S;
    const seatTopY = legH + apronH + seatH - 0.01 * S;
    const backH = 0.64 * S;
    const backZ = -chairD * 0.5 + 0.11 * S;
    const armTopY = seatTopY + 0.185 * S;
    const armX = chairW * 0.5 - armThick * 0.5;
    const drawerW = innerSeatW - 0.06 * S;
    const drawerH = apronH - 0.026 * S;
    const drawerD = chairD - 0.20 * S;

    const L = strictLayout({
        S,
        chairW,
        chairD,
        armThick,
        innerSeatW,
        legH,
        apronH,
        seatH,
        seatTopY,
        backH,
        backZ,
        armTopY,
        armX,
        apronCenterY: legH + apronH * 0.5,
        drawerW,
        drawerH,
        drawerD,
        drawerStroke: 0.26 * S,
        legInsetX: chairW * 0.5 - 0.072 * S,
        legInsetZ: chairD * 0.5 - 0.082 * S,
        rLegTop: 0.031 * S,
        rLegBot: 0.019 * S,
        rButton: 0.013 * S,
        rRivet: 0.008 * S,
        hasReadingLamp,
        hasSideBookPocket
    });

    const matUpholstery = makeMat('mat_chair_upholstery', 'primary_surface', {
        color: pal.upholstery,
        roughness: 0.78,
        metalness: 0.02,
        microKind: pal.upholsteryMicro,
        weathering: roleProfile.weatheringPreset
    });
    const matPillow = makeMat('mat_chair_pillow', 'cloth_accent', {
        color: pal.pillow,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.68,
        metalness: 0.03,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matShade = makeMat('mat_lamp_shade', 'secondary_trim', {
        color: pal.shade,
        roughness: 0.16,
        metalness: 0.10,
        clearcoat: 0.35,
        clearcoatRoughness: 0.18
    });
    const matBookA = makeMat('mat_book_cover_a', 'secondary_trim', {
        color: pal.bookA,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_cover_b', 'secondary_trim', {
        color: pal.bookB,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: pal.pages,
        roughness: 0.90,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.04,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2614';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('READING ROOM', w * 0.5, h * 0.36, w - 32);
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('CHAIR NO. 14', w * 0.5, h * 0.68, w - 32);
    }, {
        width: 256,
        height: 128,
        roughness: 0.32,
        metalness: 0.45,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_walnut;
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.upholstery);
        if (matByName.mat_chair_pillow) matByName.mat_chair_pillow.color.set(p.pillow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.65);
        }
    });

    // 1. Turned Hardwood Legs, Brass Ferrules & Perimeter Stretchers
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.12, 0.055 * S],
        [L.rLegTop * 0.84, L.legH * 0.55],
        [L.rLegTop * 1.08, L.legH * 0.86],
        [L.rLegTop, L.legH + 0.025 * S],
        [0, L.legH + 0.025 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.06, 0],
        [L.rLegBot * 1.18, 0.052 * S],
        [0, 0.052 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.legH * 0.44, -L.legInsetZ],
            [sx * L.legInsetX, L.legH * 0.44, L.legInsetZ],
            0.015 * S,
            matWood,
            { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legInsetX, L.legH * 0.44, -L.legInsetZ],
        [L.legInsetX, L.legH * 0.44, -L.legInsetZ],
        0.015 * S,
        matWood,
        { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Under-Seat Hardwood Apron Frame (Open Front Bay for Book Drawer)
    const apronBack = markNamedPart(makeMesh(
        'chair_apron_rear',
        makeRoundedBox(L.chairW - 0.06 * S, L.apronH, 0.044 * S, 0.010 * S, 2, smoothVal),
        matWood
    ));
    apronBack.position.set(0, L.apronCenterY, -L.legInsetZ);
    animGroup.add(apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronSide = makeMesh(
            `chair_apron_side_${tag}`,
            makeRoundedBox(0.046 * S, L.apronH, L.chairD - 0.12 * S, 0.010 * S, 2, smoothVal),
            matWood
        );
        apronSide.position.set(sgn * L.legInsetX, L.apronCenterY, 0);
        animGroup.add(apronSide);
    }

    const apronFrontTop = makeMesh(
        'chair_apron_front_rail',
        makeRoundedBox(L.chairW - 0.06 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, smoothVal),
        matWood
    );
    apronFrontTop.position.set(0, L.legH + L.apronH - 0.014 * S, L.legInsetZ);
    const apronDeck = makeMesh(
        'chair_seat_subdeck',
        makeRoundedBox(L.chairW - 0.08 * S, 0.024 * S, L.chairD - 0.12 * S, 0.008 * S, 1, 2.5),
        matWood
    );
    apronDeck.position.set(0, L.legH + L.apronH - 0.006 * S, 0);
    animGroup.add(apronFrontTop, apronDeck);

    // 3. Plump Seat Cushion, Front Bolster & Tufting Buttons
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.innerSeatW + 0.02 * S, L.seatH, L.chairD - 0.14 * S, 0.052 * S, 3, 2.2),
        matUpholstery
    ));
    seatCushion.position.set(0, L.seatTopY - L.seatH * 0.5, 0.03 * S);
    animGroup.add(seatCushion);

    const seatWelt = makeMesh(
        'chair_seat_front_welt',
        makeRoundedBox(L.innerSeatW + 0.01 * S, 0.024 * S, 0.030 * S, 0.010 * S, 2, 2.3),
        matUpholstery
    );
    seatWelt.position.set(0, L.seatTopY - L.seatH + 0.016 * S, L.chairD * 0.5 - 0.045 * S);
    animGroup.add(seatWelt);

    const buttonGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rButton, -0.002 * S],
        [L.rButton * 0.92, 0.006 * S],
        [0, 0.010 * S]
    ], 10);
    for (const bx of [-0.14 * S, 0.14 * S]) {
        const seatBtn = makeMesh(`chair_seat_tuft_${bx > 0 ? 'l' : 'r'}`, buttonGeo, matUpholstery);
        seatBtn.position.set(bx, L.seatTopY - 0.004 * S, 0.05 * S);
        animGroup.add(seatBtn);
    }

    // 4. Sculpted Wingback Backrest, Wooden Crest, Rear Recessed Panel & Brass Plaque
    const backTiltX = -0.17;
    const backCenterY = L.seatTopY + L.backH * 0.46;
    const backCushion = markNamedPart(makeMesh(
        'chair_backrest_cushion',
        makeRoundedBox(L.innerSeatW + 0.04 * S, L.backH, 0.125 * S, 0.048 * S, 3, 2.2),
        matUpholstery
    ));
    backCushion.position.set(0, backCenterY, L.backZ + 0.02 * S);
    backCushion.rotation.x = backTiltX;
    animGroup.add(backCushion);

    const backCrest = markNamedPart(makeMesh(
        'chair_backrest_crest_wood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.04 * S, 0.058 * S, 0.072 * S, 0.022 * S, 2, 2.4)),
        matWood
    ));
    backCrest.position.set(0, L.seatTopY + L.backH - 0.012 * S, L.backZ - 0.055 * S);
    backCrest.rotation.x = backTiltX;
    animGroup.add(backCrest);

    const backPanel = markNamedPart(makeMesh(
        'chair_rear_wood_panel',
        makeRecessedPanel(L.innerSeatW + 0.06 * S, L.backH - 0.04 * S, 0.046 * S, 0.044 * S, 0.018 * S, 0.008 * S),
        matWood
    ));
    backPanel.rotation.set(-backTiltX, Math.PI, 0);
    backPanel.position.set(0, backCenterY - 0.01 * S, L.backZ - 0.048 * S);
    animGroup.add(backPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'chair_rear_brass_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    plaqueFrame.rotation.x = backTiltX;
    mountOnBounds(plaqueFrame, backPanel, '-z', 0.002 * S, [0, L.backH * 0.22, 0], animGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.152 * S, 0.050 * S], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const tuftCoords = [
        [-0.14 * S, backCenterY + 0.12 * S, L.backZ + 0.060 * S],
        [0.14 * S, backCenterY + 0.12 * S, L.backZ + 0.060 * S],
        [0, backCenterY + 0.01 * S, L.backZ + 0.080 * S],
        [-0.14 * S, backCenterY - 0.10 * S, L.backZ + 0.098 * S],
        [0.14 * S, backCenterY - 0.10 * S, L.backZ + 0.098 * S]
    ];
    for (const [idx, pt] of tuftCoords.entries()) {
        const btn = makeMesh(`chair_back_tuft_${idx + 1}`, buttonGeo, matUpholstery);
        btn.position.set(pt[0], pt[1], pt[2]);
        btn.rotation.x = Math.PI * 0.5 + backTiltX;
        animGroup.add(btn);
    }
    buttonGeo.dispose();

    const lumbarPillow = markNamedPart(makeMesh(
        'chair_lumbar_pillow',
        makeRoundedBox(L.innerSeatW * 0.68, 0.19 * S, 0.10 * S, 0.042 * S, 3, 2.15),
        matPillow
    ));
    lumbarPillow.position.set(0, L.seatTopY + 0.095 * S, L.backZ + 0.145 * S);
    lumbarPillow.rotation.set(-0.22, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.03);
    animGroup.add(lumbarPillow);

    // 5. Sculpted Wingback Ear Cheeks, Side Armrests & Brass Nailhead Trim
    const wingProfile = [
        [-0.08 * S, 0],
        [0.18 * S, 0],
        [0.24 * S, 0.14 * S],
        [0.19 * S, 0.34 * S],
        [0.06 * S, 0.44 * S],
        [-0.08 * S, 0.42 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingProfile, 0.056 * S, 0.018 * S, {
        axis: 'x',
        cornerRadius: 0.028 * S,
        bevelSegments: 2
    });
    const armPostGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.022 * S, 0.08 * S],
        [0.029 * S, 0.16 * S],
        [0.024 * S, L.armTopY - L.legH - L.apronH + 0.02 * S],
        [0, L.armTopY - L.legH - L.apronH + 0.02 * S]
    ], 10);
    const rivetGeo = makeLatheProfile([
        [0, -0.002 * S],
        [L.rRivet, 0],
        [0, 0.007 * S]
    ], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matUpholstery));
        wing.position.set(sgn * (L.chairW * 0.5 - 0.038 * S), L.armTopY - 0.03 * S, L.backZ - 0.02 * S);
        wing.rotation.y = sgn * -0.10;
        animGroup.add(wing);

        const armPanel = markNamedPart(makeMesh(
            `chair_arm_panel_${tag}`,
            makeRoundedBox(0.056 * S, L.armTopY - L.legH - 0.05 * S, L.chairD - 0.14 * S, 0.014 * S, 2, smoothVal),
            matWood
        ));
        armPanel.position.set(sgn * L.armX, L.legH + (L.armTopY - L.legH - 0.05 * S) * 0.5 + 0.02 * S, -0.01 * S);
        animGroup.add(armPanel);

        const armBolster = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            makeRoundedBox(L.armThick + 0.02 * S, 0.082 * S, L.chairD - 0.09 * S, 0.036 * S, 3, 2.2),
            matUpholstery
        ));
        armBolster.position.set(sgn * L.armX, L.armTopY, 0.015 * S);
        animGroup.add(armBolster);

        const armPost = makeMesh(`chair_arm_post_${tag}`, armPostGeo, matWood);
        armPost.position.set(sgn * L.armX, L.legH + L.apronH - 0.02 * S, L.legInsetZ - 0.01 * S);
        animGroup.add(armPost);

        for (let i = 0; i < 3; i++) {
            const rivet = makeMesh(`chair_nailhead_${tag}_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(
                sgn * (L.armX + 0.015 * S),
                L.armTopY - 0.04 * S - i * 0.055 * S,
                L.chairD * 0.5 - 0.042 * S
            );
            rivet.rotation.x = Math.PI * 0.5;
            animGroup.add(rivet);
        }
    }
    wingGeo.dispose();
    armPostGeo.dispose();

    // 6. Articulated Pull-Out Under-Seat Book Drawer (hinge_mechanism / prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_book_pivot',
        animGroup,
        [0, L.apronCenterY - 0.008 * S, L.legInsetZ],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_book_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });

    const drawerBox = markNamedPart(makeMesh(
        'chair_book_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'chair_book_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = makeMesh(
        'chair_book_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.4)),
        matBrass
    );
    drawerPull.position.set(0, 0.004 * S, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Hardcover library books resting inside the pull-out book drawer
    const bookSpecs = [
        { tag: 'a', x: -0.11 * S, z: -0.17 * S, w: 0.165 * S, h: 0.034 * S, d: 0.225 * S, rotY: 0.05, mat: matBookA },
        { tag: 'b', x: 0.10 * S, z: -0.18 * S, w: 0.155 * S, h: 0.030 * S, d: 0.215 * S, rotY: -0.06, mat: matBookB }
    ];
    for (const bk of bookSpecs) {
        const bkY = -L.drawerH * 0.34 + bk.h * 0.5;
        const cover = makeMesh(
            `drawer_book_${bk.tag}_cover`,
            makeRoundedBox(bk.w, bk.h, bk.d, 0.006 * S, 1, 2.5),
            bk.mat
        );
        cover.position.set(bk.x, bkY, bk.z);
        cover.rotation.y = bk.rotY;
        const pages = makeMesh(
            `drawer_book_${bk.tag}_pages`,
            makeRoundedBox(bk.w - 0.010 * S, bk.h - 0.008 * S, bk.d - 0.010 * S, 0.002 * S, 1, 2.6),
            matPages
        );
        pages.position.set(bk.x + 0.006 * S, bkY, bk.z);
        pages.rotation.y = bk.rotY;
        drawerOff.add(cover, pages);
    }

    // 7. Optional Asymmetric Right-Side Brass Reading Lamp
    if (L.hasReadingLamp) {
        const clampX = -L.armX - 0.025 * S;
        const clampY = L.armTopY - 0.04 * S;
        const clampZ = L.backZ + 0.04 * S;

        const lampClamp = markNamedPart(makeMesh(
            'reading_lamp_clamp',
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.064 * S, 0.012 * S, 2, 2.5)),
            matBrass
        ));
        lampClamp.position.set(clampX, clampY, clampZ);
        animGroup.add(lampClamp);

        const neckPts = [
            [clampX - 0.01 * S, clampY + 0.02 * S, clampZ],
            [clampX - 0.055 * S, clampY + 0.24 * S, clampZ - 0.03 * S],
            [clampX - 0.045 * S, clampY + 0.52 * S, clampZ + 0.02 * S],
            [clampX + 0.055 * S, clampY + 0.64 * S, clampZ + 0.14 * S],
            [clampX + 0.145 * S, clampY + 0.59 * S, clampZ + 0.22 * S]
        ];
        const lampNeck = markNamedPart(makeMesh(
            'reading_lamp_gooseneck',
            makeTaperedTube(neckPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.012 * S], 18, 10),
            matBrass
        ));
        animGroup.add(lampNeck);

        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S],
            [0.028 * S, 0.095 * S],
            [0.052 * S, 0.068 * S],
            [0.088 * S, 0.006 * S],
            [0.080 * S, 0],
            [0.022 * S, 0.078 * S],
            [0, 0.078 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('reading_lamp_shade', shadeGeo, matShade));
        const headX = clampX + 0.155 * S;
        const headY = clampY + 0.515 * S;
        const headZ = clampZ + 0.235 * S;
        lampShade.position.set(headX, headY, headZ);
        lampShade.rotation.set(0.28, 0, 0.34);

        const bulbGeo = makeLatheProfile([
            [0, 0],
            [0.026 * S, 0.016 * S],
            [0.028 * S, 0.036 * S],
            [0.015 * S, 0.056 * S],
            [0, 0.060 * S]
        ], 10);
        const lampBulb = makeMesh('reading_lamp_bulb', bulbGeo, matGlow, false);
        lampBulb.position.set(headX + 0.006 * S, headY + 0.018 * S, headZ + 0.008 * S);
        lampBulb.rotation.set(0.28, 0, 0.34);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 8. Optional Asymmetric Left-Side Leather Book Caddy Pocket
    if (L.hasSideBookPocket) {
        const pktX = L.armX + 0.036 * S;
        const pktY = L.seatTopY + 0.01 * S;
        const pktZ = 0.04 * S;

        const pocketBody = markNamedPart(makeMesh(
            'side_book_pocket',
            makeRoundedBox(0.054 * S, 0.21 * S, 0.28 * S, 0.016 * S, 2, 2.3),
            matUpholstery
        ));
        pocketBody.position.set(pktX, pktY, pktZ);

        const pocketRim = makeMesh(
            'side_book_pocket_rim',
            makeRoundedBox(0.060 * S, 0.024 * S, 0.286 * S, 0.008 * S, 2, 2.4),
            matWood
        );
        pocketRim.position.set(pktX, pktY + 0.095 * S, pktZ);

        const journalCover = makeMesh(
            'side_pocket_journal_cover',
            makeRoundedBox(0.026 * S, 0.18 * S, 0.16 * S, 0.005 * S, 1, 2.5),
            matBookB
        );
        journalCover.position.set(pktX + 0.002 * S, pktY + 0.115 * S, pktZ - 0.02 * S);
        journalCover.rotation.set(0.06, 0, -0.05);

        const journalPages = makeMesh(
            'side_pocket_journal_pages',
            makeRoundedBox(0.018 * S, 0.172 * S, 0.152 * S, 0.002 * S, 1, 2.6),
            matPages
        );
        journalPages.position.set(pktX + 0.002 * S, pktY + 0.120 * S, pktZ - 0.016 * S);
        journalPages.rotation.set(0.06, 0, -0.05);

        animGroup.add(pocketBody, pocketRim, journalCover, journalPages);

        for (const rz of [-0.11 * S, 0.11 * S]) {
            const pRivet = makeMesh(`side_pocket_rivet_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            pRivet.position.set(pktX + 0.028 * S, pktY + 0.095 * S, pktZ + rz);
            pRivet.rotation.z = -Math.PI * 0.5;
            animGroup.add(pRivet);
        }
    }
    rivetGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-L.armX, L.armTopY + 0.042 * S, 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_book_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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