// Asset: ring_display_cushion | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Royal-curated velvet ring display cushion on a stepped lacquered walnut & 18K brass boutique tray.
// Supports plumpness scaling, removable hero solitaire ring, silk corner tassels, and night showcase glow.

export const meta = {
    id: 'ring_display_cushion',
    name: 'Ring Display Cushion',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display'],
    sceneTags: ['jewelry', 'ring', 'cushion', 'velvet', 'luxury', 'ecommerce', 'showcase', 'royal_curator_gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'midnight_sapphire', 'ivory_champagne'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cushionPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasHeroRing: { type: 'boolean', group: 'structure', default: true },
        hasCornerTassels: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Velvet Hero',
            values: { colorway: 'crimson_velvet', accentColor: '', cushionPlumpness: 1.0, hasHeroRing: true, hasCornerTassels: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ivory Display',
            values: { colorway: 'ivory_champagne', accentColor: '', cushionPlumpness: 0.80, hasHeroRing: true, hasCornerTassels: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sapphire Cushion',
            values: { colorway: 'midnight_sapphire', accentColor: '', cushionPlumpness: 1.25, hasHeroRing: true, hasCornerTassels: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Boutique Showcase',
            values: { colorway: 'midnight_sapphire', accentColor: '#00E5FF', cushionPlumpness: 1.05, hasHeroRing: true, hasCornerTassels: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Empty Velvet Cushion',
            values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', cushionPlumpness: 0.95, hasHeroRing: false, hasCornerTassels: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['necklace_bust_stand', 'velvet_watch_box', 'earring_tree_display', 'luxury_jewelry_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'midnight_sapphire', 'ivory_champagne'], 'crimson_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cushionPlumpness = clamp(options.cushionPlumpness, 0.80, 1.25, 1.0);
    const hasHeroRing = options.hasHeroRing !== undefined ? Boolean(options.hasHeroRing) : true;
    const hasCornerTassels = options.hasCornerTassels !== undefined ? Boolean(options.hasCornerTassels) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, cushionPlumpness, hasHeroRing, hasCornerTassels, nightMode, scale: S });

    const PALETTES = {
        crimson_velvet: {
            velvet: '#8E1E32',
            slotDark: '#480C17',
            wood: '#3E271A',
            brass: '#D8A94B',
            ribbon: '#E8C67A',
            gem: '#E8F7FF',
            glow: '#FF9E2C'
        },
        midnight_sapphire: {
            velvet: '#1F3A68',
            slotDark: '#0E1C36',
            wood: '#252932',
            brass: '#C9D2DC',
            ribbon: '#8FB4E8',
            gem: '#C6F2FF',
            glow: '#00E5FF'
        },
        ivory_champagne: {
            velvet: '#EDE3D2',
            slotDark: '#9A8B76',
            wood: '#6E4726',
            brass: '#D4A24C',
            ribbon: '#C98E6B',
            gem: '#FFF4DE',
            glow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        footH: 0.048 * S,
        rFoot: 0.055 * S,
        plinthW: 1.02 * S,
        plinthH: 0.13 * S,
        plinthD: 0.90 * S,
        trayLipH: 0.034 * S,
        cushionW: 0.72 * S,
        cushionH: 0.25 * cushionPlumpness * S,
        cushionD: 0.64 * S,
        cushionTiltRad: 0.18,
        rRing: 0.165 * S,
        rRingTube: 0.024 * S,
        rGem: 0.072 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matVelvet = makeMat('mat_cushion_velvet', 'primary_surface', {
        color: pal.velvet,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matSlotDark = makeMat('mat_slot_suede', 'secondary_trim', {
        color: pal.slotDark,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.54,
        metalness: 0.06,
        microKind: 'wood',
        hdrClearcoat: 0.45
    });
    const matBrass = makeMat('mat_gold_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matRibbon = makeMat('mat_silk_ribbon', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'cloth'
    });
    const matGem = makeMat('mat_solitaire_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.08,
        metalness: 0.24,
        hdrClearcoat: 0.85,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLed = makeMat('mat_boutique_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cushion_velvet) matByName.mat_cushion_velvet.color.set(p.velvet);
        if (matByName.mat_slot_suede) matByName.mat_slot_suede.color.set(p.slotDark);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.brass);
        if (matByName.mat_silk_ribbon) matByName.mat_silk_ribbon.color.set(p.ribbon);
        if (matByName.mat_solitaire_gem) {
            matByName.mat_solitaire_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_solitaire_gem, g, 0.28);
            setNightEmissive(matByName.mat_solitaire_gem, g, 1.35);
        }
        if (matByName.mat_boutique_led) {
            matByName.mat_boutique_led.color.set(g);
            setDayEmissive(matByName.mat_boutique_led, g, 0.18);
            setNightEmissive(matByName.mat_boutique_led, g, 1.55);
        }
    });

    // ---- 1. Turned Brass Bun Feet & Stepped Lacquered Plinth ----
    const plinthBaseY = L.footH + L.plinthH * 0.5;
    const plinthTopY = L.footH + L.plinthH;

    const footProfile = [
        [0, 0],
        [L.rFoot * 0.62, 0],
        [L.rFoot * 0.96, L.footH * 0.36],
        [L.rFoot * 0.88, L.footH * 0.72],
        [L.rFoot * 0.64, L.footH * 0.92],
        [L.rFoot * 0.72, L.footH + 0.016 * S],
        [0, L.footH + 0.016 * S]
    ];
    const footGeo = makeLatheProfile(footProfile, lodSeg(14, 10));
    const capGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.37));
            animGroup.add(foot);

            const cornerCap = makeMesh(`plinth_corner_cap_${tag}`, capGeo, matBrass);
            cornerCap.position.set(sx * (L.plinthW * 0.445), plinthTopY + 0.006 * S, sz * (L.plinthD * 0.435));
            animGroup.add(cornerCap);
        }
    }
    footGeo.dispose();
    capGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'display_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, L.smooth),
        matWood
    ));
    plinthBase.position.set(0, plinthBaseY, 0);
    animGroup.add(plinthBase);

    const ledStrip = makeMesh(
        'plinth_accent_led_strip',
        makeRoundedBox(L.plinthW * 0.92, 0.014 * S, L.plinthD * 0.92, 0.005 * S, 2, L.smooth),
        matLed,
        false
    );
    ledStrip.position.set(0, L.footH + 0.018 * S, 0);
    animGroup.add(ledStrip);

    const rimTrim = markNamedPart(makeMesh(
        'plinth_gallery_rim',
        makeRoundedBox(L.plinthW * 0.94, L.trayLipH, L.plinthD * 0.93, 0.018 * S, 2, L.smooth),
        matBrass
    ));
    rimTrim.position.set(0, plinthTopY + L.trayLipH * 0.36, 0);
    animGroup.add(rimTrim);

    const trayRecess = makeMesh(
        'plinth_tray_well',
        makeRecessedPanel(L.plinthW * 0.84, 0.044 * S, L.plinthD * 0.82, 0.036 * S, 0.024 * S, 0.007 * S, { upAxis: '+y' }),
        matSlotDark
    );
    trayRecess.position.set(0, plinthTopY + L.trayLipH * 0.56, 0);
    animGroup.add(trayRecess);

    // ---- 2. Front Spec Plaque & Back-3/4 Hallmark Details ----
    const plaqueBezel = markNamedPart(makeMesh(
        'boutique_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, L.smooth),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_boutique_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER · 18K', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('SOLITAIRE COLLECTION', w * 0.5, h * 0.74, w - 80);
    }, {
        width: 512,
        height: 160,
        transparent: false,
        roughness: 0.24,
        metalness: 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });
    mountSurfaceDecal('boutique_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.056 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const rearHallmark = makeMesh(
        'plinth_rear_hallmark',
        makeRoundedBox(0.28 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, L.smooth),
        matBrass
    );
    mountOnBounds(rearHallmark, plinthBase, '-z', 0.009 * S, [0, 0, 0], animGroup);

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rearVent = makeMesh(
            `plinth_rear_recess_${tag}`,
            makeRecessedPanel(0.18 * S, 0.052 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S),
            matSlotDark
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(sx * 0.30 * S, plinthBaseY, -L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(rearVent);

        const rearRivet = makeMesh(`plinth_rear_rivet_${tag}`, rivetGeo, matBrass);
        rearRivet.position.set(sx * 0.115 * S, plinthBaseY, -L.plinthD * 0.5 - 0.011 * S);
        animGroup.add(rearRivet);
    }
    rivetGeo.dispose();

    // ---- 3. Sculpted Cradle & Tilted Velvet Ring Cushion ----
    const cradleY = plinthTopY + L.trayLipH * 0.62;
    const cushionCradle = makeMesh(
        'cushion_support_cradle',
        makeRoundedBox(L.cushionW * 0.72, 0.082 * S, L.cushionD * 0.66, 0.022 * S, 2, L.smooth),
        matBrass
    );
    cushionCradle.position.set(0, cradleY + 0.026 * S, -0.02 * S);
    animGroup.add(cushionCradle);

    const cushionTiltGroup = makeGroup('cushion_tilt_assembly');
    cushionTiltGroup.position.set(0, cradleY + L.cushionH * 0.52 + 0.028 * S, 0);
    cushionTiltGroup.rotation.set(L.cushionTiltRad, 0, 0);
    animGroup.add(cushionTiltGroup);

    const cushionCore = markNamedPart(makeMesh(
        'velvet_cushion_body',
        makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, L.cushionH * 0.42, 3, 2.22),
        matVelvet
    ));
    cushionTiltGroup.add(cushionCore);

    // Sculpted upper twin velvet bolster lobes flanking the central ring slot
    const lobeH = L.cushionH * 0.42;
    const lobeW = L.cushionW * 0.84;
    const lobeD = L.cushionD * 0.36;
    const lobeGeo = makeRoundedBox(lobeW, lobeH, lobeD, lobeH * 0.44, 3, 2.20);
    const lobeFront = markNamedPart(makeMesh('cushion_bolster_front', lobeGeo, matVelvet));
    lobeFront.position.set(0, L.cushionH * 0.34, L.cushionD * 0.21);
    const lobeRear = markNamedPart(makeMesh('cushion_bolster_rear', lobeGeo, matVelvet));
    lobeRear.position.set(0, L.cushionH * 0.34, -L.cushionD * 0.21);
    cushionTiltGroup.add(lobeFront, lobeRear);
    lobeGeo.dispose();

    const slotLiner = makeMesh(
        'cushion_ring_slot_liner',
        makeRoundedBox(L.cushionW * 0.52, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.35),
        matSlotDark
    );
    slotLiner.position.set(0, L.cushionH * 0.43, 0);
    cushionTiltGroup.add(slotLiner);

    // Perimeter braided gold piping cord around pillow equator
    const pX = L.cushionW * 0.495;
    const pZ = L.cushionD * 0.495;
    const pipingPts = [
        [-pX * 0.86, 0, pZ],
        [0, 0.008 * S, pZ * 1.02],
        [pX * 0.86, 0, pZ],
        [pX, -0.005 * S, pZ * 0.84],
        [pX * 1.02, 0.008 * S, 0],
        [pX, -0.005 * S, -pZ * 0.84],
        [pX * 0.86, 0, -pZ],
        [0, 0.008 * S, -pZ * 1.02],
        [-pX * 0.86, 0, -pZ],
        [-pX, -0.005 * S, -pZ * 0.84],
        [-pX * 1.02, 0.008 * S, 0],
        [-pX, -0.005 * S, pZ * 0.84]
    ];
    const pipingCord = markNamedPart(makeMesh(
        'cushion_gold_piping',
        makeTaperedTube(pipingPts, 0.015 * S, lodSeg(36, 24), lodSeg(8, 6), { closed: true, profile: 'round' }),
        matRibbon
    ));
    cushionTiltGroup.add(pipingCord);

    // Satin presentation ribbon band & bow on front edge
    const rY = L.cushionH * 0.52;
    const rZ = L.cushionD * 0.505;
    const ribbonPts = [
        [0, -L.cushionH * 0.46, rZ * 0.92],
        [0, 0, rZ * 1.02],
        [0, rY * 0.96, L.cushionD * 0.34],
        [0, rY * 0.92, L.cushionD * 0.14],
        [0, rY * 0.86, 0],
        [0, rY * 0.92, -L.cushionD * 0.14],
        [0, rY * 0.96, -L.cushionD * 0.34],
        [0, 0, -rZ * 1.02],
        [0, -L.cushionH * 0.46, -rZ * 0.92]
    ];
    const ribbonBand = makeMesh(
        'cushion_satin_ribbon',
        makeTaperedTube(ribbonPts, 0.024 * S, lodSeg(26, 18), 8, { profile: 'strap', aspect: 0.28, widthHint: [1, 0, 0] }),
        matRibbon
    );
    ribbonBand.position.set(L.cushionW * 0.28, 0, 0);
    cushionTiltGroup.add(ribbonBand);

    const bowAnchorX = L.cushionW * 0.28;
    const bowAnchorY = 0.02 * S;
    const bowAnchorZ = L.cushionD * 0.51;
    const bowKnot = makeMesh('ribbon_bow_knot', makeRoundedBox(0.044 * S, 0.036 * S, 0.032 * S, 0.012 * S, 2, 2.3), matRibbon);
    bowKnot.position.set(bowAnchorX, bowAnchorY, bowAnchorZ);
    cushionTiltGroup.add(bowKnot);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const loopPts = [
            [0, 0, 0],
            [sx * 0.055 * S, 0.036 * S, 0.018 * S],
            [sx * 0.088 * S, 0.008 * S, 0.010 * S],
            [sx * 0.052 * S, -0.024 * S, 0.004 * S],
            [0, 0, 0]
        ];
        const bowLoop = makeMesh(
            `ribbon_bow_loop_${tag}`,
            makeTaperedTube(loopPts, 0.015 * S, 12, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] }),
            matRibbon
        );
        bowLoop.position.set(bowAnchorX, bowAnchorY, bowAnchorZ);
        cushionTiltGroup.add(bowLoop);

        const tailPts = [
            [0, -0.006 * S, 0.004 * S],
            [sx * 0.032 * S, -0.052 * S, 0.014 * S],
            [sx * 0.052 * S, -0.098 * S, 0.008 * S]
        ];
        const bowTail = makeMesh(
            `ribbon_bow_tail_${tag}`,
            makeTaperedTube(tailPts, [0.016 * S, 0.014 * S, 0.018 * S], 8, 6, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1] }),
            matRibbon
        );
        bowTail.position.set(bowAnchorX, bowAnchorY, bowAnchorZ);
        cushionTiltGroup.add(bowTail);
    }

    // ---- 4. Optional 4 Corner Silk Tassels ----
    if (hasCornerTassels) {
        const collarProfile = [
            [0, 0],
            [0.018 * S, 0],
            [0.026 * S, 0.014 * S],
            [0.020 * S, 0.030 * S],
            [0, 0.030 * S]
        ];
        const skirtProfile = [
            [0, 0],
            [0.044 * S, 0],
            [0.036 * S, 0.048 * S],
            [0.020 * S, 0.096 * S],
            [0, 0.096 * S]
        ];
        const collarGeo = makeLatheProfile(collarProfile, lodSeg(12, 8));
        const skirtGeo = makeLatheProfile(skirtProfile, lodSeg(14, 10));
        const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.cushionW * 0.485);
                const cz = sz * (L.cushionD * 0.485);
                const tasselGrp = makeGroup(`corner_tassel_${tag}`);
                tasselGrp.position.set(cx, -0.008 * S, cz);
                tasselGrp.rotation.set(sz * 0.34, 0, -sx * 0.34);

                const bead = makeMesh(`tassel_bead_${tag}`, beadGeo, matBrass);
                bead.position.set(0, 0, 0);
                const collar = makeMesh(`tassel_collar_${tag}`, collarGeo, matBrass);
                collar.position.set(0, -0.036 * S, 0);
                const skirt = makeMesh(`tassel_skirt_${tag}`, skirtGeo, matRibbon);
                skirt.position.set(0, -0.126 * S, 0);

                tasselGrp.add(bead, collar, skirt);
                cushionTiltGroup.add(tasselGrp);
            }
        }
        collarGeo.dispose();
        skirtGeo.dispose();
        beadGeo.dispose();
    }

    // ---- 5. Optional Hero Solitaire Ring & Faceted Gemstone Core ----
    const slotCenterY = L.cushionH * 0.46;
    if (hasHeroRing) {
        const ringCenterY = slotCenterY + L.rRing * 0.62;
        const ringBandGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, lodSeg(12, 8), lodSeg(32, 22));
        const ringBand = markNamedPart(makeMesh('hero_ring_band', ringBandGeo, matBrass));
        ringBand.position.set(0, ringCenterY, 0);
        cushionTiltGroup.add(ringBand);
        ringBandGeo.dispose();

        // Cathedral shoulder arches + pavé side accent stones
        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const shoulderPts = [
                [sx * L.rRing * 0.72, ringCenterY + L.rRing * 0.66, 0],
                [sx * L.rRing * 0.44, ringCenterY + L.rRing * 0.98, 0],
                [sx * L.rGem * 0.72, ringCenterY + L.rRing + 0.044 * S, 0]
            ];
            const shoulder = makeMesh(
                `hero_ring_shoulder_${tag}`,
                makeTaperedTube(shoulderPts, [0.020 * S, 0.016 * S, 0.012 * S], 10, 6),
                matBrass
            );
            cushionTiltGroup.add(shoulder);

            const sideGem = makeMesh(`hero_ring_side_stone_${tag}`, sideGemGeo, matGem, false);
            sideGem.position.set(sx * L.rRing * 0.46, ringCenterY + L.rRing * 1.01, 0);
            cushionTiltGroup.add(sideGem);
        }
        sideGemGeo.dispose();

        // Crown gallery bezel ring + 6 claw prongs
        const crownBaseY = ringCenterY + L.rRing + 0.014 * S;
        const galleryGeo = new THREE.TorusGeometry(L.rGem * 0.76, 0.012 * S, 8, 18);
        const gallery = makeMesh('hero_ring_gallery', galleryGeo, matBrass);
        gallery.rotation.x = Math.PI * 0.5;
        gallery.position.set(0, crownBaseY + 0.032 * S, 0);
        cushionTiltGroup.add(gallery);
        galleryGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const prongPts = [
                [ca * L.rGem * 0.42, crownBaseY - 0.010 * S, sa * L.rGem * 0.42],
                [ca * L.rGem * 0.94, crownBaseY + 0.056 * S, sa * L.rGem * 0.94],
                [ca * L.rGem * 0.80, crownBaseY + 0.094 * S, sa * L.rGem * 0.80]
            ];
            const prong = makeMesh(
                `hero_ring_prong_${i + 1}`,
                makeTaperedTube(prongPts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6),
                matBrass
            );
            cushionTiltGroup.add(prong);
        }

        // Brilliant-cut faceted solitaire diamond mounted on core_pivot
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cushionTiltGroup, [0, crownBaseY + 0.068 * S, 0], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
        }));
        const gemProfile = [
            [0, -0.056 * S],
            [L.rGem * 0.98, 0.004 * S],
            [L.rGem * 0.98, 0.014 * S],
            [L.rGem * 0.64, 0.044 * S],
            [0, 0.044 * S]
        ];
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(gemProfile, 8)));
        const gemMesh = markNamedPart(makeMesh('hero_solitaire_diamond', gemGeo, matGem, false));
        corePivot.add(gemMesh);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const topLabelY = cradleY + L.cushionH + (hasHeroRing ? L.rRing * 2.15 + 0.22 * S : 0.24 * S);
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('ring_slot', cushionTiltGroup, [0, slotCenterY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_ring_display_cushion', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}