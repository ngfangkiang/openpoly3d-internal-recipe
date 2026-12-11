// Asset: desert_merchant_cart | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi desert caravan merchant cart with spoked iron-rimmed wheels,
// striped sun-awning, terracotta amphorae, spice sacks, brass night lantern & pennant.

export const meta = {
    id: 'desert_merchant_cart',
    name: 'Desert Merchant Cart',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['caravan_prop', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['desert', 'cart', 'wagon', 'caravan', 'merchant', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saffron_dune', options: ['saffron_dune', 'indigo_oasis', 'crimson_bazaar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cartLength: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 2.8, step: 0.2 },
        hasAwningAndLantern: { type: 'boolean', group: 'structure', default: true },
        cargoLoad: { type: 'select', group: 'structure', default: 'full', options: ['light', 'full'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saffron Caravan Cart', values: { colorway: 'saffron_dune', accentColor: '', cartLength: 2.4, hasAwningAndLantern: true, cargoLoad: 'full', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Dune Handcart', values: { colorway: 'saffron_dune', accentColor: '', cartLength: 2.0, hasAwningAndLantern: false, cargoLoad: 'light', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bazaar Wagon', values: { colorway: 'crimson_bazaar', accentColor: '', cartLength: 2.8, hasAwningAndLantern: true, cargoLoad: 'full', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Oasis Night Lantern', values: { colorway: 'indigo_oasis', accentColor: '#FF9E2C', cartLength: 2.4, hasAwningAndLantern: true, cargoLoad: 'light', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Flatbed', values: { colorway: 'crimson_bazaar', accentColor: '#00E5FF', cartLength: 2.6, hasAwningAndLantern: false, cargoLoad: 'full', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_oasis_tent', 'arabian_spice_stall', 'camel_caravan_mount', 'sandstone_water_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFlaredRoof,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saffron_dune', 'indigo_oasis', 'crimson_bazaar'], 'saffron_dune');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cartLength = clamp(options.cartLength, 2.0, 2.8, 2.4);
    const hasAwningAndLantern = options.hasAwningAndLantern !== undefined ? Boolean(options.hasAwningAndLantern) : true;
    const cargoLoad = pick(options.cargoLoad, ['light', 'full'], 'full');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cartLength, hasAwningAndLantern, cargoLoad, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        saffron_dune: { wood: '#A87444', woodDark: '#6C4525', cloth: '#E08A2E', trim: '#FFF3DC', clay: '#C66B44', glow: '#FF9E2C' },
        indigo_oasis: { wood: '#9A6C42', woodDark: '#5E3D22', cloth: '#2D5F9A', trim: '#F4DFB6', clay: '#BA6542', glow: '#FFBE42' },
        crimson_bazaar: { wood: '#9C683C', woodDark: '#5B371F', cloth: '#B8363E', trim: '#F6E2B8', clay: '#C8724B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.saffron_dune;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWheel: 0.48 * S,
        wheelW: 0.11 * S,
        bedW: 1.34 * S,
        bedL: cartLength * S,
        bedFloorY: 0.58 * S,
        bedThick: 0.095 * S,
        sideH: 0.50 * S,
        axleZ: -0.10 * S,
        axleHalfX: 0.83 * S,
        shaftLen: 1.02 * S,
        postH: 1.24 * S,
        awningPitchH: 0.40 * S,
        awningThick: 0.055 * S,
        awningSag: 0.04 * S,
        hasAwningAndLantern: hasAwningAndLantern ? 1 : 0
    });

    const matWood = makeMat('mat_cart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
        color: '#3B414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_cart_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClothTrim = makeMat('mat_cart_cloth_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClay = makeMat('mat_cart_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.86, metalness: 0.02
    });
    const matWoven = makeMat('mat_cart_woven', 'secondary_trim', {
        color: '#CCA76E', roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
    });
    const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
        color: '#6A3F23', roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matSpice = makeMat('mat_cart_spice', 'primary_surface', {
        color: '#D97B24', roughness: 0.90, metalness: 0.01
    });
    const matGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
        color: '#FFF1D4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saffron_dune;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
        if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cart_cloth) matByName.mat_cart_cloth.color.set(p.cloth);
        if (matByName.mat_cart_cloth_trim) matByName.mat_cart_cloth_trim.color.set(p.trim);
        if (matByName.mat_cart_clay) matByName.mat_cart_clay.color.set(p.clay);
        if (matByName.mat_cart_lantern_glow) {
            matByName.mat_cart_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_cart_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_cart_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Undercarriage, Axle & Front Resting Legs ----
    const axleBeam = markNamedPart(makeMesh(
        'cart_axle_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.axleHalfX * 2.02, 0.11 * S, 0.11 * S, 0.022 * S, 2, 2.5)),
        matWoodDark
    ));
    axleBeam.position.set(0, L.rWheel, L.axleZ);
    animGroup.add(axleBeam);

    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.10 * S, L.bedL * 0.96, 0.02 * S, 2, 2.5));
    const bolsterGeo = makeRoundedBox(0.12 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stringer = makeMesh(`cart_stringer_${tag}`, stringerGeo, matWoodDark);
        stringer.position.set(sx * (L.bedW * 0.34), L.bedFloorY - 0.045 * S, 0);
        const bolster = makeMesh(`cart_axle_bolster_${tag}`, bolsterGeo, matIron);
        bolster.position.set(sx * (L.bedW * 0.34), L.rWheel + 0.045 * S, L.axleZ);
        animGroup.add(stringer, bolster);

        const legTop = [sx * (L.bedW * 0.34), L.bedFloorY - 0.05 * S, L.bedL * 0.36];
        const legBot = [sx * (L.bedW * 0.38), 0.04 * S, L.bedL * 0.40];
        makeStrutBetween(`cart_kickstand_${tag}`, legTop, legBot, [0.036 * S, 0.030 * S], matWoodDark, { parent: animGroup, embed: 0.02 * S });
        const footCap = makeMesh(`cart_kickstand_foot_${tag}`, makeRoundedBox(0.085 * S, 0.045 * S, 0.095 * S, 0.014 * S, 1, 2.5), matIron);
        footCap.position.set(legBot[0], 0.0225 * S, legBot[2]);
        animGroup.add(footCap);
    }
    stringerGeo.dispose();
    bolsterGeo.dispose();

    // ---- 2. Spoked Iron-Rimmed Desert Wheels ----
    const rimSegs = 24;
    const makeCirclePts = (rad, n) => {
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };
    const ironTireGeo = makeBeveledExtrude(
        makeCirclePts(L.rWheel, rimSegs),
        L.wheelW + 0.008 * S,
        0.009 * S,
        { axis: 'x', holes: [makeCirclePts(L.rWheel - 0.034 * S, rimSegs)], bevelSegments: 2 }
    );
    const woodFelloeGeo = makeBeveledExtrude(
        makeCirclePts(L.rWheel - 0.030 * S, rimSegs),
        L.wheelW - 0.008 * S,
        0.010 * S,
        { axis: 'x', holes: [makeCirclePts(L.rWheel - 0.112 * S, rimSegs)], bevelSegments: 2 }
    );
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.92],
        [0.072 * S, -L.wheelW * 0.92],
        [0.092 * S, -L.wheelW * 0.42],
        [0.098 * S, 0],
        [0.092 * S, L.wheelW * 0.42],
        [0.072 * S, L.wheelW * 0.92],
        [0, L.wheelW * 0.92]
    ], 14);
    const hubCapGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.064 * S, 0.025 * S],
        [0.042 * S, 0.052 * S],
        [0, 0.062 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wheelGrp = markNamedPart(makeGroup(`cart_wheel_${tag}`));
        wheelGrp.position.set(sx * L.axleHalfX, L.rWheel, L.axleZ);
        animGroup.add(wheelGrp);

        wheelGrp.add(
            makeMesh(`wheel_tire_${tag}`, ironTireGeo, matIron),
            makeMesh(`wheel_felloe_${tag}`, woodFelloeGeo, matWood)
        );
        const hub = makeMesh(`wheel_hub_${tag}`, hubGeo, matWoodDark);
        hub.rotation.z = Math.PI * 0.5;
        const cap = makeMesh(`wheel_hubcap_${tag}`, hubCapGeo, matBrass);
        cap.position.set(sx * (L.wheelW * 0.88), 0, 0);
        cap.rotation.z = -sx * Math.PI * 0.5;
        wheelGrp.add(hub, cap);

        const spokeCount = 8;
        const rSpokeOuter = L.rWheel - 0.088 * S;
        for (let si = 0; si < spokeCount; si++) {
            const ang = (si / spokeCount) * Math.PI * 2;
            makeStrutBetween(
                `wheel_spoke_${tag}_${si}`,
                [0, 0, 0],
                [0, Math.cos(ang) * rSpokeOuter, Math.sin(ang) * rSpokeOuter],
                [0.024 * S, 0.019 * S],
                matWood,
                { parent: wheelGrp, embed: 0.025 * S, radialSeg: 8 }
            );
        }
    }
    ironTireGeo.dispose();
    woodFelloeGeo.dispose();
    hubGeo.dispose();
    hubCapGeo.dispose();

    // ---- 3. Cart Bed, Slatted Sideboards, Tailgate & Front Yoke Shafts ----
    const bedDeck = markNamedPart(makeMesh(
        'cart_bed_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.bedThick, L.bedL, 0.022 * S, 2, 2.45)),
        matWood
    ));
    bedDeck.position.set(0, L.bedFloorY + L.bedThick * 0.5, 0);
    animGroup.add(bedDeck);

    const deckTopY = L.bedFloorY + L.bedThick;
    const plankCount = 5;
    const plankW = (L.bedW - 0.14 * S) / plankCount - 0.016 * S;
    const plankGeo = makeRoundedBox(plankW, 0.018 * S, L.bedL - 0.12 * S, 0.005 * S, 1, 2.5);
    for (let pi = 0; pi < plankCount; pi++) {
        const px = -L.bedW * 0.5 + 0.07 * S + (pi + 0.5) * ((L.bedW - 0.14 * S) / plankCount);
        const plank = makeMesh(`cart_deck_plank_${pi}`, plankGeo, pi % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, deckTopY + 0.006 * S, 0);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const sideBoardGeo = makeRoundedBox(0.068 * S, L.sideH * 0.52, L.bedL - 0.06 * S, 0.015 * S, 2, 2.45);
    const sideTopRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.072 * S, L.bedL + 0.04 * S, 0.016 * S, 2, 2.5));
    const stanchionGeo = makeRoundedBox(0.074 * S, L.sideH + 0.06 * S, 0.074 * S, 0.014 * S, 1, 2.5);
    const rivetGeo = makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, amp: 0.0 });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sb = markNamedPart(makeMesh(`cart_sideboard_${tag}`, sideBoardGeo, matWood));
        sb.position.set(sx * (L.bedW * 0.5 - 0.036 * S), deckTopY + L.sideH * 0.25, 0);
        sb.rotation.z = -sx * 0.06;
        const rail = makeMesh(`cart_top_rail_${tag}`, sideTopRailGeo, matWoodDark);
        rail.position.set(sx * (L.bedW * 0.5 - 0.015 * S), deckTopY + L.sideH, 0);
        animGroup.add(sb, rail);

        for (const [si, zFrac] of [-0.46, -0.15, 0.15, 0.46].entries()) {
            const st = makeMesh(`cart_stanchion_${tag}_${si}`, stanchionGeo, matWoodDark);
            st.position.set(sx * (L.bedW * 0.5 - 0.032 * S), deckTopY + L.sideH * 0.5, L.bedL * zFrac);
            animGroup.add(st);
        }
        for (const sz of [-1, 1]) {
            const bracket = makeMesh(`cart_bracket_${tag}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.016 * S, 1, 2.6)), matIron);
            bracket.position.set(sx * (L.bedW * 0.5 - 0.02 * S), deckTopY + 0.12 * S, sz * (L.bedL * 0.5 - 0.02 * S));
            const rivet = makeMesh(`cart_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.bedW * 0.5 + 0.038 * S), deckTopY + 0.12 * S, sz * (L.bedL * 0.5 - 0.02 * S));
            animGroup.add(bracket, rivet);
        }
    }
    sideBoardGeo.dispose();
    sideTopRailGeo.dispose();
    stanchionGeo.dispose();

    const frontBoard = markNamedPart(makeMesh(
        'cart_front_headboard',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, L.sideH + 0.04 * S, 0.075 * S, 0.016 * S, 2, 2.45)),
        matWood
    ));
    frontBoard.position.set(0, deckTopY + (L.sideH + 0.04 * S) * 0.5, L.bedL * 0.5 - 0.038 * S);
    animGroup.add(frontBoard);

    const crestMat = makeCanvasDecal('mat_cart_sunburst_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('cart_front_crest', frontBoard, crestMat, [0.38 * S, 0.38 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    const tailgate = markNamedPart(makeMesh(
        'cart_rear_tailgate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, L.sideH * 0.88, 0.072 * S, 0.016 * S, 2, 2.45)),
        matWood
    ));
    tailgate.position.set(0, deckTopY + L.sideH * 0.44, -L.bedL * 0.5 + 0.036 * S);
    animGroup.add(tailgate);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.sideH * 0.72, 0.024 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`tailgate_hinge_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(sx * (L.bedW * 0.30), deckTopY + L.sideH * 0.42, -L.bedL * 0.5 - 0.006 * S);
        const pin = makeMesh(`tailgate_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        pin.position.set(sx * (L.bedW * 0.30), deckTopY + L.sideH * 0.68, -L.bedL * 0.5 - 0.020 * S);
        animGroup.add(strap, pin);
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const shaftEndZ = L.bedL * 0.5 + L.shaftLen;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pts = [
            [sx * (L.bedW * 0.34), L.bedFloorY - 0.03 * S, L.bedL * 0.38],
            [sx * (L.bedW * 0.33), L.bedFloorY + 0.02 * S, L.bedL * 0.5 + L.shaftLen * 0.45],
            [sx * (L.bedW * 0.27), L.bedFloorY + 0.09 * S, shaftEndZ]
        ];
        const shaftMesh = markNamedPart(makeMesh(
            `cart_pull_shaft_${tag}`,
            makeTaperedTube(pts, [0.044 * S, 0.038 * S, 0.032 * S], 12, 8, { profile: 'round', capEnds: true }),
            matWoodDark
        ));
        const ring = makeMesh(`shaft_hitch_ring_${tag}`, makeLatheProfile([
            [0, -0.022 * S], [0.042 * S, -0.022 * S], [0.042 * S, 0.022 * S], [0, 0.022 * S]
        ], 10), matBrass);
        ring.position.set(pts[2][0], pts[2][1], pts[2][2] - 0.06 * S);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(shaftMesh, ring);
    }
    const yokeBar = markNamedPart(makeMesh(
        'cart_front_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.64, 0.065 * S, 0.075 * S, 0.018 * S, 2, 2.5)),
        matWood
    ));
    yokeBar.position.set(0, L.bedFloorY + 0.08 * S, shaftEndZ - 0.14 * S);
    animGroup.add(yokeBar);

    // ---- 4. Desert Cargo (Analytical Non-Overlapping Placement) ----
    const cargoY = deckTopY + 0.012 * S;
    const amphoraGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.125 * S, 0.08 * S],
        [0.185 * S, 0.26 * S],
        [0.170 * S, 0.42 * S],
        [0.085 * S, 0.54 * S],
        [0.078 * S, 0.64 * S],
        [0.112 * S, 0.68 * S],
        [0.105 * S, 0.71 * S],
        [0.068 * S, 0.71 * S],
        [0, 0.65 * S]
    ], 16);
    const amphoraPositions = [
        { id: '1', x: -L.bedW * 0.24, z: -L.bedL * 0.24, sc: 1.0, tilt: 0.03 },
        { id: '2', x: -L.bedW * 0.22, z: -L.bedL * 0.02, sc: 0.86, tilt: -0.04 }
    ];
    for (const ap of amphoraPositions) {
        const amp = markNamedPart(makeMesh(`cargo_amphora_${ap.id}`, amphoraGeo, matClay));
        amp.position.set(ap.x, cargoY, ap.z);
        amp.scale.setScalar(ap.sc);
        amp.rotation.z = ap.tilt;
        animGroup.add(amp);
        for (const hs of [-1, 1]) {
            const hPts = [
                [ap.x + hs * 0.085 * S * ap.sc, cargoY + 0.58 * S * ap.sc, ap.z],
                [ap.x + hs * 0.195 * S * ap.sc, cargoY + 0.50 * S * ap.sc, ap.z],
                [ap.x + hs * 0.165 * S * ap.sc, cargoY + 0.36 * S * ap.sc, ap.z]
            ];
            animGroup.add(makeMesh(`amphora_handle_${ap.id}_${hs > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, 0.016 * S * ap.sc, 8, 6, { capEnds: true }), matClay));
        }
    }
    amphoraGeo.dispose();

    const crateW = 0.52 * S, crateH = 0.44 * S, crateD = 0.54 * S;
    const crateX = L.bedW * 0.21, crateZ = L.bedL * 0.20;
    const supplyCrate = markNamedPart(makeMesh(
        'cargo_supply_crate',
        bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.022 * S, 2, 2.5)),
        matWood
    ));
    supplyCrate.position.set(crateX, cargoY + crateH * 0.5, crateZ);
    supplyCrate.rotation.y = -0.05;
    animGroup.add(supplyCrate);

    const crateBand = makeMesh('crate_iron_band', makeRoundedBox(crateW + 0.022 * S, 0.055 * S, crateD + 0.022 * S, 0.01 * S, 1, 2.6), matIron);
    crateBand.position.set(crateX, cargoY + crateH * 0.72, crateZ);
    crateBand.rotation.y = -0.05;
    animGroup.add(crateBand);

    const rugLen = 0.74 * S, rRug = 0.125 * S;
    const rugGeo = makeLatheProfile([
        [0, -rugLen * 0.5],
        [rRug, -rugLen * 0.5],
        [rRug * 1.03, 0],
        [rRug, rugLen * 0.5],
        [0, rugLen * 0.5]
    ], 14);
    const rolledRug = markNamedPart(makeMesh('cargo_rolled_rug', rugGeo, matCloth));
    rolledRug.position.set(crateX, cargoY + crateH + rRug - 0.012 * S, crateZ);
    rolledRug.rotation.set(Math.PI * 0.5, 0.14, 0);
    animGroup.add(rolledRug);
    for (const dz of [-0.18 * S, 0.18 * S]) {
        const tie = makeMesh(`rug_strap_${dz > 0 ? 'f' : 'b'}`, makeLatheProfile([
            [0, -0.022 * S], [rRug + 0.012 * S, -0.022 * S], [rRug + 0.012 * S, 0.022 * S], [0, 0.022 * S]
        ], 12), matLeather);
        tie.position.set(crateX + Math.sin(0.14) * dz, cargoY + crateH + rRug - 0.012 * S, crateZ + Math.cos(0.14) * dz);
        tie.rotation.set(Math.PI * 0.5, 0.14, 0);
        animGroup.add(tie);
    }
    rugGeo.dispose();

    if (cargoLoad === 'full') {
        const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.96, seed: 11 });
        for (const [si, sxPos, szPos, sc] of [
            [1, -L.bedW * 0.22, L.bedL * 0.24, 1.0],
            [2, -L.bedW * 0.02, L.bedL * 0.30, 0.85]
        ]) {
            const sack = markNamedPart(makeMesh(`cargo_spice_sack_${si}`, sackGeo, matWoven));
            sack.position.set(sxPos, cargoY + 0.21 * S * sc, szPos);
            sack.scale.setScalar(sc);
            sack.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            const tieRing = makeMesh(`sack_tie_${si}`, makeRoundedBox(0.11 * S * sc, 0.04 * S * sc, 0.11 * S * sc, 0.015 * S, 1, 2.4), matLeather);
            tieRing.position.set(sxPos, cargoY + 0.42 * S * sc, szPos);
            animGroup.add(sack, tieRing);
        }
        sackGeo.dispose();

        const basketX = L.bedW * 0.20, basketZ = -L.bedL * 0.22;
        const basketGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.21 * S, 0.14 * S],
            [0.22 * S, 0.28 * S],
            [0.19 * S, 0.30 * S],
            [0, 0.24 * S]
        ], 14);
        const basket = markNamedPart(makeMesh('cargo_spice_basket', basketGeo, matWoven));
        basket.position.set(basketX, cargoY, basketZ);
        const spiceMound = makeMesh('cargo_spice_mound', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 23 }), matSpice);
        spiceMound.position.set(basketX, cargoY + 0.27 * S, basketZ);
        animGroup.add(basket, spiceMound);
        basketGeo.dispose();

        // Asymmetric side water skin on left (+X) rail
        const skinX = L.bedW * 0.5 + 0.08 * S, skinY = deckTopY + L.sideH * 0.56, skinZ = L.bedL * 0.18;
        const waterSkin = markNamedPart(makeMesh(
            'side_water_skin',
            makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.62, scaleY: 1.25, scaleZ: 0.92, seed: 37 }),
            matLeather
        ));
        waterSkin.position.set(skinX, skinY, skinZ);
        makeStrutBetween('water_skin_strap', [L.bedW * 0.5 - 0.01 * S, deckTopY + L.sideH + 0.01 * S, skinZ], [skinX, skinY + 0.12 * S, skinZ], 0.014 * S, matLeather, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(waterSkin);
    }

    // ---- 5. Striped Sun-Awning, Brass Night Lantern & Skinned Caravan Pennant ----
    let roofSocketY = deckTopY + L.sideH + 0.08 * S;
    if (hasAwningAndLantern) {
        const postBaseY = deckTopY + L.sideH - 0.02 * S;
        const awningBaseY = postBaseY + L.postH - 0.04 * S;
        const awningW = L.bedW + 0.34 * S;
        const awningD = L.bedL + 0.26 * S;
        roofSocketY = awningBaseY + L.awningPitchH + 0.08 * S;

        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, L.postH, 0.078 * S, 0.015 * S, 1, 2.5));
        const collarGeo = makeRoundedBox(0.105 * S, 0.08 * S, 0.105 * S, 0.014 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const px = sx * (L.bedW * 0.5 - 0.02 * S);
                const pz = sz * (L.bedL * 0.5 - 0.06 * S);
                const post = makeMesh(`awning_post_${tag}`, postGeo, matWoodDark);
                post.position.set(px, postBaseY + L.postH * 0.5, pz);
                const collar = makeMesh(`awning_collar_${tag}`, collarGeo, matIron);
                collar.position.set(px, postBaseY + 0.03 * S, pz);
                animGroup.add(post, collar);
            }
        }
        postGeo.dispose();
        collarGeo.dispose();

        const awningRoof = markNamedPart(makeMesh(
            'cart_sun_awning',
            makeFlaredRoof(awningW, L.awningPitchH, awningD, L.awningThick, L.awningSag, { ridgeAxis: 'z' }),
            matCloth
        ));
        awningRoof.position.set(0, awningBaseY, 0);
        animGroup.add(awningRoof);

        const ridgePole = makeMesh('awning_ridge_pole', makeRoundedBox(0.085 * S, 0.085 * S, awningD + 0.16 * S, 0.02 * S, 2, 2.5), matWoodDark);
        ridgePole.position.set(0, awningBaseY + L.awningPitchH + 0.015 * S, 0);
        animGroup.add(ridgePole);

        const stripeGeo = makeRoundedBox(awningW * 0.46, 0.022 * S, 0.19 * S, 0.008 * S, 1, 2.4);
        const slopeAng = Math.atan2(L.awningPitchH, awningW * 0.5);
        for (const [si, zFrac] of [-0.30, 0, 0.30].entries()) {
            for (const sx of [-1, 1]) {
                const stripe = makeMesh(`awning_stripe_${si}_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matClothTrim);
                stripe.position.set(sx * awningW * 0.25, awningBaseY + L.awningPitchH * 0.54 + 0.016 * S, awningD * zFrac);
                stripe.rotation.z = -sx * slopeAng;
                animGroup.add(stripe);
            }
        }
        stripeGeo.dispose();

        const valanceGeo = makeRoundedBox(0.032 * S, 0.14 * S, awningD - 0.04 * S, 0.01 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            const val = makeMesh(`awning_valance_${sx > 0 ? 'l' : 'r'}`, valanceGeo, matClothTrim);
            val.position.set(sx * (awningW * 0.5 - 0.02 * S), awningBaseY - 0.055 * S, 0);
            animGroup.add(val);
        }
        valanceGeo.dispose();

        // Hero Asymmetric Front-Left (+X, +Z) Hanging Brass Lantern
        const lPostX = L.bedW * 0.5 - 0.02 * S;
        const lPostZ = L.bedL * 0.5 - 0.06 * S;
        const hookTip = [lPostX + 0.24 * S, awningBaseY - 0.14 * S, lPostZ + 0.26 * S];
        const bracketPts = [
            [lPostX, awningBaseY - 0.20 * S, lPostZ],
            [lPostX + 0.14 * S, awningBaseY - 0.08 * S, lPostZ + 0.16 * S],
            hookTip
        ];
        animGroup.add(makeMesh('lantern_bracket', makeTaperedTube(bracketPts, [0.020 * S, 0.016 * S, 0.013 * S], 10, 6, { capEnds: true }), matIron));

        const lanCenterY = hookTip[1] - 0.26 * S;
        makeStrutBetween('lantern_chain', hookTip, [hookTip[0], lanCenterY + 0.12 * S, hookTip[2]], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

        const lanGrp = markNamedPart(makeGroup('cart_brass_lantern'));
        lanGrp.position.set(hookTip[0], lanCenterY, hookTip[2]);
        animGroup.add(lanGrp);

        const lanCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0.06 * S], [0.088 * S, 0.06 * S], [0.072 * S, 0.11 * S], [0.022 * S, 0.15 * S], [0, 0.16 * S]
        ], 10), matBrass);
        const lanBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.12 * S], [0.045 * S, -0.12 * S], [0.082 * S, -0.07 * S], [0.078 * S, -0.05 * S], [0, -0.05 * S]
        ], 10), matBrass);
        const lanGlass = makeMesh('lantern_glass', makeLatheProfile([
            [0, -0.055 * S], [0.064 * S, -0.055 * S], [0.070 * S, 0.062 * S], [0, 0.062 * S]
        ], 10), matGlass, false);
        const lanCore = makeMesh('lantern_flame_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 }), matGlow, false);
        lanCore.position.set(0, 0.004 * S, 0);
        lanGrp.add(lanCap, lanBase, lanGlass, lanCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = Math.cos(ca) * 0.072 * S, cz = Math.sin(ca) * 0.072 * S;
            makeStrutBetween(`lantern_cage_${ci}`, [cx, -0.06 * S, cz], [cx, 0.07 * S, cz], 0.007 * S, matBrass, { parent: lanGrp, embed: 0.01 * S, radialSeg: 6 });
        }

        // Hero Asymmetric Rear-Right (-X, -Z) Skinned Caravan Pennant
        const poleX = -(L.bedW * 0.5 - 0.02 * S);
        const poleZ = -(L.bedL * 0.5 - 0.06 * S);
        const poleTopY = awningBaseY + 0.62 * S;
        makeStrutBetween('pennant_pole', [poleX, awningBaseY - 0.08 * S, poleZ], [poleX, poleTopY, poleZ], [0.022 * S, 0.016 * S], matWoodDark, { parent: animGroup, embed: 0.02 * S });
        const finial = makeMesh('pennant_finial', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matBrass);
        finial.position.set(poleX, poleTopY + 0.02 * S, poleZ);
        animGroup.add(finial);

        const crossBar = makeMesh('pennant_crossbar', makeRoundedBox(0.32 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        crossBar.position.set(poleX - 0.14 * S, poleTopY - 0.06 * S, poleZ);
        animGroup.add(crossBar);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX - 0.14 * S, poleTopY - 0.07 * S, poleZ], {
            role: 'cloth_banner',
            kind: 'skinned_bone',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-18, 18] }
        });
        const flagGeo = makeSubdividedSheet(0.28 * S, 0.54 * S, 0.012 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.22,
            curveZ: -0.05 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('caravan_pennant', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        if (flagRig && flagRig.mesh) flagRig.mesh.receiveShadow = false;
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, shaftEndZ + 0.14 * S], [0, 0, 0], { accepts: ['reins_anchor', 'character_rider'] });
    addSocket('cargo_slot_1', animGroup, [0, cargoY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_desert_cart_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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