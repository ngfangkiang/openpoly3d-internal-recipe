// Asset: modular_tower_balcony | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: hinge_mechanism (double balcony doors)
// 3-tier stone tower wall + cantilevered corbel balcony + 3 balustrade styles + optional wall lanterns

export const meta = {
    id: 'modular_tower_balcony',
    name: 'Modular Tower Balcony',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_balcony_doors', 'cantilevered_overlook'],
    sceneTags: ['tower', 'balcony', 'modular', 'castle', 'architecture', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_keep', options: ['limestone_keep', 'slate_citadel', 'sandstone_spire'] },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        balconyDepth: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.1 },
        balustradeStyle: { type: 'select', group: 'structure', default: 'stone_balusters', options: ['stone_balusters', 'iron_grille', 'crenellated_parapet'] },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Keep Balcony',
            values: { colorway: 'limestone_keep', wallHeight: 3.0, balconyDepth: 0.78, balustradeStyle: 'stone_balusters', hasLanterns: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Compact Slate Grille',
            values: { colorway: 'slate_citadel', wallHeight: 2.6, balconyDepth: 0.58, balustradeStyle: 'iron_grille', hasLanterns: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Overlook',
            values: { colorway: 'sandstone_spire', wallHeight: 3.4, balconyDepth: 0.98, balustradeStyle: 'stone_balusters', hasLanterns: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Citadel Night',
            values: { colorway: 'slate_citadel', wallHeight: 3.0, balconyDepth: 0.78, balustradeStyle: 'iron_grille', hasLanterns: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crenellated Watch Parapet',
            values: { colorway: 'limestone_keep', wallHeight: 3.2, balconyDepth: 0.88, balustradeStyle: 'crenellated_parapet', hasLanterns: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_tower_wall_window', 'modular_tower_corner_turret', 'modular_tower_arch_gate', 'modular_tower_battlement_roof'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_keep', 'slate_citadel', 'sandstone_spire'], 'limestone_keep');
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const balconyDepth = clamp(options.balconyDepth, 0.58, 0.98, 0.78);
    const balustradeStyle = pick(options.balustradeStyle, ['stone_balusters', 'iron_grille', 'crenellated_parapet'], 'stone_balusters');
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, wallHeight, balconyDepth, balustradeStyle, hasLanterns, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_keep: { stone: '#A9A295', trim: '#7D776C', wood: '#734B2B', iron: '#353B45', brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C', crestBg: '#5C574F' },
        slate_citadel: { stone: '#68717E', trim: '#4A515E', wood: '#5A3A22', iron: '#2C313A', brass: '#C99A45', glass: '#7FC4E8', glow: '#FF9E2C', crestBg: '#3D4450' },
        sandstone_spire: { stone: '#C9AD82', trim: '#967A54', wood: '#6E4726', iron: '#3A3D44', brass: '#DEB058', glass: '#93D6F2', glow: '#FFB03B', crestBg: '#7E6444' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_keep;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.42,
        corniceH: 0.22,
        deckTopY: 0.26,
        deckThick: 0.13,
        doorW: 1.04,
        doorH: 1.82,
        balcW: 1.84,
        balcD: balconyDepth,
        railH: 0.86,
        postW: 0.12
    });

    const matStone = makeMat('mat_balc_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: roleProfile.roughnessLadder.primary || 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_balc_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_balc_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02
    });
    const matIron = makeMat('mat_balc_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_balc_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_balc_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_balc_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.04,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55
    });
    const matCrest = makeCanvasDecal('mat_balc_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.52);
        ctx.lineTo(cx + rOuter * 0.34, cy - rOuter * 0.18);
        ctx.lineTo(cx + rOuter * 0.24, cy + rOuter * 0.42);
        ctx.lineTo(cx, cy + rOuter * 0.56);
        ctx.lineTo(cx - rOuter * 0.24, cy + rOuter * 0.42);
        ctx.lineTo(cx - rOuter * 0.34, cy - rOuter * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.crestBg;
        ctx.fillRect(cx - w * 0.09, cy - h * 0.14, w * 0.18, h * 0.26);
        ctx.fillRect(cx - w * 0.12, cy - h * 0.20, w * 0.055, h * 0.08);
        ctx.fillRect(cx - w * 0.028, cy - h * 0.20, w * 0.056, h * 0.08);
        ctx.fillRect(cx + w * 0.065, cy - h * 0.20, w * 0.055, h * 0.08);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.24 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_keep;
        if (matByName.mat_balc_stone) matByName.mat_balc_stone.color.set(p.stone);
        if (matByName.mat_balc_trim) matByName.mat_balc_trim.color.set(p.trim);
        if (matByName.mat_balc_wood) matByName.mat_balc_wood.color.set(p.wood);
        if (matByName.mat_balc_iron) matByName.mat_balc_iron.color.set(p.iron);
        if (matByName.mat_balc_brass) matByName.mat_balc_brass.color.set(p.brass);
        if (matByName.mat_balc_glass) {
            matByName.mat_balc_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_balc_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_balc_glass, p.glow, 0.55);
        }
        if (matByName.mat_balc_glow) {
            matByName.mat_balc_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_balc_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_balc_glow, p.glow, 1.55);
        }
    });

    const wallColliderNodes = [];
    const balconyColliderNodes = [];

    // 1. Primary 2.000m Grid-Locked Tower Wall (Piers, Sill, Header, Cornice)
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.6);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.doorH + 0.14, L.wallD + 0.048, 0.014, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        wallColliderNodes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.065), L.deckTopY + (L.doorH + 0.14) * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const sillMesh = markNamedPart(makeMesh('wall_door_sill', makeRoundedBox(L.doorW, L.deckTopY, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    sillMesh.position.set(0, L.deckTopY * 0.5, 0);
    animGroup.add(sillMesh);
    wallColliderNodes.push(sillMesh);

    const doorTopY = L.deckTopY + L.doorH;
    const headerH = pierH - doorTopY;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, doorTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    wallColliderNodes.push(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    wallColliderNodes.push(cornice);

    // Cornice dentils strictly inset inside |x| <= 0.94
    const dentilGeo = makeRoundedBox(0.11, 0.055, 0.044, 0.008, 1, 2.5);
    for (let i = 0; i < 7; i++) {
        const dx = -0.84 + i * 0.28;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.028, L.wallD * 0.5 + 0.018);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // Sculpted lintel & arch keystone
    const lintel = makeMesh('door_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.26, 0.11, L.wallD + 0.064, 0.012, 1, 2.6)), matTrim);
    lintel.position.set(0, doorTopY + 0.055, 0);
    animGroup.add(lintel);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.11, 0.13], [0.11, 0.13], [0.075, -0.11], [-0.075, -0.11]], L.wallD + 0.095, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('door_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, doorTopY + 0.07, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Interior step & back-3/4 ashlar relief stones (strictly inboard of |x| <= 0.86)
    const backStep = makeMesh('interior_threshold_step', makeRoundedBox(L.doorW + 0.18, 0.13, 0.16, 0.012, 1, 2.5), matTrim);
    backStep.position.set(0, 0.065, -L.wallD * 0.5 - 0.07);
    animGroup.add(backStep);

    const ashlarSpecs = [
        [-0.77, 1.02, L.wallD * 0.5 + 0.008],
        [0.76, 1.44, L.wallD * 0.5 + 0.008],
        [-0.75, 2.04, L.wallD * 0.5 + 0.008],
        [-0.76, 1.24, -L.wallD * 0.5 - 0.008],
        [0.77, 1.88, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.007, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const blk = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        blk.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(blk);
    }
    ashlarGeo.dispose();

    // 2. Recessed Door Vestibule & Articulated Double Balcony Doors (hinge_mechanism)
    const vestibule = markNamedPart(makeMesh('balcony_door_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH - 0.01, 0.24, 0.055, 0.19, 0.010), matTrim));
    vestibule.position.set(0, L.deckTopY + L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const leafW = L.doorW * 0.5 - 0.05;
    const leafH = L.doorH - 0.04;
    const leafThick = 0.058;
    const doorHingeZ = L.wallD * 0.5 - 0.04;
    const maxOpenRad = 1.48;

    const leafFrameGeo = makeRoundedBox(leafW, leafH, leafThick, 0.009, 1, 2.5);
    const wainscotGeo = makeRoundedBox(leafW - 0.10, leafH * 0.36, leafThick + 0.016, 0.007, 1, 2.5);
    const paneGlassGeo = makeRoundedBox(leafW - 0.12, leafH * 0.48, 0.016, 0.004, 1, 2.4);
    const muntinVGeo = makeRoundedBox(0.022, leafH * 0.48, leafThick + 0.012, 0.004, 1, 2.4);
    const muntinHGeo = makeRoundedBox(leafW - 0.10, 0.022, leafThick + 0.014, 0.004, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.72, 0.048, leafThick + 0.018, 0.006, 1, 2.6));
    const rRing = 0.036;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008, 6, 12);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.doorW * 0.5 - 0.04);
        const limits = sgn > 0 ? [0, 95] : [-95, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.deckTopY, doorHingeZ], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: limits },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openAmount * maxOpenRad, 0] });
        const leafCenterX = -sgn * (leafW * 0.5);

        const leaf = markNamedPart(makeMesh(`balcony_door_leaf_${tag}`, leafFrameGeo, matWood));
        leaf.position.set(leafCenterX, leafH * 0.5, 0);
        doorOff.add(leaf);

        const wainscot = makeMesh(`door_wainscot_${tag}`, wainscotGeo, matWood);
        wainscot.position.set(leafCenterX, leafH * 0.23, 0);
        doorOff.add(wainscot);

        const glassY = leafH * 0.69;
        const pane = makeMesh(`door_glass_${tag}`, paneGlassGeo, matGlass, false);
        pane.position.set(leafCenterX, glassY, 0.016);
        doorOff.add(pane);

        const mV = makeMesh(`door_muntin_v_${tag}`, muntinVGeo, matIron);
        mV.position.set(leafCenterX, glassY, 0);
        const mH = makeMesh(`door_muntin_h_${tag}`, muntinHGeo, matIron);
        mH.position.set(leafCenterX, glassY, 0);
        doorOff.add(mV, mH);

        for (const [si, sy] of [[1, 0.28], [2, leafH - 0.24]]) {
            const strap = makeMesh(`door_hinge_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(-sgn * (leafW * 0.36), sy, 0);
            doorOff.add(strap);
        }

        const handle = makeMesh(`door_handle_${tag}`, ringGeo, matBrass);
        handle.position.set(-sgn * (leafW * 0.80), leafH * 0.46, leafThick * 0.5 + 0.016);
        doorOff.add(handle);
    }
    leafFrameGeo.dispose();
    wainscotGeo.dispose();
    paneGlassGeo.dispose();
    muntinVGeo.dispose();
    muntinHGeo.dispose();
    strapGeo.dispose();
    ringGeo.dispose();

    // 3. Cantilevered Balcony Deck, Moulded Fascia, Corbel Brackets & Heraldic Crest
    const deckFrontZ = L.wallD * 0.5 + L.balcD;
    const deckZCenter = L.wallD * 0.5 + L.balcD * 0.5 - 0.04;
    const deckSlab = markNamedPart(makeMesh('balcony_deck_slab', makeRoundedBox(L.balcW, L.deckThick, L.balcD + 0.08, 0.016, 2, 2.5), matStone));
    deckSlab.position.set(0, L.deckTopY - L.deckThick * 0.5, deckZCenter);
    animGroup.add(deckSlab);
    balconyColliderNodes.push(deckSlab);

    const deckFascia = makeMesh('balcony_deck_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.balcW + 0.044, 0.056, L.balcD + 0.11, 0.012, 1, 2.6)), matTrim);
    deckFascia.position.set(0, L.deckTopY - 0.032, deckZCenter + 0.008);
    animGroup.add(deckFascia);

    // 3 sculpted S-curve stone corbels supporting deck underside down to y = 0.015
    const corbelReach = L.balcD - 0.08;
    const corbelPts = [
        [-0.04, 0.02],
        [0.08, 0.02],
        [0.14, 0.06],
        [corbelReach * 0.58, 0.09],
        [corbelReach, 0.12],
        [corbelReach, 0.165],
        [-0.04, 0.165]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.15, 0.014, { axis: 'x', cornerRadius: 0.012 }));
    for (const [ci, cx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
        const corbel = markNamedPart(makeMesh(`balcony_corbel_${ci}`, corbelGeo, matTrim));
        corbel.position.set(cx, 0, L.wallD * 0.5);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Circular stone crest medallion + canvas heraldry decal on unobstructed front fascia
    const crestPlaque = makeMesh('balcony_crest_plaque', makeLatheProfile([[0, 0], [0.115, 0], [0.115, 0.024], [0.098, 0.034], [0, 0.034]], 16), matTrim);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, L.deckTopY - 0.055, deckFrontZ + 0.012);
    animGroup.add(crestPlaque);

    const crestHost = makeMesh('balcony_crest_plate', makeRoundedBox(0.17, 0.17, 0.016, 0.006, 1, 2.4), matTrim);
    crestHost.position.set(0, L.deckTopY - 0.055, deckFrontZ + 0.036);
    animGroup.add(crestHost);
    mountSurfaceDecal('balcony_crest_decal', crestHost, matCrest, [0.15, 0.15], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 4. Balustrade System (3 Distinct Structural Silhouettes)
    const railX = L.balcW * 0.5 - L.postW * 0.5 - 0.02;
    const railFrontZ = deckFrontZ - L.postW * 0.5 - 0.02;
    const railBackZ = L.wallD * 0.5 + L.postW * 0.5 + 0.01;
    const postH = balustradeStyle === 'crenellated_parapet' ? L.railH + 0.10 : L.railH;

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.012, 1, 2.5));
    const capGeo = makeLatheProfile([[0, 0], [L.postW * 0.68, 0], [L.postW * 0.68, 0.032], [L.postW * 0.42, 0.068], [0, 0.092]], 8);
    const cornerPosts = [
        ['fl', railX, railFrontZ],
        ['fr', -railX, railFrontZ],
        ['bl', railX, railBackZ],
        ['br', -railX, railBackZ]
    ];
    for (const [tag, px, pz] of cornerPosts) {
        const post = markNamedPart(makeMesh(`balc_post_${tag}`, postGeo, matTrim));
        post.position.set(px, L.deckTopY + postH * 0.5 - 0.012, pz);
        animGroup.add(post);
        balconyColliderNodes.push(post);

        const cap = makeMesh(`balc_post_cap_${tag}`, capGeo, matStone);
        cap.position.set(px, L.deckTopY + postH - 0.014, pz);
        animGroup.add(cap);
    }
    postGeo.dispose();
    capGeo.dispose();

    const frontSpan = railX * 2 - L.postW - 0.01;
    const sideSpan = Math.max(0.24, railFrontZ - railBackZ - L.postW - 0.01);
    const sideMidZ = (railFrontZ + railBackZ) * 0.5;

    if (balustradeStyle === 'stone_balusters') {
        const railFrontTop = markNamedPart(makeMesh('balc_handrail_front', bakeConvexEdgeHighlight(makeRoundedBox(frontSpan + 0.02, 0.088, 0.135, 0.014, 1, 2.6)), matTrim));
        railFrontTop.position.set(0, L.deckTopY + L.railH - 0.044, railFrontZ);
        const railFrontBot = makeMesh('balc_plinth_front', makeRoundedBox(frontSpan + 0.02, 0.085, 0.125, 0.010, 1, 2.5), matTrim);
        railFrontBot.position.set(0, L.deckTopY + 0.035, railFrontZ);
        animGroup.add(railFrontTop, railFrontBot);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rTop = makeMesh(`balc_handrail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.088, sideSpan + 0.02, 0.014, 1, 2.6)), matTrim);
            rTop.position.set(sgn * railX, L.deckTopY + L.railH - 0.044, sideMidZ);
            const rBot = makeMesh(`balc_plinth_${tag}`, makeRoundedBox(0.125, 0.085, sideSpan + 0.02, 0.010, 1, 2.5), matTrim);
            rBot.position.set(sgn * railX, L.deckTopY + 0.035, sideMidZ);
            animGroup.add(rTop, rBot);
        }

        const balH = L.railH - 0.15;
        const rBalBase = 0.048;
        const balusterGeo = makeLatheProfile([
            [0, 0], [rBalBase, 0], [rBalBase, 0.05], [0.028, 0.11],
            [0.054, balH * 0.42], [0.042, balH * 0.68], [0.026, balH * 0.84],
            [0.044, balH - 0.04], [0.044, balH], [0, balH]
        ], 10);
        for (let i = 0; i < 5; i++) {
            const bx = -0.56 + i * 0.28;
            const bal = makeMesh(`balc_baluster_f_${i + 1}`, balusterGeo, matStone);
            bal.position.set(bx, L.deckTopY + 0.072, railFrontZ);
            animGroup.add(bal);
        }
        const sideBalCount = L.balcD >= 0.78 ? 2 : 1;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < sideBalCount; i++) {
                const frac = (i + 1) / (sideBalCount + 1);
                const bz = railBackZ + L.postW * 0.5 + frac * sideSpan;
                const bal = makeMesh(`balc_baluster_${tag}_${i + 1}`, balusterGeo, matStone);
                bal.position.set(sgn * railX, L.deckTopY + 0.072, bz);
                animGroup.add(bal);
            }
        }
        balusterGeo.dispose();
    } else if (balustradeStyle === 'iron_grille') {
        const barTopF = markNamedPart(makeMesh('grille_rail_top_f', makeRoundedBox(frontSpan + 0.02, 0.042, 0.052, 0.008, 1, 2.6), matIron));
        barTopF.position.set(0, L.deckTopY + L.railH - 0.06, railFrontZ);
        const barBotF = makeMesh('grille_rail_bot_f', makeRoundedBox(frontSpan + 0.02, 0.036, 0.046, 0.006, 1, 2.6), matIron);
        barBotF.position.set(0, L.deckTopY + 0.07, railFrontZ);
        animGroup.add(barTopF, barBotF);

        const picketH = L.railH - 0.14;
        const picketGeo = makeRoundedBox(0.022, picketH, 0.022, 0.005, 1, 2.4);
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));
        for (let i = 0; i < 7; i++) {
            const px = -0.66 + i * 0.22;
            const p = makeMesh(`grille_picket_f_${i + 1}`, picketGeo, matIron);
            p.position.set(px, L.deckTopY + 0.07 + picketH * 0.5, railFrontZ);
            const f = makeMesh(`grille_finial_f_${i + 1}`, finialGeo, matBrass);
            f.position.set(px, L.deckTopY + L.railH - 0.015, railFrontZ);
            animGroup.add(p, f);
        }
        const scrollRingGeo = new THREE.TorusGeometry(0.075, 0.011, 6, 12);
        for (const [si, sx] of [[1, -0.33], [2, 0.0], [3, 0.33]]) {
            const ring = makeMesh(`grille_scroll_${si}`, scrollRingGeo, matIron);
            ring.position.set(sx, L.deckTopY + L.railH * 0.5, railFrontZ);
            animGroup.add(ring);
        }
        scrollRingGeo.dispose();

        const sidePicketCount = L.balcD >= 0.78 ? 3 : 2;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bTop = makeMesh(`grille_rail_top_${tag}`, makeRoundedBox(0.052, 0.042, sideSpan + 0.02, 0.008, 1, 2.6), matIron);
            bTop.position.set(sgn * railX, L.deckTopY + L.railH - 0.06, sideMidZ);
            const bBot = makeMesh(`grille_rail_bot_${tag}`, makeRoundedBox(0.046, 0.036, sideSpan + 0.02, 0.006, 1, 2.6), matIron);
            bBot.position.set(sgn * railX, L.deckTopY + 0.07, sideMidZ);
            animGroup.add(bTop, bBot);

            for (let i = 0; i < sidePicketCount; i++) {
                const frac = (i + 1) / (sidePicketCount + 1);
                const bz = railBackZ + L.postW * 0.5 + frac * sideSpan;
                const p = makeMesh(`grille_picket_${tag}_${i + 1}`, picketGeo, matIron);
                p.position.set(sgn * railX, L.deckTopY + 0.07 + picketH * 0.5, bz);
                const f = makeMesh(`grille_finial_${tag}_${i + 1}`, finialGeo, matBrass);
                f.position.set(sgn * railX, L.deckTopY + L.railH - 0.015, bz);
                animGroup.add(p, f);
            }
        }
        picketGeo.dispose();
        finialGeo.dispose();
    } else {
        // 'crenellated_parapet'
        const baseWallH = L.railH * 0.64;
        const frontWall = markNamedPart(makeMesh('parapet_wall_front', makeRoundedBox(frontSpan + 0.02, baseWallH, 0.14, 0.012, 1, 2.5), matStone));
        frontWall.position.set(0, L.deckTopY + baseWallH * 0.5 - 0.01, railFrontZ);
        animGroup.add(frontWall);

        const merlonH = L.railH * 0.36;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, merlonH, 0.155, 0.012, 1, 2.5));
        const merlonCapGeo = makeRoundedBox(0.35, 0.048, 0.175, 0.010, 1, 2.6);
        for (const [mi, mx] of [[1, -0.48], [2, 0.0], [3, 0.48]]) {
            const m = makeMesh(`parapet_merlon_f_${mi}`, merlonGeo, matStone);
            m.position.set(mx, L.deckTopY + baseWallH + merlonH * 0.5 - 0.02, railFrontZ);
            const mc = makeMesh(`parapet_merlon_cap_f_${mi}`, merlonCapGeo, matTrim);
            mc.position.set(mx, L.deckTopY + baseWallH + merlonH, railFrontZ);
            animGroup.add(m, mc);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sWall = makeMesh(`parapet_wall_${tag}`, makeRoundedBox(0.14, baseWallH, sideSpan + 0.02, 0.012, 1, 2.5), matStone);
            sWall.position.set(sgn * railX, L.deckTopY + baseWallH * 0.5 - 0.01, sideMidZ);
            const sMerlon = makeMesh(`parapet_merlon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.155, merlonH, Math.min(0.32, sideSpan * 0.62), 0.012, 1, 2.5)), matStone);
            sMerlon.position.set(sgn * railX, L.deckTopY + baseWallH + merlonH * 0.5 - 0.02, sideMidZ);
            animGroup.add(sWall, sMerlon);
        }
    }

    // 5. Optional Wrought-Iron Wall Lanterns (hasLanterns)
    if (hasLanterns) {
        const lanternY = L.deckTopY + L.doorH * 0.80;
        const lanternZ = L.wallD * 0.5 + 0.11;
        const bracketPlateGeo = makeRoundedBox(0.068, 0.18, 0.026, 0.008, 1, 2.5);
        const bracketArmGeo = makeRoundedBox(0.032, 0.032, 0.14, 0.006, 1, 2.5);
        const cageGeo = makeRoundedBox(0.115, 0.155, 0.115, 0.010, 1, 2.5);
        const roofGeo = makeLatheProfile([[0, 0], [0.088, 0], [0.042, 0.065], [0, 0.095]], 6);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.76;

            const plate = makeMesh(`lantern_plate_${tag}`, bracketPlateGeo, matIron);
            plate.position.set(lx, lanternY + 0.04, L.wallD * 0.5 + 0.008);
            const arm = makeMesh(`lantern_arm_${tag}`, bracketArmGeo, matIron);
            arm.position.set(lx, lanternY + 0.09, L.wallD * 0.5 + 0.065);
            const glassBox = markNamedPart(makeMesh(`lantern_glass_${tag}`, cageGeo, matGlass, false));
            glassBox.position.set(lx, lanternY - 0.02, lanternZ);
            const roof = makeMesh(`lantern_cap_${tag}`, roofGeo, matIron);
            roof.position.set(lx, lanternY + 0.056, lanternZ);
            const core = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
            core.position.set(lx, lanternY - 0.02, lanternZ);
            animGroup.add(plate, arm, glassBox, roof, core);
        }
        bracketPlateGeo.dispose();
        bracketArmGeo.dispose();
        cageGeo.dispose();
        roofGeo.dispose();
        coreGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.deckTopY, L.wallD * 0.5 + L.balcD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(wallColliderNodes, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(balconyColliderNodes, { name: 'col_balcony_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}