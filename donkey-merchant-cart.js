// Asset: donkey_merchant_cart | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 4-wheel donkey merchant cart with spoked iron-rimmed wheels, twin curved draft shafts,
// padded harness yoke, striped scalloped canopy awning, hanging brass lanterns, hinged tailgate & merchant cargo.

export const meta = {
    id: 'donkey_merchant_cart',
    name: 'Donkey Merchant Cart',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_tailgate', 'merchant_shop', 'hitchable_mount'],
    sceneTags: ['vehicle', 'cart', 'wagon', 'merchant', 'donkey', 'medieval', 'bazaar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'bazaar_crimson',
            options: ['bazaar_crimson', 'forest_peddler', 'royal_cobalt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.75, step: 0.15 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Bazaar Covered Cart',
            values: { colorway: 'bazaar_crimson', accentColor: '', cartLength: 2.35, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Dray',
            values: { colorway: 'forest_peddler', accentColor: '', cartLength: 2.05, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Caravan Open',
            values: { colorway: 'royal_cobalt', accentColor: '', cartLength: 2.75, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Lantern Trader',
            values: { colorway: 'bazaar_crimson', accentColor: '#FF9E2C', cartLength: 2.35, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Flatbed Peddler',
            values: { colorway: 'forest_peddler', accentColor: '#00E5FF', cartLength: 2.5, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pack_donkey_mount', 'bazaar_spice_stall', 'medieval_merchant_npc', 'cobblestone_market_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bazaar_crimson', 'forest_peddler', 'royal_cobalt'], 'bazaar_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 2.05, 2.75, 2.35);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, hasCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bazaar_crimson: {
            cloth: '#C93B4B',
            cream: '#F5E9D3',
            woodWarm: '#9C6B3F',
            woodDark: '#5E3B20',
            ceramic: '#D4744A',
            lantern: '#FF9E2C'
        },
        forest_peddler: {
            cloth: '#367A52',
            cream: '#EFE5CE',
            woodWarm: '#8F6339',
            woodDark: '#4F341D',
            ceramic: '#4E8C88',
            lantern: '#FFB347'
        },
        royal_cobalt: {
            cloth: '#2E65C2',
            cream: '#F4EFE4',
            woodWarm: '#A37246',
            woodDark: '#573720',
            ceramic: '#C98A3E',
            lantern: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bazaar_crimson;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const bedLenVal = cartLength * S;
    const bedCenterZVal = -0.22 * S;
    const bedFrontZVal = bedCenterZVal + bedLenVal * 0.5;
    const bedRearZVal = bedCenterZVal - bedLenVal * 0.5;

    const L = strictLayout({
        S,
        bedL: bedLenVal,
        bedW: 1.24 * S,
        bedHalfW: 0.62 * S,
        bedCenterZ: bedCenterZVal,
        bedFrontZ: bedFrontZVal,
        bedRearZ: bedRearZVal,
        bedBotY: 0.66 * S,
        bedDeckH: 0.08 * S,
        wallH: 0.52 * S,
        wallThick: 0.065 * S,
        rWheel: 0.44 * S,
        tireW: 0.11 * S,
        rHub: 0.085 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: bedFrontZVal - 0.40 * S,
        rearAxleZ: bedRearZVal + 0.42 * S,
        shaftLen: 1.32 * S,
        shaftHalfW: 0.34 * S,
        canopyApexY: 2.18 * S,
        canopyEaveY: 1.62 * S,
        hasCanopy,
        openAmount
    });

    const matWoodWarm = makeMat('mat_cart_wood_warm', 'wood_natural', {
        color: pal.woodWarm, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.04, microKind: 'wood', aoMode: 'warm'
    });
    const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
        color: pal.woodWarm, roughness: 0.74, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelBrass = makeMat('mat_cart_wheel_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCanopy = makeMat('mat_cart_canopy', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCream = makeMat('mat_cart_cream', 'primary_surface', {
        color: pal.cream, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
        color: '#5A3620', roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matCeramic = makeMat('mat_cart_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matSack = makeMat('mat_cart_sack', 'cloth_accent', {
        color: '#C9B08A', roughness: 0.90, metalness: 0.01, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.12, metalness: 0.04,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4B2E19';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(82, h * 0.5, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4B2E19';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', 82, h * 0.52, 68);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DONKEY BAZAAR', 142, h * 0.40, w - 168);
        ctx.fillStyle = '#E8C476';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('SPICES · WARES · GOODS', 144, h * 0.68, w - 170);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: false });

    const matTapestryDecal = makeCanvasDecal('mat_cart_tapestry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.cloth,
            primaryColor: pal.cream,
            accentColor: '#D4A24C',
            transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bazaar_crimson;
        const lx = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_cart_canopy) matByName.mat_cart_canopy.color.set(p.cloth);
        if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
        if (matByName.mat_cart_wood_warm) matByName.mat_cart_wood_warm.color.set(p.woodWarm);
        if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.woodWarm);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_ceramic) matByName.mat_cart_ceramic.color.set(p.ceramic);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_cart_lantern_glow, lx, 0.32);
            setNightEmissive(matByName.mat_cart_lantern_glow, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // ---- 1. Undercarriage Frame, Leaf Springs & Axles ----
    const frameBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, L.bedL * 0.96, 0.015 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beam = makeMesh(`chassis_beam_${tag}`, frameBeamGeo, matWoodDark);
        beam.position.set(sgn * 0.42 * S, L.bedBotY - 0.055 * S, L.bedCenterZ);
        chassisPivot.add(beam);
    }
    frameBeamGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.085 * S, 0.11 * S, 0.014 * S, 2, 2.4));
    for (const [tag, zAxle] of [['front', L.frontAxleZ], ['rear', L.rearAxleZ]]) {
        const bolster = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matWoodDark);
        bolster.position.set(0, L.rWheel + 0.065 * S, zAxle);
        chassisPivot.add(bolster);
        makeStrutBetween(`axle_shaft_${tag}`, [-L.trackHalfW, L.rWheel, zAxle], [L.trackHalfW, L.rWheel, zAxle], 0.036 * S, matIron, { parent: chassisPivot });

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const springPts = [
                [sgn * 0.42 * S, L.bedBotY - 0.06 * S, zAxle - 0.24 * S],
                [sgn * 0.42 * S, L.rWheel + 0.08 * S, zAxle],
                [sgn * 0.42 * S, L.bedBotY - 0.06 * S, zAxle + 0.24 * S]
            ];
            const springGeo = makeTaperedTube(springPts, [0.020 * S, 0.026 * S, 0.020 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
            chassisPivot.add(makeMesh(`leaf_spring_${tag}_${side}`, springGeo, matIron));
            springGeo.dispose();
        }
    }
    bolsterGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.035 * S], [0.16 * S, 0.045 * S], [0, 0.045 * S]
    ], 14);
    const turntable = makeMesh('front_turntable_ring', turntableGeo, matIron);
    turntable.position.set(0, L.rWheel + 0.095 * S, L.frontAxleZ);
    chassisPivot.add(turntable);
    turntableGeo.dispose();

    // ---- 2. Wagon Floor Deck & Slatted Wooden Side Walls ----
    const deckY = L.bedBotY + L.bedDeckH * 0.5;
    const floorDeck = markNamedPart(makeMesh(
        'wagon_floor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedDeckH, L.bedL, 0.018 * S, 2, 2.4)),
        matWoodWarm
    ));
    floorDeck.position.set(0, deckY, L.bedCenterZ);
    chassisPivot.add(floorDeck);

    const wallCenterY = L.bedBotY + L.bedDeckH + L.wallH * 0.5 - 0.01 * S;
    const wallTopY = L.bedBotY + L.bedDeckH + L.wallH - 0.01 * S;
    const sideWallLen = L.bedL - 0.06 * S;
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.065 * S, L.bedL + 0.02 * S, 0.014 * S, 2, 2.4));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.wallH + 0.08 * S, 0.082 * S, 0.014 * S, 2, 2.4));
    const bracketGeo = makeRoundedBox(0.092 * S, 0.048 * S, 0.092 * S, 0.008 * S, 1, 2.6);
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 6, 5);

    const sideWallMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanelGeo = makeRecessedPanel(L.wallThick, L.wallH * 0.86, sideWallLen, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const sideWall = markNamedPart(makeMesh(`wagon_side_wall_${tag}`, sidePanelGeo, matWoodWarm));
        sideWall.position.set(sgn * (L.bedHalfW - L.wallThick * 0.5), wallCenterY, L.bedCenterZ);
        chassisPivot.add(sideWall);
        sideWallMeshes[tag] = sideWall;
        sidePanelGeo.dispose();

        const topRail = makeMesh(`wagon_top_rail_${tag}`, topRailGeo, matWoodDark);
        topRail.position.set(sgn * (L.bedHalfW - 0.032 * S), wallTopY + 0.018 * S, L.bedCenterZ);
        chassisPivot.add(topRail);

        const postZs = [L.bedRearZ + 0.05 * S, L.bedCenterZ - L.bedL * 0.16, L.bedCenterZ + L.bedL * 0.16, L.bedFrontZ - 0.05 * S];
        for (const [idx, pz] of postZs.entries()) {
            const post = makeMesh(`side_post_${tag}_${idx}`, postGeo, matWoodDark);
            post.position.set(sgn * (L.bedHalfW - 0.028 * S), wallCenterY + 0.02 * S, pz);
            chassisPivot.add(post);

            if (idx === 0 || idx === postZs.length - 1) {
                const br = makeMesh(`corner_bracket_${tag}_${idx}`, bracketGeo, matIron);
                br.position.set(sgn * (L.bedHalfW - 0.024 * S), wallTopY - 0.04 * S, pz);
                chassisPivot.add(br);

                const riv = makeMesh(`corner_rivet_${tag}_${idx}`, rivetGeo, matBrass);
                riv.position.set(sgn * (L.bedHalfW + 0.020 * S), wallTopY - 0.04 * S, pz);
                chassisPivot.add(riv);
            }
        }
    }
    topRailGeo.dispose();
    postGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Tapestry accent mounted on left outer wall for asymmetric bazaar flavor
    mountSurfaceDecal('side_tapestry_banner_l', sideWallMeshes.l, matTapestryDecal, [0.46 * S, 0.30 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [0, 0]
    });

    // Front Headboard & Driver's Bench
    const headboard = makeMesh(
        'front_headboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, L.wallH + 0.04 * S, L.wallThick, 0.014 * S, 2, 2.4)),
        matWoodWarm
    );
    headboard.position.set(0, wallCenterY + 0.02 * S, L.bedFrontZ - L.wallThick * 0.5);
    chassisPivot.add(headboard);

    const benchY = wallTopY + 0.03 * S;
    const benchZ = L.bedFrontZ - 0.24 * S;
    const driverBench = markNamedPart(makeMesh(
        'driver_bench_plank',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.04 * S, 0.065 * S, 0.38 * S, 0.016 * S, 2, 2.4)),
        matWoodDark
    ));
    driverBench.position.set(0, benchY, benchZ);
    const seatCushion = makeMesh(
        'driver_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.075 * S, 0.30 * S, 0.028 * S, 2, 2.2)),
        matLeather
    );
    seatCushion.position.set(0, benchY + 0.062 * S, benchZ);
    const benchBack = makeMesh(
        'driver_bench_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.24 * S, 0.055 * S, 0.016 * S, 2, 2.4)),
        matWoodWarm
    );
    benchBack.position.set(0, benchY + 0.18 * S, benchZ - 0.17 * S);
    const footBoard = makeMesh(
        'driver_footboard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.05 * S, 0.26 * S, 0.012 * S, 2, 2.4)),
        matWoodDark
    );
    footBoard.position.set(0, L.bedBotY + 0.12 * S, L.bedFrontZ + 0.12 * S);
    footBoard.rotation.x = 0.22;
    chassisPivot.add(driverBench, seatCushion, benchBack, footBoard);

    // Side footstep stirrup (+X) and hand-brake lever (-X) for functional asymmetry
    makeStrutBetween('step_stirrup_f', [L.bedHalfW - 0.04 * S, L.bedBotY, L.bedFrontZ - 0.12 * S], [L.bedHalfW + 0.14 * S, L.bedBotY - 0.16 * S, L.bedFrontZ - 0.12 * S], 0.016 * S, matIron, { parent: chassisPivot });
    makeStrutBetween('step_stirrup_r', [L.bedHalfW - 0.04 * S, L.bedBotY, L.bedFrontZ - 0.36 * S], [L.bedHalfW + 0.14 * S, L.bedBotY - 0.16 * S, L.bedFrontZ - 0.36 * S], 0.016 * S, matIron, { parent: chassisPivot });
    const stepPad = makeMesh('step_stirrup_pad', makeRoundedBox(0.11 * S, 0.03 * S, 0.28 * S, 0.008 * S, 1, 2.5), matIron);
    stepPad.position.set(L.bedHalfW + 0.14 * S, L.bedBotY - 0.16 * S, L.bedFrontZ - 0.24 * S);
    chassisPivot.add(stepPad);

    makeStrutBetween('handbrake_lever', [-L.bedHalfW - 0.03 * S, L.bedBotY + 0.20 * S, benchZ + 0.06 * S], [-L.bedHalfW - 0.07 * S, benchY + 0.26 * S, benchZ + 0.18 * S], 0.015 * S, matIron, { parent: chassisPivot });
    const brakeGrip = makeMesh('handbrake_grip', makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.022 * S, 0.10 * S], [0, 0.11 * S]], 8), matBrass);
    brakeGrip.position.set(-L.bedHalfW - 0.07 * S, benchY + 0.24 * S, benchZ + 0.17 * S);
    brakeGrip.rotation.x = 0.26;
    chassisPivot.add(brakeGrip);

    // ---- 3. Donkey Draft Shafts, Harness Yoke & Hanging Feedbag ----
    const shaftYBase = L.bedBotY + 0.06 * S;
    const shaftYTip = L.bedBotY + 0.28 * S;
    const shaftTipZ = L.bedFrontZ + L.shaftLen;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = [
            [sgn * 0.42 * S, L.bedBotY - 0.05 * S, L.bedFrontZ - 0.24 * S],
            [sgn * 0.40 * S, shaftYBase, L.bedFrontZ + 0.16 * S],
            [sgn * 0.36 * S, shaftYBase + 0.14 * S, L.bedFrontZ + L.shaftLen * 0.56],
            [sgn * L.shaftHalfW, shaftYTip, shaftTipZ]
        ];
        const shaftGeo = makeTaperedTube(pts, [0.042 * S, 0.038 * S, 0.032 * S, 0.026 * S], 14, 8, { profile: 'round' });
        chassisPivot.add(markNamedPart(makeMesh(`donkey_shaft_${tag}`, shaftGeo, matWoodDark)));
        shaftGeo.dispose();

        const tipCap = makeMesh(`shaft_tip_cap_${tag}`, makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.075 * S], [0, 0.085 * S]], 8), matBrass);
        tipCap.rotation.x = Math.PI * 0.5;
        tipCap.position.set(sgn * L.shaftHalfW, shaftYTip, shaftTipZ - 0.02 * S);
        chassisPivot.add(tipCap);
    }

    const singletree = makeMesh(
        'harness_singletree_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.065 * S, 0.075 * S, 0.016 * S, 2, 2.4)),
        matWoodWarm
    );
    singletree.position.set(0, shaftYBase + 0.02 * S, L.bedFrontZ + 0.26 * S);
    chassisPivot.add(singletree);

    const yokeZ = L.bedFrontZ + L.shaftLen * 0.72;
    const yokeY = shaftYTip - 0.02 * S;
    const yokePts = [
        [-L.shaftHalfW - 0.02 * S, yokeY - 0.02 * S, yokeZ],
        [-0.24 * S, yokeY + 0.24 * S, yokeZ - 0.02 * S],
        [0, yokeY + 0.32 * S, yokeZ - 0.04 * S],
        [0.24 * S, yokeY + 0.24 * S, yokeZ - 0.02 * S],
        [L.shaftHalfW + 0.02 * S, yokeY - 0.02 * S, yokeZ]
    ];
    const yokeGeo = makeTaperedTube(yokePts, [0.038 * S, 0.048 * S, 0.052 * S, 0.048 * S, 0.038 * S], 16, 8);
    chassisPivot.add(markNamedPart(makeMesh('donkey_harness_yoke', yokeGeo, matLeather)));
    yokeGeo.dispose();

    const hameFinialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.01 * S], [0.026 * S, 0.05 * S], [0.014 * S, 0.085 * S], [0, 0.095 * S]], 8);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`yoke_brass_finial_${sgn > 0 ? 'l' : 'r'}`, hameFinialGeo, matBrass);
        fin.position.set(sgn * 0.16 * S, yokeY + 0.29 * S, yokeZ - 0.03 * S);
        fin.rotation.z = -sgn * 0.25;
        chassisPivot.add(fin);
    }
    hameFinialGeo.dispose();

    // Hanging canvas oat feedbag on right shaft (-X)
    const bagGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0.02 * S], [0.105 * S, 0.12 * S], [0.082 * S, 0.24 * S],
        [0.046 * S, 0.28 * S], [0.068 * S, 0.32 * S], [0, 0.31 * S]
    ], 10);
    const feedbag = makeMesh('donkey_oat_feedbag', bagGeo, matSack);
    feedbag.position.set(-L.shaftHalfW - 0.06 * S, yokeY - 0.34 * S, yokeZ - 0.18 * S);
    feedbag.rotation.z = 0.08;
    chassisPivot.add(feedbag);
    bagGeo.dispose();
    makeStrutBetween('feedbag_rope', [-L.shaftHalfW, yokeY - 0.02 * S, yokeZ - 0.18 * S], [-L.shaftHalfW - 0.06 * S, yokeY - 0.06 * S, yokeZ - 0.18 * S], 0.012 * S, matLeather, { parent: chassisPivot });

    // ---- 4. Articulated Rear Tailgate (tailgate_pivot) ----
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedBotY + L.bedDeckH, L.bedRearZ + 0.03 * S], {
        role: 'tailgate_hinge',
        axes: ['x'],
        limitsDeg: { x: [0, 95] },
        defaultOpenRatio: 0
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', {
        rot: [-openAmount * (Math.PI * 0.48), 0, 0]
    });
    const gatePanel = makeMesh(
        'rear_tailgate_panel',
        makeRecessedPanel(L.bedW - 0.12 * S, L.wallH * 0.92, L.wallThick, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
        matWoodWarm
    );
    gatePanel.position.set(0, L.wallH * 0.46, 0);
    const gateTopBar = makeMesh(
        'rear_tailgate_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, 0.055 * S, L.wallThick + 0.016 * S, 0.012 * S, 2, 2.4)),
        matWoodDark
    );
    gateTopBar.position.set(0, L.wallH * 0.92, 0);
    tailgateOffset.add(gatePanel, gateTopBar);

    const hingeGeo = makeRoundedBox(0.052 * S, 0.24 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`tailgate_hinge_strap_${tag}`, hingeGeo, matIron);
        hinge.position.set(sgn * 0.36 * S, L.wallH * 0.24, -L.wallThick * 0.5 - 0.008 * S);
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.045 * S, 0.09 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
        latch.position.set(sgn * 0.48 * S, L.wallH * 0.80, -L.wallThick * 0.5 - 0.008 * S);
        tailgateOffset.add(hinge, latch);
    }
    hingeGeo.dispose();

    // ---- 5. Four Articulated Spoked Wooden Wheels (radial_x AO) ----
    const ironTireGeo = makeLatheProfile([
        [L.rWheel - 0.028 * S, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.5],
        [L.rWheel, L.tireW * 0.5],
        [L.rWheel - 0.028 * S, L.tireW * 0.5],
        [L.rWheel - 0.028 * S, -L.tireW * 0.5]
    ], 22);
    ironTireGeo.rotateZ(Math.PI * 0.5);

    const felloeGeo = makeLatheProfile([
        [L.rWheel - 0.088 * S, -L.tireW * 0.46],
        [L.rWheel - 0.024 * S, -L.tireW * 0.46],
        [L.rWheel - 0.024 * S, L.tireW * 0.46],
        [L.rWheel - 0.088 * S, L.tireW * 0.46],
        [L.rWheel - 0.088 * S, -L.tireW * 0.46]
    ], 20);
    felloeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rHub, -0.09 * S], [L.rHub * 1.12, 0], [L.rHub, 0.09 * S], [0, 0.095 * S]
    ], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const hubNutGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.042 * S, 0.042 * S], [0.024 * S, 0.056 * S], [0, 0.058 * S]
    ], 8);

    const spokeLen = L.rWheel - L.rHub - 0.04 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, spokeLen, 0.042 * S, 0.008 * S, 1, 2.4));

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-22, 22] }
                })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const tireMesh = makeMesh(`wheel_tire_${axleTag}${side}`, ironTireGeo, matWheelIron);
            const felloeMesh = makeMesh(`wheel_felloe_${axleTag}${side}`, felloeGeo, matWheelWood);
            const hubMesh = makeMesh(`wheel_hub_${axleTag}${side}`, hubGeo, matWheelWood);
            const nutMesh = makeMesh(`wheel_cap_${axleTag}${side}`, hubNutGeo, matWheelBrass);
            nutMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            nutMesh.position.set(sgn * 0.082 * S, 0, 0);
            wPivot.add(tireMesh, felloeMesh, hubMesh, nutMesh);

            for (let k = 0; k < 8; k++) {
                const ang = (k / 8) * Math.PI * 2;
                const sp = makeMesh(`wheel_spoke_${axleTag}${side}_${k}`, spokeGeo, matWheelWood);
                const rMid = L.rHub + spokeLen * 0.48;
                sp.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
                sp.rotation.x = ang;
                wPivot.add(sp);
            }
        }
    }
    ironTireGeo.dispose();
    felloeGeo.dispose();
    hubGeo.dispose();
    hubNutGeo.dispose();
    spokeGeo.dispose();

    // ---- 6. Striped Scalloped Merchant Canopy Awning & Hanging Signboard ----
    if (hasCanopy) {
        const canopyFrontZ = L.bedFrontZ + 0.14 * S;
        const canopyRearZ = L.bedRearZ - 0.10 * S;
        const canopyLen = canopyFrontZ - canopyRearZ;
        const canopyCenterZ = (canopyFrontZ + canopyRearZ) * 0.5;
        const canopyHalfW = L.bedHalfW + 0.06 * S;
        const hoopZs = [L.bedRearZ + 0.05 * S, L.bedCenterZ - L.bedL * 0.16, L.bedCenterZ + L.bedL * 0.16, L.bedFrontZ - 0.05 * S];

        const archHalfW = L.bedHalfW - 0.025 * S;
        for (const [idx, hz] of hoopZs.entries()) {
            const hoopPts = [
                [-archHalfW, wallTopY - 0.02 * S, hz],
                [-archHalfW - 0.02 * S, L.canopyEaveY, hz],
                [-archHalfW * 0.58, L.canopyApexY - 0.10 * S, hz],
                [0, L.canopyApexY, hz],
                [archHalfW * 0.58, L.canopyApexY - 0.10 * S, hz],
                [archHalfW + 0.02 * S, L.canopyEaveY, hz],
                [archHalfW, wallTopY - 0.02 * S, hz]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.026 * S, 18, 8);
            chassisPivot.add(makeMesh(`canopy_hoop_${idx}`, hoopGeo, matWoodDark));
            hoopGeo.dispose();
        }

        makeStrutBetween('canopy_ridge_pole', [0, L.canopyApexY - 0.01 * S, canopyRearZ + 0.04 * S], [0, L.canopyApexY - 0.01 * S, canopyFrontZ - 0.04 * S], 0.024 * S, matWoodDark, { parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`canopy_eave_pole_${sgn > 0 ? 'l' : 'r'}`, [sgn * canopyHalfW, L.canopyEaveY, canopyRearZ + 0.04 * S], [sgn * canopyHalfW, L.canopyEaveY, canopyFrontZ - 0.04 * S], 0.020 * S, matWoodDark, { parent: chassisPivot });
        }

        // Striped arched canopy ribs (5 alternating color stripes along Z)
        const stripeCount = 5;
        const stripeLen = canopyLen / stripeCount;
        const archSamples = 9;
        for (let si = 0; si < stripeCount; si++) {
            const z0 = canopyRearZ + si * stripeLen;
            const zMid = z0 + stripeLen * 0.5;
            const sMat = si % 2 === 0 ? matCanopy : matCream;
            const rThick = (si % 2 === 0 ? 0.036 : 0.032) * S;
            const stripePts = [];
            for (let ai = 0; ai <= archSamples; ai++) {
                const u = ai / archSamples;
                const ang = Math.PI * (1 - u);
                const px = Math.cos(ang) * (canopyHalfW + 0.02 * S);
                const py = L.canopyEaveY + Math.sin(ang) * (L.canopyApexY - L.canopyEaveY + 0.035 * S);
                stripePts.push([px, py, zMid]);
            }
            const stripeGeo = makeTaperedTube(stripePts, rThick, 16, 6, {
                profile: 'rect', aspect: (stripeLen * 0.52) / rThick, normalHint: [0, 0, 1]
            });
            chassisPivot.add(markNamedPart(makeMesh(`canopy_stripe_${si}`, stripeGeo, sMat)));
            stripeGeo.dispose();
        }

        // Scalloped hanging valance flaps along both side eaves
        const scallopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.16 * S, stripeLen * 0.86, 0.012 * S, 1, 2.2));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let si = 0; si < stripeCount; si++) {
                const zMid = canopyRearZ + (si + 0.5) * stripeLen;
                const flap = makeMesh(`canopy_valance_${tag}_${si}`, scallopGeo, si % 2 === 0 ? matCanopy : matCream);
                flap.position.set(sgn * (canopyHalfW + 0.022 * S), L.canopyEaveY - 0.08 * S, zMid);
                flap.rotation.z = sgn * 0.08;
                chassisPivot.add(flap);
            }
        }
        scallopGeo.dispose();

        // Rolled side canvas curtain tied on +X eave (asymmetry)
        const rolledCurtainGeo = makeLatheProfile([
            [0, -canopyLen * 0.42], [0.068 * S, -canopyLen * 0.40], [0.072 * S, 0],
            [0.068 * S, canopyLen * 0.40], [0, canopyLen * 0.42]
        ], 10);
        rolledCurtainGeo.rotateX(Math.PI * 0.5);
        const rolledCurtain = makeMesh('rolled_side_curtain_l', rolledCurtainGeo, matCream);
        rolledCurtain.position.set(canopyHalfW - 0.04 * S, L.canopyEaveY - 0.06 * S, canopyCenterZ);
        chassisPivot.add(rolledCurtain);
        rolledCurtainGeo.dispose();

        // Hanging Merchant Signboard on Front-Left Canopy Post (+X)
        const signBracketZ = L.bedFrontZ - 0.04 * S;
        const signBracketY = L.canopyEaveY - 0.08 * S;
        makeStrutBetween('sign_bracket_arm', [archHalfW, signBracketY, signBracketZ], [archHalfW + 0.46 * S, signBracketY, signBracketZ], 0.016 * S, matIron, { parent: chassisPivot });
        makeStrutBetween('sign_bracket_brace', [archHalfW, signBracketY - 0.16 * S, signBracketZ], [archHalfW + 0.24 * S, signBracketY, signBracketZ], 0.013 * S, matIron, { parent: chassisPivot });
        const signBoard = markNamedPart(makeMesh(
            'merchant_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.036 * S, 0.010 * S, 2, 2.4)),
            matWoodDark
        ));
        signBoard.position.set(archHalfW + 0.26 * S, signBracketY - 0.16 * S, signBracketZ);
        chassisPivot.add(signBoard);
        mountSurfaceDecal('merchant_sign_front', signBoard, matSignDecal, [0.38 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.005 * S });
        mountSurfaceDecal('merchant_sign_back', signBoard, matSignDecal, [0.38 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.005 * S });
    }

    // ---- 7. Hanging Brass Merchant Lanterns (Front-Right & Rear-Left) ----
    const buildBrassLantern = (prefix, anchorPos, armDirX, armDirZ) => {
        const hookEnd = [anchorPos[0] + armDirX * 0.20 * S, anchorPos[1] + 0.16 * S, anchorPos[2] + armDirZ * 0.16 * S];
        const armPts = [
            anchorPos,
            [anchorPos[0] + armDirX * 0.12 * S, anchorPos[1] + 0.22 * S, anchorPos[2] + armDirZ * 0.08 * S],
            hookEnd
        ];
        const armGeo = makeTaperedTube(armPts, 0.014 * S, 10, 6);
        chassisPivot.add(makeMesh(`${prefix}_bracket`, armGeo, matIron));
        armGeo.dispose();

        const lGroup = makeGroup(`${prefix}_assembly`);
        lGroup.position.set(hookEnd[0], hookEnd[1] - 0.14 * S, hookEnd[2]);
        const capGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.068 * S, 0.04 * S], [0.024 * S, 0.08 * S], [0, 0.095 * S]], 6);
        const cap = makeMesh(`${prefix}_cap`, capGeo, matBrass);
        cap.position.y = 0.065 * S;
        const baseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.072 * S, 0.045 * S], [0, 0.045 * S]], 6);
        const base = makeMesh(`${prefix}_base`, baseGeo, matBrass);
        base.position.y = -0.105 * S;
        const glassMesh = makeMesh(`${prefix}_glass`, makeLatheProfile([[0, -0.06 * S], [0.062 * S, -0.06 * S], [0.068 * S, 0.065 * S], [0, 0.065 * S]], 6), matGlass, false);
        const coreMesh = makeMesh(`${prefix}_flame_core`, new THREE.SphereGeometry(0.036 * S, 8, 6), matLanternGlow, false);
        lGroup.add(cap, base, glassMesh, coreMesh);
        chassisPivot.add(lGroup);
        capGeo.dispose();
        baseGeo.dispose();
    };

    buildBrassLantern('front_lantern', [-L.bedHalfW + 0.02 * S, wallTopY + 0.12 * S, L.bedFrontZ - 0.04 * S], -1, 1);
    buildBrassLantern('rear_lantern', [L.bedHalfW - 0.02 * S, wallTopY + 0.06 * S, L.bedRearZ + 0.05 * S], 1, -1);

    // ---- 8. Rich Merchant Cargo Diorama (Barrel, Crates, Spice Sacks, Amphora, Rolled Rug) ----
    const cargoFloorY = L.bedBotY + L.bedDeckH;

    // Oak merchant barrel with iron hoops (rear-left)
    const barrelH = 0.56 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.23 * S, barrelH * 0.28], [0.24 * S, barrelH * 0.5],
        [0.23 * S, barrelH * 0.72], [0.19 * S, barrelH], [0, barrelH]
    ], 14);
    const barrel = markNamedPart(makeMesh('cargo_oak_barrel', barrelGeo, matWoodWarm));
    barrel.position.set(0.28 * S, cargoFloorY - 0.01 * S, L.bedRearZ + 0.42 * S);
    barrel.rotation.z = (rand() - 0.5) * 0.05;
    chassisPivot.add(barrel);
    barrelGeo.dispose();

    const hoopRingGeo = makeLatheProfile([
        [0.215 * S, -0.018 * S], [0.238 * S, -0.018 * S], [0.238 * S, 0.018 * S], [0.215 * S, 0.018 * S], [0.215 * S, -0.018 * S]
    ], 14);
    for (const fy of [0.14, 0.86]) {
        const bHoop = makeMesh(`barrel_hoop_${fy > 0.5 ? 'top' : 'bot'}`, hoopRingGeo, matIron);
        bHoop.position.set(barrel.position.x, cargoFloorY + barrelH * fy, barrel.position.z);
        chassisPivot.add(bHoop);
    }
    hoopRingGeo.dispose();

    // Wooden merchant goods crates (center-right & stacked)
    const crate1 = markNamedPart(makeMesh(
        'cargo_crate_large',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.38 * S, 0.50 * S, 0.018 * S, 2, 2.4)),
        matWoodWarm
    ));
    crate1.position.set(-0.24 * S, cargoFloorY + 0.18 * S, L.bedRearZ + 0.48 * S);
    crate1.rotation.y = 0.08;
    const crate2 = makeMesh(
        'cargo_crate_small',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.36 * S, 0.016 * S, 2, 2.4)),
        matWoodDark
    );
    crate2.position.set(-0.22 * S, cargoFloorY + 0.50 * S, L.bedRearZ + 0.52 * S);
    crate2.rotation.y = -0.14;
    chassisPivot.add(crate1, crate2);

    // Plump woven spice sacks (mid-bed)
    const sackGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.92, seed: 17 });
    const sack1 = makeMesh('cargo_spice_sack_1', sackGeo, matSack);
    sack1.position.set(0.24 * S, cargoFloorY + 0.18 * S, L.bedCenterZ + 0.18 * S);
    sack1.rotation.set(0.12, 0.4, -0.16);
    const sack2 = makeMesh('cargo_spice_sack_2', sackGeo, matCream);
    sack2.position.set(-0.18 * S, cargoFloorY + 0.17 * S, L.bedCenterZ + 0.24 * S);
    sack2.rotation.set(-0.10, -0.5, 0.14);
    chassisPivot.add(sack1, sack2);
    sackGeo.dispose();

    // Glazed ceramic spice amphora tucked by the crates
    const amphoraGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0.01 * S], [0.14 * S, 0.14 * S], [0.13 * S, 0.28 * S],
        [0.055 * S, 0.38 * S], [0.078 * S, 0.45 * S], [0.062 * S, 0.45 * S], [0, 0.40 * S]
    ], 12);
    const amphora = markNamedPart(makeMesh('cargo_ceramic_amphora', amphoraGeo, matCeramic));
    amphora.position.set(0.30 * S, cargoFloorY - 0.01 * S, L.bedCenterZ - 0.10 * S);
    chassisPivot.add(amphora);
    amphoraGeo.dispose();

    // Rolled bazaar carpet strapped along exterior right (-X) wall (macro asymmetry)
    const rugLen = L.bedL * 0.62;
    const rugGeo = makeLatheProfile([
        [0, -rugLen * 0.5], [0.088 * S, -rugLen * 0.48], [0.092 * S, 0],
        [0.088 * S, rugLen * 0.48], [0, rugLen * 0.5]
    ], 12);
    rugGeo.rotateX(Math.PI * 0.5);
    const rolledRug = markNamedPart(makeMesh('exterior_rolled_carpet', rugGeo, matCanopy));
    rolledRug.position.set(-L.bedHalfW - 0.09 * S, wallTopY - 0.04 * S, L.bedCenterZ - 0.06 * S);
    chassisPivot.add(rolledRug);
    rugGeo.dispose();

    const strapRingGeo = makeLatheProfile([
        [0.085 * S, -0.022 * S], [0.102 * S, -0.022 * S], [0.102 * S, 0.022 * S], [0.085 * S, 0.022 * S], [0.085 * S, -0.022 * S]
    ], 12);
    strapRingGeo.rotateX(Math.PI * 0.5);
    for (const dz of [-0.28, 0.28]) {
        const rStrap = makeMesh(`carpet_strap_${dz > 0 ? 'f' : 'r'}`, strapRingGeo, matLeather);
        rStrap.position.set(rolledRug.position.x, rolledRug.position.y, rolledRug.position.z + dz * rugLen);
        chassisPivot.add(rStrap);
    }
    strapRingGeo.dispose();

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, benchY + 0.10 * S, benchZ + 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('reins_anchor', chassisPivot, [0, yokeY + 0.12 * S, yokeZ], [0, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('cargo_slot_1', chassisPivot, [0.02 * S, cargoFloorY + 0.02 * S, L.bedCenterZ + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_2', chassisPivot, [0.22 * S, cargoFloorY + 0.56 * S, L.bedRearZ + 0.42 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_draft_shafts',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, shaftYBase + 0.12 * S, L.bedFrontZ + L.shaftLen * 0.5],
        halfExtents: [L.shaftHalfW + 0.08 * S, 0.24 * S, L.shaftLen * 0.52],
        layer: 'vehicle'
    });
    addAutoCollider(tailgateOffset, { name: 'col_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}