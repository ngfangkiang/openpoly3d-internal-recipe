// Asset: harbor_lighthouse_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama (rotating beacon_core_pivot)
// Proportions: 24-31m Coastal Harbor Lighthouse with Seawall Plinth, Gallery, Fresnel Beacon & Keeper Annex

export const meta = {
    id: 'harbor_lighthouse_tower',
    name: 'Harbor Lighthouse Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'harbor_navigation'],
    sceneTags: ['lighthouse', 'harbor', 'port', 'tower', 'beacon', 'coastal', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'maritime_navy', 'weathered_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasKeeperAnnex: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Crimson Lighthouse',
            values: { colorway: 'classic_crimson', accentColor: '', spireRatio: 1.0, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Coastal Beacon',
            values: { colorway: 'weathered_granite', accentColor: '', spireRatio: 0.88, hasKeeperAnnex: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Port Lighthouse',
            values: { colorway: 'classic_crimson', accentColor: '', spireRatio: 1.15, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Harbor Watch',
            values: { colorway: 'maritime_navy', accentColor: '#FF9E2C', spireRatio: 1.05, hasKeeperAnnex: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Maritime Navy Spire',
            values: { colorway: 'maritime_navy', accentColor: '#00E5FF', spireRatio: 0.95, hasKeeperAnnex: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_cargo_crane', 'coastal_breakwater_pier', 'tugboat_harbor_vessel', 'port_control_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFlaredRoof, makeStrutBetween, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, mountPivotAtLocal,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset,
        inferHeroMechVehicleRoleProfile
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'maritime_navy', 'weathered_granite'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const hasKeeperAnnex = options.hasKeeperAnnex !== undefined ? Boolean(options.hasKeeperAnnex) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasKeeperAnnex, hasFloodlights, nightMode, scale: S });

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
        classic_crimson: {
            plaster: '#F2EFE9',
            stripe: '#C93B4B',
            stone: '#7A828E',
            stoneDark: '#525964',
            iron: '#313740',
            brass: '#D4A24C',
            wood: '#8A5B36',
            roof: '#3B4856',
            glow: '#FF9E2C'
        },
        maritime_navy: {
            plaster: '#EEF3F7',
            stripe: '#284B7A',
            stone: '#6F7A87',
            stoneDark: '#454D59',
            iron: '#282E38',
            brass: '#D9AE5B',
            wood: '#7C5230',
            roof: '#2E3B4A',
            glow: '#FFAE42'
        },
        weathered_granite: {
            plaster: '#DDD9CE',
            stripe: '#626C78',
            stone: '#737980',
            stoneDark: '#4D5259',
            iron: '#343A42',
            brass: '#C49A48',
            wood: '#6E4726',
            roof: '#444C54',
            glow: '#FFBE55'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthBaseH = 1.60 * S;
    const plinthDeckH = 1.80 * S;
    const deckTopY = plinthBaseH + plinthDeckH;
    const shaftH = 17.20 * S * spireRatio;
    const galleryY = deckTopY + shaftH;
    const galleryH = 0.72 * S;
    const parapetH = 0.96 * S;
    const lanternH = 2.40 * S;
    const lanternBaseY = galleryY + galleryH + parapetH;
    const corniceY = lanternBaseY + lanternH;
    const domeH = 1.65 * S;
    const finialH = 1.35 * S;
    const finialTopY = corniceY + 0.30 * S + domeH + finialH;

    const L = strictLayout({
        S,
        spireRatio,
        plinthBaseW: 11.40 * S,
        plinthBaseH,
        plinthDeckW: 9.20 * S,
        plinthDeckH,
        deckHalfW: 4.60 * S,
        deckTopY,
        rTowerBase: 3.15 * S,
        rTowerTop: 2.08 * S,
        shaftH,
        galleryY,
        galleryH,
        rGallery: 3.10 * S,
        parapetH,
        rLantern: 1.78 * S,
        lanternH,
        lanternBaseY,
        corniceY,
        rDome: 1.96 * S,
        domeH,
        finialH,
        finialTopY,
        annexW: 3.50 * S,
        annexH: 3.10 * S,
        annexD: 4.10 * S
    });

    const matPlaster = makeMat('mat_lh_plaster', 'primary_surface', {
        color: pal.plaster,
        roughness: 0.64,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_lh_stripe', 'secondary_trim', {
        color: pal.stripe,
        roughness: 0.58,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_lh_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_lh_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matRoof = makeMat('mat_lh_roof', 'secondary_trim', {
        color: pal.roof,
        roughness: 0.76,
        metalness: 0.06,
        microKind: 'roof_tiles'
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: '#AEE4F8',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_lh_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matWindowGlow = makeMat('mat_lh_window_glow', 'emissive_core', {
        color: '#FFE0A3',
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: '#FFE0A3',
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_lh_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        drawCivilizationMotif(ctx2d, 112, 112, 'maritime_compass', {
            bgColor: '#1E242D',
            primaryColor: pal.brass,
            accentColor: glowHex,
            transparentBg: true
        });
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR LIGHT', 128, h * 0.38, w - 160);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('STATION NO. 07', 128, h * 0.68, w - 160);
    }, {
        width: 512,
        height: 192,
        roughness: 0.42,
        metalness: 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lh_plaster) matByName.mat_lh_plaster.color.set(p.plaster);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_stone_dark) matByName.mat_lh_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_lh_iron) matByName.mat_lh_iron.color.set(p.iron);
        if (matByName.mat_lh_brass) matByName.mat_lh_brass.color.set(p.brass);
        if (matByName.mat_lh_wood) matByName.mat_lh_wood.color.set(p.wood);
        if (matByName.mat_lh_roof) matByName.mat_lh_roof.color.set(p.roof);
        if (matByName.mat_lh_beacon) {
            matByName.mat_lh_beacon.color.set(g);
            setDayEmissive(matByName.mat_lh_beacon, g, 0.40);
            setNightEmissive(matByName.mat_lh_beacon, g, 1.85);
        }
        if (matByName.mat_lh_window_glow) {
            setDayEmissive(matByName.mat_lh_window_glow, '#FFE0A3', 0.18);
            setNightEmissive(matByName.mat_lh_window_glow, g, 1.35);
        }
    });

    const segTower = lodSeg(18, 12);
    const segSmall = lodSeg(12, 8);

    // 1. Stepped Seawall Stone Plinth & Terrace Deck
    const plinthBase = markNamedPart(makeMesh(
        'lighthouse_seawall_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.18 * S, 2, 2.45, 0.95)),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const seawallCoping = makeMesh(
        'lighthouse_seawall_coping',
        makeRoundedBox(L.plinthBaseW - 0.36 * S, 0.28 * S, L.plinthBaseW - 0.36 * S, 0.06 * S, 1, 2.4),
        matStone
    );
    seawallCoping.position.set(0, L.plinthBaseH + 0.10 * S, 0);
    animGroup.add(seawallCoping);

    const plinthDeck = markNamedPart(makeMesh(
        'lighthouse_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthDeckW, L.plinthDeckH, L.plinthDeckW, 0.16 * S, 2, 2.45, 0.96)),
        matStone
    ));
    plinthDeck.position.set(0, L.plinthBaseH + L.plinthDeckH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthDeck);

    const deckCoping = makeMesh(
        'lighthouse_deck_coping',
        makeRoundedBox(L.plinthDeckW + 0.24 * S, 0.26 * S, L.plinthDeckW + 0.24 * S, 0.06 * S, 1, 2.4),
        matStoneDark
    );
    deckCoping.position.set(0, L.deckTopY - 0.14 * S, 0);
    animGroup.add(deckCoping);

    // 4 Corner Granite Buttresses on Plinth Deck
    const buttressGeo = makeRoundedBox(0.95 * S, L.plinthDeckH - 0.16 * S, 0.95 * S, 0.10 * S, 1, 2.4, 0.88);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const buttress = makeMesh(`lighthouse_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            buttress.position.set(sx * (L.deckHalfW - 0.28 * S), L.plinthBaseH + L.plinthDeckH * 0.5 - 0.04 * S, sz * (L.deckHalfW - 0.28 * S));
            animGroup.add(buttress);
        }
    }
    buttressGeo.dispose();

    // Front Stone Entry Steps (+Z, non-overlapping stepped slabs)
    for (let si = 0; si < 3; si++) {
        const sw = (3.40 - si * 0.34) * S;
        const sh = 0.56 * S;
        const sd = (1.65 - si * 0.42) * S;
        const stepGeo = makeRoundedBox(sw, sh, sd, 0.06 * S, 1, 2.4);
        const stepMesh = makeMesh(`lighthouse_entry_step_${si + 1}`, stepGeo, matStoneDark);
        stepMesh.position.set(0, L.plinthBaseH + sh * 0.5 + si * sh - 0.02 * S, L.deckHalfW + sd * 0.5 - 0.10 * S);
        animGroup.add(stepMesh);
        stepGeo.dispose();
    }

    // 512px Harbor Station Plaque on Front Seawall Fascia
    mountSurfaceDecal('lighthouse_station_plaque', plinthDeck, matPlaque, [2.70 * S, 0.96 * S], {
        face: '+z',
        offsetUV: [0, 0.18 * S],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // 2. Tapered 5-Band Striped Lighthouse Tower Shaft + String-Course Rings
    const bandCount = 5;
    const bandH = L.shaftH / bandCount;
    const evalTowerRadius = (yVal) => {
        const u = Math.max(0, Math.min(1, (yVal - L.deckTopY) / L.shaftH));
        return L.rTowerBase + (L.rTowerTop - L.rTowerBase) * u;
    };

    for (let bi = 0; bi < bandCount; bi++) {
        const y0 = L.deckTopY + bi * bandH - (bi === 0 ? 0.06 * S : 0.02 * S);
        const y1 = L.deckTopY + (bi + 1) * bandH + (bi === bandCount - 1 ? 0.06 * S : 0.02 * S);
        const r0 = evalTowerRadius(y0);
        const r1 = evalTowerRadius(y1);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, y0],
            [r0, y0],
            [r1, y1],
            [0, y1]
        ], segTower));
        const isStripe = bi % 2 === 1;
        const bandMesh = markNamedPart(makeMesh(
            `lighthouse_tower_band_${bi + 1}`,
            bandGeo,
            isStripe ? matStripe : matPlaster
        ));
        animGroup.add(bandMesh);
        bandGeo.dispose();

        if (bi > 0) {
            const ringY = L.deckTopY + bi * bandH;
            const rRing = evalTowerRadius(ringY) + 0.11 * S;
            const ringGeo = makeLatheProfile([
                [0, ringY - 0.14 * S],
                [rRing - 0.05 * S, ringY - 0.14 * S],
                [rRing, ringY - 0.04 * S],
                [rRing, ringY + 0.06 * S],
                [rRing - 0.06 * S, ringY + 0.14 * S],
                [0, ringY + 0.14 * S]
            ], segTower);
            animGroup.add(makeMesh(`lighthouse_string_course_${bi}`, ringGeo, matStone));
            ringGeo.dispose();
        }
    }

    // Tower Base Plinth Collar
    const baseCollarGeo = makeLatheProfile([
        [0, L.deckTopY - 0.04 * S],
        [L.rTowerBase + 0.36 * S, L.deckTopY - 0.04 * S],
        [L.rTowerBase + 0.32 * S, L.deckTopY + 0.62 * S],
        [L.rTowerBase + 0.08 * S, L.deckTopY + 0.92 * S],
        [0, L.deckTopY + 0.92 * S]
    ], segTower);
    animGroup.add(markNamedPart(makeMesh('lighthouse_tower_base_collar', baseCollarGeo, matStoneDark)));
    baseCollarGeo.dispose();

    // 3. Recessed Front Entry Vestibule (+Z, BLIND_SEALED_DOOR safe)
    const entryZ = L.rTowerBase + 0.12 * S;
    const entryPortico = markNamedPart(makeMesh(
        'lighthouse_entry_portico',
        makeRecessedPanel(2.35 * S, 2.75 * S, 0.95 * S, 0.34 * S, 0.48 * S, 0.06 * S),
        matStoneDark
    ));
    entryPortico.position.set(0, L.deckTopY + 1.36 * S, entryZ);
    animGroup.add(entryPortico);

    const entryPediment = makeMesh(
        'lighthouse_entry_pediment',
        makeRoundedBox(2.68 * S, 0.34 * S, 1.15 * S, 0.06 * S, 1, 2.4),
        matStone
    );
    entryPediment.position.set(0, L.deckTopY + 2.86 * S, entryZ + 0.04 * S);
    animGroup.add(entryPediment);

    const entryDoor = markNamedPart(makeMesh(
        'lighthouse_entry_door',
        makeRoundedBox(1.52 * S, 2.18 * S, 0.18 * S, 0.04 * S, 1, 2.4),
        matWood
    ));
    entryDoor.position.set(0, L.deckTopY + 1.14 * S, entryZ + 0.06 * S);
    animGroup.add(entryDoor);

    const doorPortholeRing = makeMesh('lighthouse_door_porthole_ring', new THREE.TorusGeometry(0.26 * S, 0.05 * S, 8, segSmall), matBrass);
    doorPortholeRing.position.set(0, L.deckTopY + 1.62 * S, entryZ + 0.17 * S);
    const doorPortholeGlass = makeMesh('lighthouse_door_porthole_glass', new THREE.CylinderGeometry(0.23 * S, 0.23 * S, 0.05 * S, segSmall), matWindowGlow, false);
    doorPortholeGlass.rotation.x = Math.PI * 0.5;
    doorPortholeGlass.position.set(0, L.deckTopY + 1.62 * S, entryZ + 0.16 * S);
    const entrySconce = makeMesh('lighthouse_entry_sconce', new THREE.SphereGeometry(0.20 * S, 10, 8), matBeacon, false);
    entrySconce.position.set(0, L.deckTopY + 2.58 * S, entryZ + 0.58 * S);
    animGroup.add(doorPortholeRing, doorPortholeGlass, entrySconce);

    // 4. Spiral Recessed Tower Windows (4-view architectural relief)
    const winSpecs = [
        { u: 0.24, ang: Math.PI * 0.50 },
        { u: 0.36, ang: Math.PI * 1.00 },
        { u: 0.48, ang: -Math.PI * 0.50 },
        { u: 0.60, ang: 0.0 },
        { u: 0.72, ang: Math.PI * 0.50 },
        { u: 0.84, ang: Math.PI * 1.00 }
    ];
    const winFrameGeo = makeRecessedPanel(1.02 * S, 1.48 * S, 0.48 * S, 0.16 * S, 0.22 * S, 0.04 * S);
    const winPaneGeo = makeRoundedBox(0.68 * S, 1.12 * S, 0.08 * S, 0.02 * S, 1, 2.3);
    for (let wi = 0; wi < winSpecs.length; wi++) {
        const ws = winSpecs[wi];
        const wy = L.deckTopY + L.shaftH * ws.u;
        const wr = evalTowerRadius(wy);
        const wx = Math.sin(ws.ang) * (wr - 0.06 * S);
        const wz = Math.cos(ws.ang) * (wr - 0.06 * S);
        const wFrame = makeMesh(`lighthouse_window_frame_${wi + 1}`, winFrameGeo, matStoneDark);
        wFrame.position.set(wx, wy, wz);
        wFrame.rotation.y = ws.ang;
        animGroup.add(wFrame);

        const px = Math.sin(ws.ang) * (wr + 0.04 * S);
        const pz = Math.cos(ws.ang) * (wr + 0.04 * S);
        const wPane = makeMesh(`lighthouse_window_pane_${wi + 1}`, winPaneGeo, matWindowGlow, false);
        wPane.position.set(px, wy, pz);
        wPane.rotation.y = ws.ang;
        animGroup.add(wPane);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();

    // 5. Corbeled Watch Gallery Deck, Brackets & Cast-Iron Railing
    const galleryGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.galleryY - 0.55 * S],
        [L.rTowerTop - 0.04 * S, L.galleryY - 0.55 * S],
        [L.rGallery - 0.14 * S, L.galleryY + 0.16 * S],
        [L.rGallery, L.galleryY + 0.24 * S],
        [L.rGallery, L.galleryY + L.galleryH],
        [L.rGallery - 0.16 * S, L.galleryY + L.galleryH + 0.06 * S],
        [0, L.galleryY + L.galleryH + 0.06 * S]
    ], segTower));
    animGroup.add(markNamedPart(makeMesh('lighthouse_gallery_deck', galleryGeo, matStoneDark)));
    galleryGeo.dispose();

    const corbelGeo = makeRoundedBox(0.36 * S, 0.88 * S, 0.86 * S, 0.05 * S, 1, 2.4, 0.72);
    const postGeo = new THREE.CylinderGeometry(0.065 * S, 0.075 * S, 1.18 * S, 8);
    const railCount = 8;
    const rRail = L.rGallery - 0.18 * S;
    for (let ci = 0; ci < railCount; ci++) {
        const ang = (ci / railCount) * Math.PI * 2;
        const corbel = makeMesh(`lighthouse_gallery_corbel_${ci + 1}`, corbelGeo, matStone);
        corbel.position.set(Math.sin(ang) * (L.rTowerTop + 0.34 * S), L.galleryY - 0.24 * S, Math.cos(ang) * (L.rTowerTop + 0.34 * S));
        corbel.rotation.y = ang;
        animGroup.add(corbel);

        const post = makeMesh(`lighthouse_gallery_post_${ci + 1}`, postGeo, matIron);
        post.position.set(Math.sin(ang) * rRail, L.galleryY + L.galleryH + 0.56 * S, Math.cos(ang) * rRail);
        animGroup.add(post);
    }
    corbelGeo.dispose();
    postGeo.dispose();

    const topRailGeo = new THREE.TorusGeometry(rRail, 0.075 * S, 8, segTower);
    const midRailGeo = new THREE.TorusGeometry(rRail, 0.055 * S, 8, segTower);
    const topRail = markNamedPart(makeMesh('lighthouse_gallery_rail_top', topRailGeo, matIron));
    topRail.rotation.x = Math.PI * 0.5;
    topRail.position.set(0, L.galleryY + L.galleryH + 1.12 * S, 0);
    const midRail = makeMesh('lighthouse_gallery_rail_mid', midRailGeo, matIron);
    midRail.rotation.x = Math.PI * 0.5;
    midRail.position.set(0, L.galleryY + L.galleryH + 0.58 * S, 0);
    animGroup.add(topRail, midRail);
    topRailGeo.dispose();
    midRailGeo.dispose();

    // 6. Lantern Room Parapet, Mullions, Glass Enclosure & Rotating Fresnel Beacon
    const parapetGeo = makeLatheProfile([
        [0, L.galleryY + L.galleryH - 0.04 * S],
        [L.rLantern + 0.14 * S, L.galleryY + L.galleryH - 0.04 * S],
        [L.rLantern + 0.14 * S, L.lanternBaseY + 0.06 * S],
        [L.rLantern + 0.24 * S, L.lanternBaseY + 0.14 * S],
        [0, L.lanternBaseY + 0.14 * S]
    ], segTower);
    animGroup.add(markNamedPart(makeMesh('lighthouse_lantern_parapet', parapetGeo, matIron)));
    parapetGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rLantern, L.rLantern, L.lanternH, segTower, 1, true);
    const lanternGlass = markNamedPart(makeMesh('lighthouse_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(0, L.lanternBaseY + L.lanternH * 0.5, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    for (let mi = 0; mi < 8; mi++) {
        const angA = (mi / 8) * Math.PI * 2;
        const angB = ((mi + 0.35) / 8) * Math.PI * 2;
        const rMul = L.rLantern + 0.06 * S;
        const pA = [Math.sin(angA) * rMul, L.lanternBaseY + 0.02 * S, Math.cos(angA) * rMul];
        const pB = [Math.sin(angB) * rMul, L.corniceY + 0.04 * S, Math.cos(angB) * rMul];
        makeStrutBetween(`lighthouse_lantern_mullion_${mi + 1}`, pA, pB, 0.065 * S, matIron, { embed: 0.04 * S, radialSeg: 8, parent: animGroup });
    }

    // Rotating Fresnel Beacon Core (Zeroed Rest Pose + idleMotion spin)
    const beaconY = L.lanternBaseY + L.lanternH * 0.50;
    const beaconCorePivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, beaconY, 0], {
        role: 'beacon_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });

    const lensPedestalGeo = makeLatheProfile([
        [0, -L.lanternH * 0.48],
        [0.64 * S, -L.lanternH * 0.48],
        [0.52 * S, -0.52 * S],
        [0.74 * S, -0.40 * S],
        [0, -0.40 * S]
    ], segSmall);
    beaconCorePivot.add(markNamedPart(makeMesh('beacon_fresnel_pedestal', lensPedestalGeo, matBrass)));
    lensPedestalGeo.dispose();

    const beaconCore = markNamedPart(makeMesh('beacon_fresnel_core', new THREE.SphereGeometry(0.56 * S, 12, 10), matBeacon, false));
    beaconCorePivot.add(beaconCore);

    const lensRingGeo = new THREE.TorusGeometry(0.54 * S, 0.08 * S, 8, segSmall);
    const lensDiscGeo = new THREE.CylinderGeometry(0.46 * S, 0.46 * S, 0.14 * S, segSmall);
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`beacon_bullseye_ring_${sz > 0 ? 'f' : 'b'}`, lensRingGeo, matBrass);
        ring.position.set(0, 0, sz * 0.56 * S);
        beaconCorePivot.add(ring);

        const disc = makeMesh(`beacon_bullseye_lens_${sz > 0 ? 'f' : 'b'}`, lensDiscGeo, matBeacon, false);
        disc.rotation.x = Math.PI * 0.5;
        disc.position.set(0, 0, sz * 0.56 * S);
        beaconCorePivot.add(disc);
    }
    lensRingGeo.dispose();
    lensDiscGeo.dispose();

    // 7. Lantern Cornice, Ribbed Cupola Dome, Ventilator Ball & Finial
    const cupolaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.corniceY - 0.04 * S],
        [L.rLantern + 0.34 * S, L.corniceY - 0.04 * S],
        [L.rLantern + 0.38 * S, L.corniceY + 0.24 * S],
        [L.rDome, L.corniceY + 0.34 * S],
        [L.rDome * 0.86, L.corniceY + 0.34 * S + L.domeH * 0.38],
        [L.rDome * 0.52, L.corniceY + 0.34 * S + L.domeH * 0.78],
        [0.36 * S, L.corniceY + 0.34 * S + L.domeH],
        [0, L.corniceY + 0.34 * S + L.domeH]
    ], segTower));
    animGroup.add(markNamedPart(makeMesh('lighthouse_cupola_dome', cupolaGeo, matStripe)));
    cupolaGeo.dispose();

    const ventBall = makeMesh('lighthouse_vent_ball', new THREE.SphereGeometry(0.36 * S, 10, 8), matBrass);
    ventBall.position.set(0, L.corniceY + 0.34 * S + L.domeH + 0.24 * S, 0);
    const finialSpire = makeMesh('lighthouse_lightning_spire', new THREE.CylinderGeometry(0.04 * S, 0.11 * S, L.finialH, 8), matBrass);
    finialSpire.position.set(0, L.corniceY + 0.34 * S + L.domeH + L.finialH * 0.5 + 0.20 * S, 0);
    const aviationBeacon = makeMesh('lighthouse_aviation_beacon', new THREE.SphereGeometry(0.18 * S, 10, 8), matBeacon, false);
    aviationBeacon.position.set(0, L.finialTopY + 0.08 * S, 0);
    animGroup.add(ventBall, finialSpire, aviationBeacon);

    // Asymmetric Weather Mast & Wind Vane on +X Gallery Rail
    const mastX = L.rGallery - 0.22 * S;
    const weatherMast = markNamedPart(makeMesh('lighthouse_weather_mast', new THREE.CylinderGeometry(0.055 * S, 0.075 * S, 2.85 * S, 8), matIron));
    weatherMast.position.set(mastX, L.galleryY + L.galleryH + 1.40 * S, 0.18 * S);
    const windVane = makeMesh('lighthouse_wind_vane', makeRoundedBox(0.95 * S, 0.14 * S, 0.08 * S, 0.03 * S, 1, 2.3), matBrass);
    windVane.position.set(mastX + 0.18 * S, L.galleryY + L.galleryH + 2.68 * S, 0.18 * S);
    animGroup.add(weatherMast, windVane);

    // 8. Optional Asymmetric Keeper's Stone Annex & Foghorn (-X Side)
    if (hasKeeperAnnex) {
        const annexX = -(L.rTowerBase + L.annexW * 0.34);
        const annexZ = -0.35 * S;
        const annexBody = markNamedPart(makeMesh(
            'lighthouse_keeper_annex',
            bakeConvexEdgeHighlight(makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.12 * S, 2, 2.45)),
            matPlaster
        ));
        annexBody.position.set(annexX, L.deckTopY + L.annexH * 0.5 - 0.04 * S, annexZ);
        animGroup.add(annexBody);

        const annexBaseTrim = makeMesh(
            'lighthouse_annex_plinth_trim',
            makeRoundedBox(L.annexW + 0.18 * S, 0.58 * S, L.annexD + 0.18 * S, 0.06 * S, 1, 2.4),
            matStoneDark
        );
        annexBaseTrim.position.set(annexX, L.deckTopY + 0.26 * S, annexZ);
        animGroup.add(annexBaseTrim);

        const roofGeo = makeFlaredRoof(L.annexW + 0.65 * S, 1.45 * S, L.annexD + 0.65 * S, 0.20 * S, 0.08, { ridgeAxis: 'z' });
        const annexRoof = markNamedPart(makeMesh('lighthouse_annex_roof', roofGeo, matRoof));
        annexRoof.position.set(annexX, L.deckTopY + L.annexH - 0.04 * S, annexZ);
        animGroup.add(annexRoof);
        roofGeo.dispose();

        const chimney = makeMesh('lighthouse_annex_chimney', makeRoundedBox(0.72 * S, 2.15 * S, 0.72 * S, 0.06 * S, 1, 2.4), matStoneDark);
        chimney.position.set(annexX - L.annexW * 0.28, L.deckTopY + L.annexH + 1.15 * S, annexZ - L.annexD * 0.26);
        const chimneyCap = makeMesh('lighthouse_annex_chimney_cap', makeRoundedBox(0.92 * S, 0.22 * S, 0.92 * S, 0.04 * S, 1, 2.4), matStone);
        chimneyCap.position.set(chimney.position.x, chimney.position.y + 1.10 * S, chimney.position.z);
        animGroup.add(chimney, chimneyCap);

        const annexWinFrame = makeMesh('lighthouse_annex_window_frame', makeRecessedPanel(1.18 * S, 1.32 * S, 0.36 * S, 0.16 * S, 0.18 * S, 0.04 * S), matStoneDark);
        annexWinFrame.position.set(annexX - 0.25 * S, L.deckTopY + 1.62 * S, annexZ + L.annexD * 0.5 + 0.04 * S);
        const annexWinPane = makeMesh('lighthouse_annex_window_pane', makeRoundedBox(0.84 * S, 0.96 * S, 0.08 * S, 0.02 * S, 1, 2.3), matWindowGlow, false);
        annexWinPane.position.set(annexX - 0.25 * S, L.deckTopY + 1.62 * S, annexZ + L.annexD * 0.5 + 0.08 * S);
        animGroup.add(annexWinFrame, annexWinPane);

        // Brass Coastal Foghorn on Annex Front Gable
        const hornGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.18 * S, 0.45 * S],
            [0.42 * S, 0.96 * S],
            [0.48 * S, 1.05 * S],
            [0, 1.05 * S]
        ], segSmall);
        const foghorn = markNamedPart(makeMesh('lighthouse_coastal_foghorn', hornGeo, matBrass));
        foghorn.rotation.x = Math.PI * 0.5;
        foghorn.position.set(annexX - 0.22 * S, L.deckTopY + L.annexH + 0.35 * S, annexZ + L.annexD * 0.5 - 0.06 * S);
        animGroup.add(foghorn);
        hornGeo.dispose();
    }

    // 9. Optional Plinth Floodlights & Seawall Mooring Bollards
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.86 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        const bollardGeo = makeLatheProfile([
            [0, 0],
            [0.30 * S, 0],
            [0.24 * S, 0.58 * S],
            [0.34 * S, 0.70 * S],
            [0.30 * S, 0.82 * S],
            [0, 0.82 * S]
        ], segSmall);

        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`lighthouse_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matIron);
            placeOnPlinth(post, plinthDeck, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`lighthouse_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(lens);

            const bollard = makeMesh(`lighthouse_mooring_bollard_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, bollardGeo, matIron);
            placeOnPlinth(bollard, plinthBase, { xRatio: fx * 1.06, zRatio: fz * 1.06, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(bollard);
        }
        lampGeo.dispose();
        lensGeo.dispose();
        bollardGeo.dispose();
    }

    // 10. Mandatory Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckHalfW + 0.55 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.finialTopY + 0.35 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('beacon_fx', beaconCorePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_lighthouse_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.plinthBaseW * 0.5, L.deckTopY * 0.5, L.plinthBaseW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_lighthouse_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY + (L.finialTopY - L.deckTopY) * 0.5, 0],
        halfExtents: [L.rTowerBase, (L.finialTopY - L.deckTopY) * 0.5, L.rTowerBase],
        layer: 'architecture'
    });
    if (hasKeeperAnnex) {
        addCollider({
            name: 'col_keeper_annex',
            type: 'box',
            parentNode: animGroup,
            center: [-(L.rTowerBase + L.annexW * 0.34), L.deckTopY + L.annexH * 0.65, -0.35 * S],
            halfExtents: [L.annexW * 0.52, L.annexH * 0.68, L.annexD * 0.52],
            layer: 'architecture'
        });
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