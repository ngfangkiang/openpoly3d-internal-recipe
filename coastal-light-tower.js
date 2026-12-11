// Asset: coastal_light_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental 29m coastal lighthouse landmark with stepped seawall plinth, daymark tower, rotating Fresnel optic, and keeper's foghorn annex.

export const meta = {
    id: 'coastal_light_tower',
    name: 'Coastal Light Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'maritime_navigation'],
    sceneTags: ['lighthouse', 'coastal', 'tower', 'landmark', 'harbor', 'port', 'beacon', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_stripe', options: ['crimson_stripe', 'navy_harbor', 'granite_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasAnnexAndFoghorn: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Daymark Lighthouse',
            values: { colorway: 'crimson_stripe', accentColor: '', spireRatio: 1.0, hasAnnexAndFoghorn: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Granite Harbor Beacon',
            values: { colorway: 'granite_brass', accentColor: '', spireRatio: 0.9, hasAnnexAndFoghorn: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Cape Light Tower',
            values: { colorway: 'crimson_stripe', accentColor: '', spireRatio: 1.15, hasAnnexAndFoghorn: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Storm Sentinel',
            values: { colorway: 'navy_harbor', accentColor: '#FF9E2C', spireRatio: 1.05, hasAnnexAndFoghorn: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Navy Watch Station',
            values: { colorway: 'navy_harbor', accentColor: '#00E5FF', spireRatio: 1.0, hasAnnexAndFoghorn: true, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_gantry_crane', 'coastal_wooden_pier', 'harbor_tugboat', 'maritime_buoy_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_stripe', 'navy_harbor', 'granite_brass'], 'crimson_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasAnnexAndFoghorn = options.hasAnnexAndFoghorn !== undefined ? Boolean(options.hasAnnexAndFoghorn) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasAnnexAndFoghorn, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crimson_stripe: {
            tower: '#F2EDE4', stripe: '#C93B4B', stone: '#76808C', darkStone: '#4D5560',
            iron: '#363D47', brass: '#D4A24C', copper: '#4A8577', wood: '#7E5432', glow: '#FF9E2C'
        },
        navy_harbor: {
            tower: '#EDF1F5', stripe: '#28518A', stone: '#6D7784', darkStone: '#3E4652',
            iron: '#2D343E', brass: '#CFA355', copper: '#3B6E75', wood: '#6E4726', glow: '#FFBE42'
        },
        granite_brass: {
            tower: '#CFC9BE', stripe: '#525964', stone: '#7A828E', darkStone: '#4A5059',
            iron: '#3A414A', brass: '#D9A74A', copper: '#5C7B6E', wood: '#8A5D36', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_stripe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        apronW: 11.4 * S,
        apronH: 0.56 * S,
        plinthW: 9.8 * S,
        plinthH: 2.5 * S,
        rTier2: 4.15 * S,
        tier2H: 2.2 * S,
        rShaftBot: 3.15 * S,
        rShaftTop: 1.95 * S,
        shaftH: 17.0 * S * spireRatio,
        rGallery: 2.75 * S,
        galleryH: 0.58 * S,
        rRail: 2.58 * S,
        railH: 1.12 * S,
        rLantern: 1.82 * S,
        lanternH: 3.05 * S,
        rDome: 1.92 * S,
        domeH: 1.75 * S,
        finialH: 1.25 * S,
        annexW: 3.1 * S,
        annexH: 3.0 * S,
        annexD: 3.6 * S,
        hasAnnexAndFoghorn: hasAnnexAndFoghorn ? 1 : 0,
        hasFloodlights: hasFloodlights ? 1 : 0
    });

    const shaftBaseY = L.plinthH + L.tier2H - 0.06 * S;
    const galleryY = shaftBaseY + L.shaftH;
    const lanternBaseY = galleryY + L.galleryH;
    const domeBaseY = lanternBaseY + L.lanternH;
    const finialBaseY = domeBaseY + L.domeH;
    const shaftRadiusAt = (t) => L.rShaftBot * (1 - t) + L.rShaftTop * t;

    const matTower = makeMat('mat_clt_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_clt_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
    });
    const matStone = makeMat('mat_clt_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_clt_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_clt_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_clt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_clt_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_clt_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matGlass = makeMat('mat_clt_glass', 'glass_clear', {
        color: '#A8DFF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_clt_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_clt_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_stripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clt_tower) matByName.mat_clt_tower.color.set(p.tower);
        if (matByName.mat_clt_stripe) matByName.mat_clt_stripe.color.set(p.stripe);
        if (matByName.mat_clt_stone) matByName.mat_clt_stone.color.set(p.stone);
        if (matByName.mat_clt_dark_stone) matByName.mat_clt_dark_stone.color.set(p.darkStone);
        if (matByName.mat_clt_iron) matByName.mat_clt_iron.color.set(p.iron);
        if (matByName.mat_clt_brass) matByName.mat_clt_brass.color.set(p.brass);
        if (matByName.mat_clt_copper) matByName.mat_clt_copper.color.set(p.copper);
        if (matByName.mat_clt_wood) matByName.mat_clt_wood.color.set(p.wood);
        if (matByName.mat_clt_beacon) {
            matByName.mat_clt_beacon.color.set(g);
            setDayEmissive(matByName.mat_clt_beacon, g, 0.42);
            setNightEmissive(matByName.mat_clt_beacon, g, 1.85);
        }
        if (matByName.mat_clt_window_glow) {
            matByName.mat_clt_window_glow.color.set(g);
            setDayEmissive(matByName.mat_clt_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_clt_window_glow, g, 1.25);
        }
    });

    // 1. Stepped Seawall Apron, Plinth & Masonry Terrace
    const apron = markNamedPart(makeMesh('coastal_base_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.14 * S, 2, 2.45), matDarkStone));
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('coastal_plinth_seawall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.22 * S, 2, 2.5, 0.94)), matStone));
    plinth.position.set(0, L.plinthH * 0.5 + 0.04 * S, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('coastal_plinth_coping',
        makeRoundedBox(L.plinthW * 0.955, 0.26 * S, L.plinthW * 0.955, 0.06 * S, 1, 2.45), matDarkStone);
    plinthCap.position.set(0, L.plinthH + 0.06 * S, 0);
    animGroup.add(plinthCap);

    const tier2Seg = lodSeg(16, 12);
    const tier2Geo = makeLatheProfile([
        [0, 0],
        [L.rTier2 + 0.12 * S, 0],
        [L.rTier2 + 0.08 * S, 0.24 * S],
        [L.rTier2, 0.34 * S],
        [L.rTier2 * 0.93, L.tier2H - 0.18 * S],
        [L.rTier2 * 0.96, L.tier2H],
        [0, L.tier2H]
    ], tier2Seg);
    const tier2 = markNamedPart(makeMesh('coastal_terrace_tier2', bakeConvexEdgeHighlight(tier2Geo), matStone));
    tier2.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(tier2);
    tier2Geo.dispose();

    const terraceCorniceGeo = makeLatheProfile([
        [0, 0],
        [L.rTier2 * 0.98, 0],
        [L.rTier2 * 1.03, 0.14 * S],
        [L.rTier2 * 1.01, 0.32 * S],
        [L.rShaftBot + 0.16 * S, 0.36 * S],
        [0, 0.36 * S]
    ], tier2Seg);
    const terraceCornice = makeMesh('coastal_terrace_cornice', terraceCorniceGeo, matDarkStone);
    terraceCornice.position.set(0, L.plinthH + L.tier2H - 0.22 * S, 0);
    animGroup.add(terraceCornice);
    terraceCorniceGeo.dispose();

    // Recessed Entry Vestibule, Door, Steps & 512px Maritime Plaque (+Z)
    const entryFrame = markNamedPart(makeMesh('coastal_entry_portal',
        makeRecessedPanel(2.35 * S, 2.45 * S, 0.72 * S, 0.30 * S, 0.44 * S, 0.06 * S), matDarkStone));
    entryFrame.position.set(0, L.plinthH + 1.24 * S, L.rTier2 - 0.18 * S);
    animGroup.add(entryFrame);

    const entryDoor = makeMesh('coastal_entry_door',
        makeRoundedBox(1.52 * S, 1.96 * S, 0.18 * S, 0.04 * S, 1, 2.4), matWood);
    entryDoor.position.set(0, L.plinthH + 1.06 * S, L.rTier2 - 0.10 * S);
    animGroup.add(entryDoor);

    const doorKnob = makeMesh('coastal_entry_handle',
        makeRoundedBox(0.12 * S, 0.32 * S, 0.10 * S, 0.03 * S, 1, 2.4), matBrass);
    doorKnob.position.set(0.48 * S, L.plinthH + 1.02 * S, L.rTier2 + 0.02 * S);
    animGroup.add(doorKnob);

    const plaqueBacking = makeMesh('coastal_plaque_backing',
        makeRoundedBox(2.55 * S, 0.84 * S, 0.26 * S, 0.05 * S, 1, 2.45), matDarkStone);
    plaqueBacking.position.set(0, L.plinthH + 2.78 * S, L.rTier2 - 0.26 * S);
    animGroup.add(plaqueBacking);

    const matPlaque = makeCanvasDecal('mat_clt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1F2630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        drawCivilizationMotif(ctx2d, 140, h, 'maritime_anchor', {
            bgColor: '#1F2630', primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
        ctx2d.fillStyle = '#F2EDE4';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORT BEACON 04', 152, h * 0.42, w - 180);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('COASTAL AUTHORITY', 152, h * 0.72, w - 180);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('coastal_plaque_sign', plaqueBacking, matPlaque, [2.32 * S, 0.68 * S], {
        face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Stepped Entry Stairs (+Z down the seawall plinth)
    for (let si = 0; si < 3; si++) {
        const sw = (2.6 + si * 0.36) * S;
        const sh = (L.plinthH - si * 0.72 * S) * 0.96;
        const sd = 0.72 * S;
        const step = makeMesh(`coastal_entry_step_${si + 1}`,
            makeRoundedBox(sw, sh, sd, 0.05 * S, 1, 2.45), si % 2 === 0 ? matStone : matDarkStone);
        step.position.set(0, sh * 0.5, L.plinthW * 0.5 + 0.14 * S + si * 0.58 * S);
        animGroup.add(step);
    }

    // 4 Tapered Masonry Buttresses & 4 Cast-Iron Mooring Bollards on Seawall Plinth
    const buttressGeo = makeRoundedBox(0.76 * S, L.tier2H + 1.8 * S, 0.92 * S, 0.10 * S, 1, 2.45, 0.62);
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.26 * S, 0.14 * S], [0.18 * S, 0.20 * S],
        [0.16 * S, 0.66 * S], [0.24 * S, 0.74 * S], [0.24 * S, 0.86 * S], [0, 0.90 * S]
    ], lodSeg(10, 8));
    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * 0.5 + 0.25) * Math.PI;
        const bx = Math.cos(ang) * (L.rShaftBot + 0.36 * S);
        const bz = Math.sin(ang) * (L.rShaftBot + 0.36 * S);
        const buttress = makeMesh(`coastal_buttress_${bi + 1}`, buttressGeo, matDarkStone);
        buttress.position.set(bx, L.plinthH + (L.tier2H + 1.8 * S) * 0.5 - 0.10 * S, bz);
        buttress.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(buttress);
    }
    const bollardCoords = [[-0.82, 0.84], [0.82, 0.84], [-0.82, -0.84], [0.82, -0.84]];
    for (const [idx, [fx, fz]] of bollardCoords.entries()) {
        const bollard = makeMesh(`coastal_plinth_bollard_${idx + 1}`, bollardGeo, matIron);
        placeOnPlinth(bollard, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.04 * S });
        animGroup.add(bollard);
    }
    buttressGeo.dispose();
    bollardGeo.dispose();

    // 2. Main Tapered Lighthouse Shaft & Stepped Daymark Bands
    const shaftSeg = lodSeg(20, 14);
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot + 0.14 * S, 0],
        [L.rShaftBot, 0.45 * S],
        [shaftRadiusAt(0.5), L.shaftH * 0.5],
        [L.rShaftTop, L.shaftH - 0.35 * S],
        [L.rShaftTop + 0.12 * S, L.shaftH],
        [0, L.shaftH]
    ], shaftSeg);
    const shaft = markNamedPart(makeMesh('coastal_tower_shaft', bakeConvexEdgeHighlight(shaftGeo), matTower));
    shaft.position.set(0, shaftBaseY, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    // 3 Raised Daymark Bands (stepped >= 35mm proud of shaft for zero Z-fighting)
    for (const [bIdx, [t0, t1]] of [[0.14, 0.28], [0.44, 0.58], [0.74, 0.86]].entries()) {
        const y0 = t0 * L.shaftH;
        const y1 = t1 * L.shaftH;
        const r0 = shaftRadiusAt(t0);
        const r1 = shaftRadiusAt(t1);
        const bandGeo = makeLatheProfile([
            [r0 - 0.04 * S, y0],
            [r0 + 0.042 * S, y0 + 0.04 * S],
            [r1 + 0.042 * S, y1 - 0.04 * S],
            [r1 - 0.04 * S, y1]
        ], shaftSeg);
        const band = markNamedPart(makeMesh(`coastal_daymark_band_${bIdx + 1}`, bandGeo, matStripe));
        band.position.set(0, shaftBaseY, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Helical Bronze Lightning Conduit wrapping the Tower Shaft
    const conduitGeo = wrapRibbonOnSurface(
        (_y, t) => shaftRadiusAt(t) + 0.065 * S,
        shaftBaseY + 0.8 * S,
        galleryY - 0.8 * S,
        { turns: 1.25, samples: 28, thickness: 0.11 * S, width: 0.22 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('coastal_conduit_helix', conduitGeo, matBrass)));
    conduitGeo.dispose();

    // 6 Brass Porthole Windows (3 tiers on +Z and -Z)
    const portholeRingGeo = makeLatheProfile([
        [0.26 * S, 0], [0.40 * S, 0], [0.40 * S, 0.16 * S], [0.26 * S, 0.16 * S], [0.26 * S, 0]
    ], lodSeg(12, 8));
    portholeRingGeo.rotateX(Math.PI * 0.5);
    const portholePaneGeo = new THREE.CylinderGeometry(0.28 * S, 0.28 * S, 0.06 * S, lodSeg(10, 8));
    portholePaneGeo.rotateX(Math.PI * 0.5);
    for (const [wi, t] of [0.22, 0.51, 0.80].entries()) {
        const wy = shaftBaseY + L.shaftH * t;
        const rAt = shaftRadiusAt(t);
        for (const sz of [1, -1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const ring = makeMesh(`coastal_porthole_ring_${wi + 1}_${tag}`, portholeRingGeo, matBrass);
            ring.position.set(0, wy, sz * (rAt - 0.02 * S));
            if (sz < 0) ring.rotation.y = Math.PI;
            animGroup.add(ring);

            const pane = makeMesh(`coastal_porthole_glass_${wi + 1}_${tag}`, portholePaneGeo, matWinGlow, false);
            pane.position.set(0, wy, sz * (rAt + 0.07 * S));
            animGroup.add(pane);
        }
    }
    portholeRingGeo.dispose();
    portholePaneGeo.dispose();

    // 3. Corbeled Stone Gallery Deck, Brackets & Iron Railings
    const galleryGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.18 * S, 0],
        [L.rGallery - 0.10 * S, L.galleryH * 0.42],
        [L.rGallery, L.galleryH * 0.55],
        [L.rGallery, L.galleryH],
        [0, L.galleryH]
    ], shaftSeg);
    const galleryDeck = markNamedPart(makeMesh('coastal_gallery_deck', bakeConvexEdgeHighlight(galleryGeo), matDarkStone));
    galleryDeck.position.set(0, galleryY - 0.04 * S, 0);
    animGroup.add(galleryDeck);
    galleryGeo.dispose();

    const corbelGeo = makeRoundedBox(0.32 * S, 0.88 * S, 0.68 * S, 0.05 * S, 1, 2.45, 1.35);
    const postGeo = new THREE.CylinderGeometry(0.055 * S, 0.060 * S, L.railH + 0.08 * S, 6);
    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);

        const corbel = makeMesh(`coastal_gallery_corbel_${ci + 1}`, corbelGeo, matStone);
        corbel.position.set(cx * (L.rShaftTop + 0.24 * S), galleryY - 0.34 * S, cz * (L.rShaftTop + 0.24 * S));
        corbel.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(corbel);

        const post = makeMesh(`coastal_gallery_post_${ci + 1}`, postGeo, matIron);
        post.position.set(cx * L.rRail, lanternBaseY + L.railH * 0.5 - 0.06 * S, cz * L.rRail);
        animGroup.add(post);
    }
    corbelGeo.dispose();
    postGeo.dispose();

    const railRingGeo = new THREE.TorusGeometry(L.rRail, 0.048 * S, 6, lodSeg(24, 16));
    railRingGeo.rotateX(Math.PI * 0.5);
    const railTop = makeMesh('coastal_gallery_rail_top', railRingGeo, matIron);
    railTop.position.set(0, lanternBaseY + L.railH - 0.05 * S, 0);
    const railMid = makeMesh('coastal_gallery_rail_mid', railRingGeo, matIron);
    railMid.position.set(0, lanternBaseY + L.railH * 0.52, 0);
    animGroup.add(railTop, railMid);
    railRingGeo.dispose();

    // 4. Watchroom Lantern Drum, Glazing & Rotating Fresnel Beacon Core
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [L.rLantern + 0.10 * S, 0], [L.rLantern + 0.06 * S, 0.88 * S], [0, 0.88 * S]
    ], shaftSeg);
    const lanternPlinth = markNamedPart(makeMesh('coastal_lantern_plinth', lanternBaseGeo, matIron));
    lanternPlinth.position.set(0, lanternBaseY - 0.06 * S, 0);
    animGroup.add(lanternPlinth);
    lanternBaseGeo.dispose();

    const glassH = L.lanternH - 0.82 * S;
    const glassGeo = new THREE.CylinderGeometry(L.rLantern, L.rLantern, glassH, shaftSeg, 1, false);
    const lanternGlass = markNamedPart(makeMesh('coastal_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(0, lanternBaseY + 0.82 * S + glassH * 0.5, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const mullionGeo = makeRoundedBox(0.11 * S, glassH + 0.16 * S, 0.13 * S, 0.02 * S, 1, 2.4);
    for (let mi = 0; mi < 6; mi++) {
        const ang = (mi / 6) * Math.PI * 2;
        const mul = makeMesh(`coastal_lantern_mullion_${mi + 1}`, mullionGeo, matBrass);
        mul.position.set(Math.cos(ang) * (L.rLantern + 0.02 * S), lanternBaseY + 0.82 * S + glassH * 0.5, Math.sin(ang) * (L.rLantern + 0.02 * S));
        mul.rotation.y = -ang;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    // Zeroed Rotating Fresnel Optic Core
    const beaconPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, lanternBaseY + 0.88 * S + glassH * 0.48, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });
    const fresnelCore = markNamedPart(makeMesh('coastal_fresnel_core',
        new THREE.SphereGeometry(0.68 * S, lodSeg(14, 10), lodSeg(10, 8)), matBeacon, false));
    beaconPivot.add(fresnelCore);

    const fresnelRingGeo = new THREE.TorusGeometry(0.92 * S, 0.085 * S, 6, lodSeg(16, 12));
    fresnelRingGeo.rotateX(Math.PI * 0.5);
    const fresnelRingTop = makeMesh('coastal_fresnel_ring_top', fresnelRingGeo, matBrass);
    fresnelRingTop.position.set(0, 0.42 * S, 0);
    const fresnelRingBot = makeMesh('coastal_fresnel_ring_bot', fresnelRingGeo, matBrass);
    fresnelRingBot.position.set(0, -0.42 * S, 0);
    beaconPivot.add(fresnelRingTop, fresnelRingBot);
    fresnelRingGeo.dispose();

    const opticLensGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.16 * S], [0.22 * S, 0.24 * S], [0, 0.26 * S]
    ], lodSeg(12, 8));
    opticLensGeo.rotateX(Math.PI * 0.5);
    for (const sz of [1, -1]) {
        const lens = makeMesh(`coastal_fresnel_bullseye_${sz > 0 ? 'f' : 'b'}`, opticLensGeo, matBeacon, false);
        lens.position.set(0, 0, sz * 0.72 * S);
        if (sz < 0) lens.rotation.y = Math.PI;
        beaconPivot.add(lens);
    }
    opticLensGeo.dispose();

    // 5. Patinated Copper Cupola Dome, Ventilator Ball & Aviation Finial
    const cupolaCollarGeo = makeLatheProfile([
        [0, 0], [L.rDome + 0.16 * S, 0], [L.rDome + 0.22 * S, 0.16 * S], [L.rDome + 0.04 * S, 0.30 * S], [0, 0.30 * S]
    ], shaftSeg);
    const cupolaCollar = makeMesh('coastal_cupola_collar', cupolaCollarGeo, matBrass);
    cupolaCollar.position.set(0, domeBaseY - 0.10 * S, 0);
    animGroup.add(cupolaCollar);
    cupolaCollarGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDome, 0],
        [L.rDome * 0.94, L.domeH * 0.36],
        [L.rDome * 0.70, L.domeH * 0.72],
        [L.rDome * 0.34, L.domeH * 0.94],
        [0, L.domeH]
    ], shaftSeg);
    const cupolaDome = markNamedPart(makeMesh('coastal_cupola_dome', bakeConvexEdgeHighlight(domeGeo), matCopper));
    cupolaDome.position.set(0, domeBaseY + 0.10 * S, 0);
    animGroup.add(cupolaDome);
    domeGeo.dispose();

    const ventBall = makeMesh('coastal_vent_ball', new THREE.SphereGeometry(0.42 * S, lodSeg(12, 8), lodSeg(8, 6)), matBrass);
    ventBall.position.set(0, finialBaseY + 0.26 * S, 0);
    const lightningRod = makeMesh('coastal_lightning_rod', new THREE.CylinderGeometry(0.045 * S, 0.08 * S, L.finialH, 6), matBrass);
    lightningRod.position.set(0, finialBaseY + 0.45 * S + L.finialH * 0.5, 0);
    const aviationBeacon = makeMesh('coastal_aviation_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matBeacon, false);
    aviationBeacon.position.set(0, finialBaseY + 0.45 * S + L.finialH + 0.14 * S, 0);
    animGroup.add(ventBall, lightningRod, aviationBeacon);

    // 6. Optional Structure #1: Asymmetric Keeper's Watch Annex & Foghorn Shed (-X)
    let annexBox = null;
    if (hasAnnexAndFoghorn) {
        const ax = -(L.rTier2 + L.annexW * 0.30);
        const ay = L.plinthH;
        const az = -0.35 * S;

        annexBox = markNamedPart(makeMesh('coastal_keeper_annex',
            bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.12 * S, 2, 2.45)), matTower));
        annexBox.position.set(ax, ay + L.annexH * 0.5 - 0.04 * S, az);
        animGroup.add(annexBox);

        const annexPlinth = makeMesh('coastal_annex_foundation',
            makeRoundedBox(L.annexW + 0.24 * S, 0.55 * S, L.annexD + 0.24 * S, 0.08 * S, 1, 2.45), matDarkStone);
        annexPlinth.position.set(ax, ay + 0.24 * S, az);
        animGroup.add(annexPlinth);

        const annexRoof = markNamedPart(makeMesh('coastal_annex_roof',
            makeRoundedBox(L.annexW + 0.42 * S, 0.72 * S, L.annexD + 0.42 * S, 0.10 * S, 1, 2.45, 0.68), matCopper));
        annexRoof.position.set(ax, ay + L.annexH + 0.26 * S, az);
        animGroup.add(annexRoof);

        const annexWinFrame = makeMesh('coastal_annex_window_frame',
            makeRecessedPanel(1.12 * S, 1.05 * S, 0.24 * S, 0.14 * S, 0.12 * S, 0.03 * S), matIron);
        annexWinFrame.position.set(ax - 0.12 * S, ay + L.annexH * 0.54, az + L.annexD * 0.5 + 0.04 * S);
        const annexWinPane = makeMesh('coastal_annex_window_pane',
            makeRoundedBox(0.80 * S, 0.74 * S, 0.08 * S, 0.02 * S, 1, 2.4), matWinGlow, false);
        annexWinPane.position.set(ax - 0.12 * S, ay + L.annexH * 0.54, az + L.annexD * 0.5 + 0.08 * S);
        animGroup.add(annexWinFrame, annexWinPane);

        const chimney = makeMesh('coastal_annex_chimney',
            makeRoundedBox(0.68 * S, 1.95 * S, 0.68 * S, 0.06 * S, 1, 2.45), matStone);
        chimney.position.set(ax - L.annexW * 0.26, ay + L.annexH + 1.15 * S, az - L.annexD * 0.24);
        const chimneyCap = makeMesh('coastal_annex_chimney_cap',
            makeRoundedBox(0.84 * S, 0.22 * S, 0.84 * S, 0.05 * S, 1, 2.45), matDarkStone);
        chimneyCap.position.set(ax - L.annexW * 0.26, ay + L.annexH + 2.16 * S, az - L.annexD * 0.24);
        animGroup.add(chimney, chimneyCap);

        const foghornBase = makeMesh('coastal_foghorn_mount',
            makeRoundedBox(0.56 * S, 0.68 * S, 0.56 * S, 0.06 * S, 1, 2.45), matIron);
        foghornBase.position.set(ax - L.annexW * 0.20, ay + L.annexH + 0.84 * S, az + L.annexD * 0.22);
        const hornGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.55 * S], [0.46 * S, 1.15 * S], [0.54 * S, 1.32 * S], [0, 1.32 * S]
        ], lodSeg(12, 8));
        hornGeo.rotateX(Math.PI * 0.5);
        const foghorn = markNamedPart(makeMesh('coastal_foghorn_trumpet', hornGeo, matBrass));
        foghorn.position.set(ax - L.annexW * 0.20, ay + L.annexH + 1.12 * S, az + L.annexD * 0.22);
        animGroup.add(foghornBase, foghorn);
        hornGeo.dispose();
    }

    // 7. Optional Structure #2: Seawall Floodlights & Asymmetric Gallery Signal Mast (+X)
    if (hasFloodlights) {
        const lampBodyGeo = makeRoundedBox(0.52 * S, 0.78 * S, 0.52 * S, 0.08 * S, 1, 2.45);
        const lampLensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        const floodCoords = [[-0.64, 0.86], [0.64, 0.86], [0.86, -0.64], [-0.86, -0.64]];
        for (const [idx, [fx, fz]] of floodCoords.entries()) {
            const post = makeMesh(`coastal_floodlight_${idx + 1}`, lampBodyGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`coastal_flood_lens_${idx + 1}`, lampLensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();

        // Asymmetric Gallery Maritime Signal Mast & Yardarm (+X)
        const mastX = L.rRail - 0.06 * S;
        const mast = makeMesh('coastal_signal_mast',
            new THREE.CylinderGeometry(0.065 * S, 0.095 * S, 3.8 * S, 8), matIron);
        mast.position.set(mastX, lanternBaseY + 1.85 * S, 0);
        const yardarm = makeMesh('coastal_signal_yardarm',
            new THREE.CylinderGeometry(0.045 * S, 0.045 * S, 1.65 * S, 6), matBrass);
        yardarm.rotation.x = Math.PI * 0.5;
        yardarm.position.set(mastX, lanternBaseY + 3.05 * S, 0);
        const radarDome = makeMesh('coastal_radar_dome',
            new THREE.SphereGeometry(0.28 * S, 10, 8), matTower);
        radarDome.position.set(mastX, lanternBaseY + 3.82 * S, 0);
        const mastBrace = makeStrutBetween('coastal_mast_brace',
            [L.rLantern - 0.04 * S, lanternBaseY + 1.45 * S, 0],
            [mastX, lanternBaseY + 2.35 * S, 0],
            0.055 * S, matIron, { embed: 0.04 * S, radialSeg: 6, parent: animGroup }
        );
        animGroup.add(mast, yardarm, radarDome, mastBrace);
    }

    // 8. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rTier2 + 0.65 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + 0.45 * S + L.finialH + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([apron, plinth, tier2], { name: 'col_seawall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaft, galleryDeck, lanternGlass, cupolaDome], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (annexBox) {
        addAutoCollider(annexBox, { name: 'col_keeper_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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