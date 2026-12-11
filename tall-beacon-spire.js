// Asset: tall_beacon_spire | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D world landmark beacon spire with recessed entry vestibule, helical trim, lantern gallery, and rotating beacon core.

export const meta = {
    id: 'tall_beacon_spire',
    name: 'Tall Beacon Spire',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'navigation_tower'],
    sceneTags: ['landmark', 'spire', 'beacon', 'tower', 'monument', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alabaster_brass', options: ['alabaster_brass', 'slate_cyan', 'obsidian_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.02 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alabaster Beacon Spire', values: { colorway: 'alabaster_brass', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Civic Harbor Spire', values: { colorway: 'slate_cyan', accentColor: '', spireRatio: 0.88, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Citadel Beacon', values: { colorway: 'alabaster_brass', accentColor: '', spireRatio: 1.14, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Slate Tower', values: { colorway: 'slate_cyan', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['harbor_signal_arch', 'civic_clock_pavilion', 'coastal_breakwater_pier', 'skyline_transit_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alabaster_brass', 'slate_cyan', 'obsidian_amber'], 'alabaster_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.14, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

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
        alabaster_brass: { stone: '#EAE4D8', dark: '#4B535F', trim: '#D4A24C', steel: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C' },
        slate_cyan: { stone: '#5F6B7A', dark: '#2E3540', trim: '#B8C4D0', steel: '#7E8C9E', glass: '#A2E3FF', glow: '#00E5FF' },
        obsidian_amber: { stone: '#363E4D', dark: '#20242C', trim: '#C8923E', steel: '#6C7585', glass: '#88C8E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.alabaster_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepH = 0.55 * S;
    const plinthH = 1.50 * S;
    const tier2H = 2.30 * S;
    const shaftBaseY = stepH + plinthH + tier2H - 0.08 * S;
    const shaftH = 17.2 * S * spireRatio;
    const galleryBaseY = shaftBaseY + shaftH - 0.12 * S;
    const lanternH = 3.15 * S;
    const crownBaseY = galleryBaseY + 0.72 * S + lanternH;
    const crownH = 3.45 * S * spireRatio;
    const needleH = 1.65 * S;

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        stepW: 11.0 * S,
        stepH,
        plinthW: 9.6 * S,
        plinthH,
        plinthTopY: stepH + plinthH - 0.04 * S,
        tier2W: 7.4 * S,
        tier2H,
        shaftW: 4.35 * S,
        shaftH,
        shaftBaseY,
        shaftTaper: 0.52,
        galleryBaseY,
        rGallery: 2.35 * S,
        lanternH,
        lanternCenterY: galleryBaseY + 0.72 * S + lanternH * 0.5,
        rLantern: 1.48 * S,
        crownBaseY,
        crownH,
        needleH,
        spireTipY: crownBaseY + crownH + needleH
    });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDark = makeMat('mat_spire_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_spire_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matSteel = makeMat('mat_spire_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_spire_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alabaster_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_dark) matByName.mat_spire_dark.color.set(p.dark);
        if (matByName.mat_spire_trim) matByName.mat_spire_trim.color.set(p.trim);
        if (matByName.mat_spire_steel) matByName.mat_spire_steel.color.set(p.steel);
        if (matByName.mat_spire_glass) matByName.mat_spire_glass.color.set(p.glass);
        if (matByName.mat_spire_beacon) {
            matByName.mat_spire_beacon.color.set(g);
            setDayEmissive(matByName.mat_spire_beacon, g, 0.38);
            setNightEmissive(matByName.mat_spire_beacon, g, 1.75);
        }
    });

    // ---- 1. Foundation & Stepped Monumental Plinth ----
    const foundationStep = markNamedPart(makeMesh(
        'spire_foundation_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 2, 2.5),
        matStone
    ));
    foundationStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(foundationStep);

    const plinth = markNamedPart(makeMesh(
        'spire_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96),
        matDark
    ));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const plinthTrimBand = makeMesh(
        'spire_plinth_trim_band',
        makeRoundedBox(L.plinthW - 0.28 * S, 0.22 * S, L.plinthW - 0.28 * S, 0.06 * S, 1, 2.5),
        matTrim
    );
    plinthTrimBand.position.set(0, L.plinthTopY - 0.04 * S, 0);
    animGroup.add(plinthTrimBand);

    const tier2 = markNamedPart(makeMesh(
        'spire_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, 2, 2.5, 0.90)),
        matStone
    ));
    tier2.position.set(0, L.plinthTopY + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(tier2);

    const tier2Cornice = markNamedPart(makeMesh(
        'spire_tier2_cornice',
        makeRoundedBox(L.tier2W * 0.90 + 0.48 * S, 0.36 * S, L.tier2W * 0.90 + 0.48 * S, 0.08 * S, 2, 2.5),
        matTrim
    ));
    tier2Cornice.position.set(0, L.plinthTopY + L.tier2H - 0.14 * S, 0);
    animGroup.add(tier2Cornice);

    // Front recessed entry vestibule (+Z) & rear mechanical service bay (-Z)
    const entryPortal = markNamedPart(makeMesh(
        'spire_entry_vestibule',
        makeRecessedPanel(2.65 * S, 1.95 * S, 0.78 * S, 0.30 * S, 0.46 * S, 0.06 * S, { upAxis: '+z' }),
        matDark
    ));
    entryPortal.position.set(0, L.plinthTopY + 0.98 * S, L.tier2W * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const entryCanopy = makeMesh(
        'spire_entry_canopy',
        makeRoundedBox(3.15 * S, 0.24 * S, 1.05 * S, 0.06 * S, 1, 2.5),
        matTrim
    );
    entryCanopy.position.set(0, L.plinthTopY + 2.02 * S, L.tier2W * 0.5 + 0.20 * S);
    animGroup.add(entryCanopy);

    const rearServiceBay = markNamedPart(makeMesh(
        'spire_rear_service_bay',
        makeRecessedPanel(2.35 * S, 1.65 * S, 0.62 * S, 0.26 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matSteel
    ));
    rearServiceBay.position.set(0, L.plinthTopY + 0.88 * S, -(L.tier2W * 0.5 + 0.05 * S));
    animGroup.add(rearServiceBay);

    const matPlaque = makeCanvasDecal('mat_spire_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(54, 46, w - 108, 14);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BEACON SPIRE I', w * 0.5, h * 0.56, w - 96);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(110, h - 42, w - 220, 8);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('spire_plaque_sign', tier2, matPlaque, [2.75 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Corner buttresses, bollards & flying buttress struts
    const buttressGeo = makeRoundedBox(0.86 * S, L.tier2H + 0.35 * S, 0.86 * S, 0.10 * S, 2, 2.4, 0.84);
    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, 2.5);
    const bollardCapGeo = makeRoundedBox(0.56 * S, 0.16 * S, 0.56 * S, 0.04 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const but = makeMesh(`spire_corner_buttress_${tag}`, buttressGeo, matDark);
            but.position.set(sx * (L.tier2W * 0.45), L.plinthTopY + L.tier2H * 0.5 + 0.04 * S, sz * (L.tier2W * 0.45));
            animGroup.add(but);

            const bol = makeMesh(`spire_plinth_bollard_${tag}`, bollardGeo, matSteel);
            bol.position.set(sx * (L.plinthW * 0.44), L.plinthTopY + 0.44 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);

            const bCap = makeMesh(`spire_bollard_cap_${tag}`, bollardCapGeo, matTrim);
            bCap.position.set(bol.position.x, L.plinthTopY + 0.94 * S, bol.position.z);
            animGroup.add(bCap);

            makeStrutBetween(
                `spire_flying_buttress_${tag}`,
                [sx * (L.tier2W * 0.42), L.plinthTopY + L.tier2H + 0.05 * S, sz * (L.tier2W * 0.42)],
                [sx * (L.shaftW * 0.42), L.shaftBaseY + L.shaftH * 0.24, sz * (L.shaftW * 0.42)],
                [0.24 * S, 0.18 * S],
                matSteel,
                { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    buttressGeo.dispose();
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // Rear power conduit pipes rising from service bay into lower shaft (-Z)
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `spire_rear_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.72 * S, L.plinthTopY + 1.45 * S, -(L.tier2W * 0.48)],
            [sx * 0.58 * S, L.shaftBaseY + 2.4 * S, -(L.shaftW * 0.46)],
            0.14 * S,
            matTrim,
            { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 2. Main Tapered Beacon Shaft, Ribs, Tiers & Helical Trim ----
    const shaft = markNamedPart(makeMesh(
        'spire_main_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.18 * S, 2, 2.55, L.shaftTaper)),
        matStone
    ));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const evalShaftHalfW = (t) => (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * t);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => evalShaftHalfW(t) * 1.10 + 0.08 * S,
        L.shaftBaseY + 1.4 * S,
        L.shaftBaseY + L.shaftH - 1.3 * S,
        { turns: 1.5, samples: 30, thickness: 0.14 * S, width: 0.34 * S, embed: 0.03 * S }
    );
    animGroup.add(markNamedPart(makeMesh('spire_helical_trim', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    // 4 cardinal vertical spine ribs
    const ribGeo = makeRoundedBox(0.36 * S, L.shaftH * 0.88, 0.28 * S, 0.06 * S, 1, 2.5, 0.56);
    for (const [tag, rx, rz, ry] of [
        ['f', 0, L.shaftW * 0.39, 0],
        ['b', 0, -L.shaftW * 0.39, Math.PI],
        ['l', L.shaftW * 0.39, 0, Math.PI * 0.5],
        ['r', -L.shaftW * 0.39, 0, -Math.PI * 0.5]
    ]) {
        const rib = makeMesh(`spire_shaft_rib_${tag}`, ribGeo, matDark);
        rib.position.set(rx, L.shaftBaseY + L.shaftH * 0.46, rz);
        rib.rotation.y = ry;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Dynamic structural tier collars & cardinal beacon slits driven by tierSegments
    const slitGeo = makeRoundedBox(0.34 * S, 1.15 * S, 0.16 * S, 0.04 * S, 1, 2.5);
    for (let i = 1; i <= L.tierSegments; i++) {
        const t = i / (L.tierSegments + 1);
        const yTier = L.shaftBaseY + L.shaftH * t;
        const wRing = evalShaftHalfW(t) * 2 + 0.38 * S;
        const ringGeo = makeRoundedBox(wRing, 0.32 * S, wRing, 0.07 * S, 1, 2.5);
        const ring = makeMesh(`spire_tier_ring_${i}`, ringGeo, matTrim);
        ring.position.set(0, yTier, 0);
        animGroup.add(ring);
        ringGeo.dispose();

        const tSlit = t - 0.5 / (L.tierSegments + 1);
        const ySlit = L.shaftBaseY + L.shaftH * tSlit;
        const dSlit = evalShaftHalfW(tSlit) + 0.03 * S;
        for (const [sTag, sx, sz, ry] of [
            ['f', 0, dSlit, 0],
            ['b', 0, -dSlit, Math.PI],
            ['l', dSlit, 0, Math.PI * 0.5],
            ['r', -dSlit, 0, -Math.PI * 0.5]
        ]) {
            const slit = makeMesh(`spire_beacon_slit_${i}_${sTag}`, slitGeo, matGlow, false);
            slit.position.set(sx, ySlit, sz);
            slit.rotation.y = ry;
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // Hero Asymmetric Accent: Cantilevered telemetry relay mast & dish on +X upper shaft
    const tRelay = 0.68;
    const yRelay = L.shaftBaseY + L.shaftH * tRelay;
    const xRelayBase = evalShaftHalfW(tRelay);
    makeStrutBetween(
        'spire_side_relay_boom',
        [xRelayBase - 0.12 * S, yRelay, 0],
        [xRelayBase + 1.45 * S, yRelay + 0.25 * S, 0],
        [0.14 * S, 0.10 * S],
        matSteel,
        { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'spire_side_relay_brace',
        [xRelayBase - 0.10 * S, yRelay - 0.85 * S, 0],
        [xRelayBase + 1.15 * S, yRelay + 0.15 * S, 0],
        0.09 * S,
        matSteel,
        { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'spire_side_relay_mast',
        [xRelayBase + 1.42 * S, yRelay - 0.18 * S, 0],
        [xRelayBase + 1.42 * S, yRelay + 2.15 * S, 0],
        [0.11 * S, 0.06 * S],
        matTrim,
        { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
    );
    const dishGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0.02 * S], [0.52 * S, 0.16 * S], [0.56 * S, 0.20 * S],
        [0.46 * S, 0.22 * S], [0.12 * S, 0.08 * S], [0, 0.06 * S]
    ], 14);
    const relayDish = markNamedPart(makeMesh('spire_side_relay_dish', dishGeo, matSteel));
    relayDish.position.set(xRelayBase + 1.48 * S, yRelay + 1.35 * S, 0.14 * S);
    relayDish.rotation.set(Math.PI * 0.42, 0, -Math.PI * 0.18);
    animGroup.add(relayDish);
    dishGeo.dispose();

    const relayTip = makeMesh('spire_side_relay_beacon', new THREE.SphereGeometry(0.14 * S, 8, 6), matGlow, false);
    relayTip.position.set(xRelayBase + 1.42 * S, yRelay + 2.22 * S, 0);
    animGroup.add(relayTip);

    // ---- 3. Lantern Gallery Deck, Glass Housing & Rotating Beacon Core ----
    const galleryGeo = makeLatheProfile([
        [0, 0],
        [L.rGallery * 0.62, 0],
        [L.rGallery * 0.78, 0.24 * S],
        [L.rGallery, 0.56 * S],
        [L.rGallery, 0.74 * S],
        [L.rGallery * 0.94, 0.80 * S],
        [0, 0.80 * S]
    ], 16);
    const galleryDeck = markNamedPart(makeMesh('spire_lantern_gallery', bakeConvexEdgeHighlight(galleryGeo), matDark));
    galleryDeck.position.set(0, L.galleryBaseY, 0);
    animGroup.add(galleryDeck);
    galleryGeo.dispose();

    const galleryRimGeo = makeLatheProfile([
        [0, 0], [L.rGallery + 0.10 * S, 0], [L.rGallery + 0.10 * S, 0.18 * S], [0, 0.18 * S]
    ], 16);
    const galleryRim = makeMesh('spire_gallery_rim', galleryRimGeo, matTrim);
    galleryRim.position.set(0, L.galleryBaseY + 0.62 * S, 0);
    animGroup.add(galleryRim);
    galleryRimGeo.dispose();

    // Glass lantern housing
    const lanternGlassGeo = makeLatheProfile([
        [0, 0], [L.rLantern, 0], [L.rLantern * 0.94, L.lanternH], [0, L.lanternH]
    ], 16);
    const lanternGlass = markNamedPart(makeMesh('spire_lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlass.position.set(0, L.galleryBaseY + 0.72 * S, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    // 4 vertical brass lantern cage mullions
    for (let mi = 0; mi < 4; mi++) {
        const ang = (mi + 0.5) * Math.PI * 0.5;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        makeStrutBetween(
            `spire_lantern_mullion_${mi + 1}`,
            [cA * (L.rLantern + 0.18 * S), L.galleryBaseY + 0.72 * S, sA * (L.rLantern + 0.18 * S)],
            [cA * (L.rLantern + 0.08 * S), L.crownBaseY + 0.08 * S, sA * (L.rLantern + 0.08 * S)],
            0.13 * S,
            matTrim,
            { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Zeroed rotating beacon_core pivot with Fresnel prism & gimbal rings
    const beaconCorePivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.lanternCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y' }
    });
    const rPrism = 0.78 * S;
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rPrism, 0)));
    prismGeo.scale(1.0, 1.45, 1.0);
    const beaconPrism = markNamedPart(makeMesh('spire_beacon_prism', prismGeo, matGlow, false));
    beaconCorePivot.add(beaconPrism);
    prismGeo.dispose();

    const gimbalGeo = new THREE.TorusGeometry(rPrism * 1.24, 0.09 * S, 8, 20);
    const gimbalH = makeMesh('spire_beacon_gimbal_h', gimbalGeo, matTrim);
    gimbalH.rotation.x = Math.PI * 0.5;
    const gimbalV = makeMesh('spire_beacon_gimbal_v', gimbalGeo, matTrim);
    beaconCorePivot.add(gimbalH, gimbalV);
    gimbalGeo.dispose();

    // ---- 4. Spire Crown Roof, Corner Fins & Aviation Beacon ----
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern + 0.52 * S, 0],
        [L.rLantern + 0.42 * S, 0.34 * S],
        [L.rLantern * 0.78, 0.92 * S],
        [L.rLantern * 0.42, L.crownH * 0.68],
        [0.24 * S, L.crownH],
        [0, L.crownH]
    ], 8);
    const crownRoof = markNamedPart(makeMesh('spire_crown_roof', bakeConvexEdgeHighlight(makeFaceted(crownGeo)), matTrim));
    crownRoof.position.set(0, L.crownBaseY, 0);
    crownRoof.rotation.y = Math.PI * 0.125;
    animGroup.add(crownRoof);
    crownGeo.dispose();

    const finGeo = makeRoundedBox(0.26 * S, 1.65 * S, 0.48 * S, 0.05 * S, 1, 2.5, 0.45);
    for (const [fTag, fx, fz, ry] of [
        ['f', 0, L.rLantern * 0.85, 0],
        ['b', 0, -L.rLantern * 0.85, Math.PI],
        ['l', L.rLantern * 0.85, 0, Math.PI * 0.5],
        ['r', -L.rLantern * 0.85, 0, -Math.PI * 0.5]
    ]) {
        const fin = makeMesh(`spire_crown_fin_${fTag}`, finGeo, matDark);
        fin.position.set(fx, L.crownBaseY + 0.95 * S, fz);
        fin.rotation.y = ry;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const needleGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.14 * S, L.needleH * 0.45], [0.06 * S, L.needleH], [0, L.needleH]
    ], 10);
    const needle = markNamedPart(makeMesh('spire_lightning_needle', needleGeo, matSteel));
    needle.position.set(0, L.crownBaseY + L.crownH - 0.08 * S, 0);
    animGroup.add(needle);
    needleGeo.dispose();

    const aviationBeacon = markNamedPart(makeMesh(
        'spire_aviation_beacon',
        new THREE.SphereGeometry(0.30 * S, 12, 8),
        matGlow,
        false
    ));
    aviationBeacon.position.set(0, L.spireTipY + 0.12 * S, 0);
    animGroup.add(aviationBeacon);

    // ---- 5. Optional Plinth Floodlight Array ----
    if (L.hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.56 * S, 0.88 * S, 0.56 * S, 0.08 * S, 1, 2.5);
        const hoodGeo = makeRoundedBox(0.64 * S, 0.34 * S, 0.64 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 10, 6);
        for (const [fTag, fx, fz] of [
            ['lf', 0.80, 0.80],
            ['rf', -0.80, 0.80],
            ['lb', 0.80, -0.80],
            ['rb', -0.80, -0.80]
        ]) {
            const post = makeMesh(`spire_floodlight_post_${fTag}`, stanchionGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.05 * S });
            animGroup.add(post);

            const hood = makeMesh(`spire_floodlight_hood_${fTag}`, hoodGeo, matTrim);
            hood.position.set(post.position.x, post.position.y + 0.46 * S, post.position.z);
            animGroup.add(hood);

            const lens = makeMesh(`spire_floodlight_lens_${fTag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.58 * S, post.position.z);
            animGroup.add(lens);
        }
        stanchionGeo.dispose();
        hoodGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.spireTipY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_emitter', beaconCorePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([foundationStep, plinth, tier2], { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, galleryDeck, crownRoof, needle], { name: 'col_spire_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}