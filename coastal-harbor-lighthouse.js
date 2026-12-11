// Asset: coastal_harbor_lighthouse | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental 16D coastal lighthouse landmark with rotating Fresnel beacon, gallery deck, and asymmetric keeper's cottage.
// Rig: static_diorama + autonomous beacon_rotor_pivot | Align: bottom-only | Height: ~24.8–33.2m across presets.

export const meta = {
    id: 'coastal_harbor_lighthouse',
    name: 'Coastal Harbor Lighthouse',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'maritime_navigation'],
    sceneTags: ['lighthouse', 'landmark', 'harbor', 'port', 'coastal', 'tower', 'beacon', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'nordic_slate', 'brass_harbor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.1, step: 0.05 },
        hasKeeperCottage: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Crimson Beacon', values: { colorway: 'classic_crimson', accentColor: '', spireRatio: 1.0, hasKeeperCottage: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Signal Tower', values: { colorway: 'nordic_slate', accentColor: '', spireRatio: 0.85, hasKeeperCottage: false, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Harbor Lighthouse', values: { colorway: 'brass_harbor', accentColor: '', spireRatio: 1.1, hasKeeperCottage: true, hasFloodlights: true, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Storm Night Beacon', values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', spireRatio: 1.0, hasKeeperCottage: true, hasFloodlights: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Slate Spire', values: { colorway: 'nordic_slate', accentColor: '#00E5FF', spireRatio: 1.05, hasKeeperCottage: false, hasFloodlights: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['harbor_quay_crane', 'coastal_channel_buoy', 'port_breakwater_pier', 'harbor_tugboat_vessel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFlaredRoof, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'nordic_slate', 'brass_harbor'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.1, 1.0);
    const hasKeeperCottage = options.hasKeeperCottage !== undefined ? Boolean(options.hasKeeperCottage) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasKeeperCottage, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_crimson: {
            stone: '#7A828E',
            tower: '#F4EFE6',
            stripe: '#C93B4B',
            copper: '#3B7A6C',
            brass: '#D4A24C',
            iron: '#3A414A',
            wood: '#6E4726',
            slate: '#485260',
            glow: '#FF9E2C',
            win: '#FFE08A'
        },
        nordic_slate: {
            stone: '#656D78',
            tower: '#E6ECF2',
            stripe: '#2F5E8E',
            copper: '#455A64',
            brass: '#B8C4D0',
            iron: '#2E333B',
            wood: '#5A3A22',
            slate: '#37404D',
            glow: '#00E5FF',
            win: '#B3F0FF'
        },
        brass_harbor: {
            stone: '#877B6C',
            tower: '#EFE6D5',
            stripe: '#B86B2B',
            copper: '#4F826E',
            brass: '#D4A24C',
            iron: '#3E3A36',
            wood: '#7A4F2B',
            slate: '#524942',
            glow: '#FFBE42',
            win: '#FFE39E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 1.8 * S;
    const tier2H = 2.35 * S;
    const shaftBaseY = plinthH + tier2H - 0.08 * S;
    const shaftH = 16.5 * S * spireRatio;
    const corbelH = 1.15 * S;
    const galleryY = shaftBaseY + shaftH + corbelH;
    const watchH = 1.42 * S;
    const lanternH = 2.55 * S;
    const cupolaH = 2.30 * S;
    const spireH = 1.75 * S;

    const L = strictLayout({
        S,
        spireRatio,
        hasKeeperCottage,
        hasFloodlights,
        apronW: 11.6 * S,
        apronH: 0.52 * S,
        plinthW: 10.4 * S,
        plinthH,
        tier2W: 8.2 * S,
        tier2H,
        shaftBaseY,
        shaftH,
        rTowerBot: 3.10 * S,
        rTowerTop: 1.92 * S,
        corbelH,
        galleryY,
        rGallery: 2.86 * S,
        watchH,
        rWatch: 1.84 * S,
        lanternH,
        rLantern: 1.68 * S,
        cupolaH,
        rCupola: 1.96 * S,
        spireH,
        rVent: 0.40 * S,
        cottageW: 4.35 * S,
        cottageH: 3.05 * S,
        cottageD: 4.65 * S
    });

    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTower = makeMat('mat_lh_tower', 'primary_surface', {
        color: pal.tower, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matStripe = makeMat('mat_lh_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
    });
    const matSlate = makeMat('mat_lh_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'roof_tiles'
    });
    const matCopper = makeMat('mat_lh_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_lh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_lh_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matWindow = makeMat('mat_lh_window', 'emissive_core', {
        color: pal.win, roughness: 0.16, metalness: 0.10,
        emissive: pal.win, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: pal.win, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.win, nightEmissiveIntensity: 1.35,
        nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_tower) matByName.mat_lh_tower.color.set(p.tower);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_slate) matByName.mat_lh_slate.color.set(p.slate);
        if (matByName.mat_lh_copper) matByName.mat_lh_copper.color.set(p.copper);
        if (matByName.mat_lh_brass) matByName.mat_lh_brass.color.set(p.brass);
        if (matByName.mat_lh_iron) matByName.mat_lh_iron.color.set(p.iron);
        if (matByName.mat_lh_wood) matByName.mat_lh_wood.color.set(p.wood);
        if (matByName.mat_lh_beacon) {
            matByName.mat_lh_beacon.color.set(g);
            setDayEmissive(matByName.mat_lh_beacon, g, 0.45);
            setNightEmissive(matByName.mat_lh_beacon, g, 1.85);
        }
        if (matByName.mat_lh_window) {
            matByName.mat_lh_window.color.set(p.win);
            setDayEmissive(matByName.mat_lh_window, p.win, 0.15);
            setNightEmissive(matByName.mat_lh_window, p.win, 1.35);
        }
    });

    const evalTowerRadius = (y) => {
        const t = clamp((y - L.shaftBaseY) / Math.max(0.01, L.shaftH), 0, 1, 0);
        return L.rTowerBot + (L.rTowerTop - L.rTowerBot) * t;
    };

    const plinthGroup = makeGroup('lh_plinth_group');
    animGroup.add(plinthGroup);

    const apron = makeMesh('lh_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 2, 2.45), matSlate);
    apron.position.set(0, L.apronH * 0.5, 0);
    plinthGroup.add(apron);

    const plinth = markNamedPart(makeMesh('lh_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh('lh_terrace_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, 2.5, 0.94), matStone));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.04 * S, 0);
    plinthGroup.add(tier2);

    const cornice = makeMesh('lh_terrace_cornice', makeRoundedBox(L.tier2W + 0.34 * S, 0.28 * S, L.tier2W + 0.34 * S, 0.07 * S, 1, 2.4), matSlate);
    cornice.position.set(0, L.plinthH + L.tier2H - 0.14 * S, 0);
    plinthGroup.add(cornice);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.22 * S], [0.18 * S, 0.72 * S],
        [0.24 * S, 0.80 * S], [0.18 * S, 0.92 * S], [0, 0.95 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`lh_terrace_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matIron);
            bol.position.set(sx * (L.tier2W * 0.44), L.plinthH + L.tier2H - 0.06 * S, sz * (L.tier2W * 0.44));
            plinthGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    for (let si = 0; si < 3; si++) {
        const sw = (2.85 - si * 0.18) * S;
        const sh = 0.38 * S;
        const sd = (1.55 - si * 0.34) * S;
        const step = makeMesh(`lh_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.05 * S, 1, 2.4), matSlate);
        step.position.set(0, L.plinthH + sh * (si + 0.5) - 0.04 * S, L.tier2W * 0.5 + sd * 0.5 - 0.12 * S);
        plinthGroup.add(step);
    }

    const entryPortal = markNamedPart(makeMesh('lh_entry_portal', makeRecessedPanel(2.15 * S, 2.35 * S, 0.72 * S, 0.24 * S, 0.52 * S, 0.05 * S), matSlate));
    entryPortal.position.set(0, L.plinthH + 1.24 * S, L.tier2W * 0.5 + 0.08 * S);
    plinthGroup.add(entryPortal);

    const entryDoor = markNamedPart(makeMesh('lh_entry_door', makeRoundedBox(1.52 * S, 1.88 * S, 0.14 * S, 0.04 * S, 1, 2.3), matWood));
    entryDoor.position.set(0, L.plinthH + 1.18 * S, L.tier2W * 0.5 - 0.04 * S);
    plinthGroup.add(entryDoor);

    const entryHandle = makeMesh('lh_entry_door_handle', makeRoundedBox(0.08 * S, 0.26 * S, 0.10 * S, 0.02 * S, 1, 2.2), matBrass);
    entryHandle.position.set(0.46 * S, L.plinthH + 1.15 * S, L.tier2W * 0.5 + 0.05 * S);
    plinthGroup.add(entryHandle);

    const bulkheadGeo = makeRoundedBox(0.24 * S, 0.38 * S, 0.20 * S, 0.05 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        const lamp = makeMesh(`lh_entry_lamp_${sx > 0 ? 'l' : 'r'}`, bulkheadGeo, matWindow, false);
        lamp.position.set(sx * 1.32 * S, L.plinthH + 1.92 * S, L.tier2W * 0.5 + 0.22 * S);
        plinthGroup.add(lamp);
    }
    bulkheadGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_lh_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR POINT', w * 0.5, h * 0.42, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BEACON NO. 01', w * 0.5, h * 0.74, w - 84);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });
    mountSurfaceDecal('lh_plaque_sign', tier2, matPlaque, [2.35 * S, 0.68 * S], {
        face: '+z', offsetUV: [0, 0.72 * S], surfaceOffset: 0.020 * S, parent: plinthGroup
    });

    const towerGroup = makeGroup('lh_tower_group');
    animGroup.add(towerGroup);

    const towerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTowerBot + 0.22 * S, 0],
        [L.rTowerBot + 0.18 * S, 0.55 * S],
        [L.rTowerBot, 0.90 * S],
        [L.rTowerBot * 0.84 + L.rTowerTop * 0.16, L.shaftH * 0.35],
        [L.rTowerBot * 0.42 + L.rTowerTop * 0.58, L.shaftH * 0.72],
        [L.rTowerTop, L.shaftH],
        [0, L.shaftH]
    ], lodSeg(22, 16)));
    const towerShaft = markNamedPart(makeMesh('lh_tower_shaft', towerGeo, matTower));
    towerShaft.position.set(0, L.shaftBaseY, 0);
    towerGroup.add(towerShaft);
    towerGeo.dispose();

    const bandSpec = [
        { t0: 0.16, t1: 0.30 },
        { t0: 0.46, t1: 0.60 },
        { t0: 0.76, t1: 0.89 }
    ];
    for (let bi = 0; bi < bandSpec.length; bi++) {
        const b = bandSpec[bi];
        const y0 = L.shaftBaseY + L.shaftH * b.t0;
        const y1 = L.shaftBaseY + L.shaftH * b.t1;
        const r0 = evalTowerRadius(y0) + 0.045 * S;
        const r1 = evalTowerRadius(y1) + 0.045 * S;
        const bGeo = makeLatheProfile([
            [0, 0], [r0 - 0.04 * S, 0], [r0, 0.06 * S],
            [r1, (y1 - y0) - 0.06 * S], [r1 - 0.04 * S, y1 - y0], [0, y1 - y0]
        ], lodSeg(22, 16));
        const band = makeMesh(`lh_daymark_band_${bi + 1}`, bGeo, matStripe);
        band.position.set(0, y0, 0);
        towerGroup.add(band);
        bGeo.dispose();
    }

    const conduitGeo = wrapRibbonOnSurface(
        (y) => evalTowerRadius(y) + 0.065 * S,
        L.shaftBaseY + 1.0 * S,
        L.shaftBaseY + L.shaftH - 0.8 * S,
        { turns: 0.85, samples: 26, thickness: 0.11 * S, width: 0.22 * S, embed: 0.02 * S, startDeg: 135 }
    );
    towerGroup.add(markNamedPart(makeMesh('lh_helical_conduit', conduitGeo, matIron)));
    conduitGeo.dispose();

    const portholeFrameGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.14 * S], [0.34 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(12, 10));
    portholeFrameGeo.rotateX(Math.PI * 0.5);
    const portholePaneGeo = new THREE.CylinderGeometry(0.28 * S, 0.28 * S, 0.08 * S, lodSeg(12, 8));
    portholePaneGeo.rotateX(Math.PI * 0.5);

    const portholes = [
        { t: 0.23, deg: 0 },
        { t: 0.42, deg: 90 },
        { t: 0.62, deg: 180 },
        { t: 0.81, deg: -90 }
    ];
    for (let pi = 0; pi < portholes.length; pi++) {
        const ph = portholes[pi];
        const py = L.shaftBaseY + L.shaftH * ph.t;
        const pr = evalTowerRadius(py) + 0.02 * S;
        const rad = (ph.deg * Math.PI) / 180;
        const pFrame = makeMesh(`lh_porthole_frame_${pi + 1}`, portholeFrameGeo, matBrass);
        pFrame.position.set(Math.sin(rad) * pr, py, Math.cos(rad) * pr);
        pFrame.rotation.y = rad;
        towerGroup.add(pFrame);

        const pGlass = makeMesh(`lh_porthole_glass_${pi + 1}`, portholePaneGeo, matWindow, false);
        pGlass.position.set(Math.sin(rad) * (pr + 0.19 * S), py, Math.cos(rad) * (pr + 0.19 * S));
        pGlass.rotation.y = rad;
        towerGroup.add(pGlass);
    }
    portholeFrameGeo.dispose();
    portholePaneGeo.dispose();

    const corbelGeo = makeLatheProfile([
        [0, 0],
        [L.rTowerTop, 0],
        [L.rTowerTop + 0.18 * S, L.corbelH * 0.35],
        [L.rGallery - 0.12 * S, L.corbelH * 0.78],
        [L.rGallery, L.corbelH],
        [0, L.corbelH]
    ], lodSeg(22, 16));
    const corbel = markNamedPart(makeMesh('lh_corbel_collar', corbelGeo, matSlate));
    corbel.position.set(0, L.shaftBaseY + L.shaftH - 0.06 * S, 0);
    towerGroup.add(corbel);
    corbelGeo.dispose();

    const galleryGeo = makeLatheProfile([
        [0, 0], [L.rGallery + 0.08 * S, 0], [L.rGallery + 0.12 * S, 0.28 * S],
        [L.rGallery + 0.04 * S, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(24, 16));
    const galleryDeck = markNamedPart(makeMesh('lh_gallery_deck', galleryGeo, matStone));
    galleryDeck.position.set(0, L.galleryY - 0.08 * S, 0);
    towerGroup.add(galleryDeck);
    galleryGeo.dispose();

    const railH = 1.12 * S;
    const rRail = L.rGallery - 0.10 * S;
    const railCount = 12;
    for (let ri = 0; ri < railCount; ri++) {
        const ang = (ri / railCount) * Math.PI * 2;
        const rx = Math.sin(ang) * rRail;
        const rz = Math.cos(ang) * rRail;
        makeStrutBetween(
            `lh_rail_post_${ri + 1}`,
            [rx, L.galleryY + 0.20 * S, rz],
            [rx, L.galleryY + 0.20 * S + railH, rz],
            0.055 * S,
            matIron,
            { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
        );
    }

    const railRingGeo = new THREE.TorusGeometry(rRail, 0.055 * S, 6, lodSeg(24, 16));
    railRingGeo.rotateX(Math.PI * 0.5);
    const railTop = makeMesh('lh_rail_ring_top', railRingGeo, matBrass);
    railTop.position.set(0, L.galleryY + 0.20 * S + railH, 0);
    const railMid = makeMesh('lh_rail_ring_mid', railRingGeo, matIron);
    railMid.position.set(0, L.galleryY + 0.20 * S + railH * 0.52, 0);
    towerGroup.add(railTop, railMid);
    railRingGeo.dispose();

    const watchBaseY = L.galleryY + 0.22 * S;
    const watchGeo = makeLatheProfile([
        [0, 0], [L.rWatch + 0.08 * S, 0], [L.rWatch + 0.08 * S, 0.18 * S],
        [L.rWatch, 0.22 * S], [L.rWatch, L.watchH - 0.14 * S],
        [L.rWatch + 0.10 * S, L.watchH], [0, L.watchH]
    ], lodSeg(20, 14));
    const watchroom = markNamedPart(makeMesh('lh_watchroom_drum', watchGeo, matStripe));
    watchroom.position.set(0, watchBaseY, 0);
    towerGroup.add(watchroom);
    watchGeo.dispose();

    const lanternBaseY = watchBaseY + L.watchH - 0.04 * S;
    const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern, L.rLantern, L.lanternH, lodSeg(18, 12), 1, true);
    const lanternGlass = markNamedPart(makeMesh('lh_lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlass.position.set(0, lanternBaseY + L.lanternH * 0.5, 0);
    towerGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const mullionCount = 8;
    for (let mi = 0; mi < mullionCount; mi++) {
        const ang = (mi / mullionCount) * Math.PI * 2 + Math.PI / mullionCount;
        const mx = Math.sin(ang) * (L.rLantern + 0.03 * S);
        const mz = Math.cos(ang) * (L.rLantern + 0.03 * S);
        makeStrutBetween(
            `lh_lantern_mullion_${mi + 1}`,
            [mx, lanternBaseY - 0.04 * S, mz],
            [mx, lanternBaseY + L.lanternH + 0.06 * S, mz],
            0.065 * S,
            matBrass,
            { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
        );
    }

    const beaconRotorPivot = markNamedPart(mountPivotAtLocal(
        'beacon_rotor_pivot',
        animGroup,
        [0, lanternBaseY + L.lanternH * 0.48, 0],
        {
            role: 'beacon_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'y' }
        }
    ));

    const beaconPedGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.68 * S, 0.24 * S], [0.54 * S, 0.48 * S], [0, 0.48 * S]
    ], lodSeg(14, 10));
    const beaconPed = makeMesh('lh_beacon_pedestal', beaconPedGeo, matBrass);
    beaconPed.position.set(0, -L.lanternH * 0.48, 0);
    beaconRotorPivot.add(beaconPed);
    beaconPedGeo.dispose();

    const fresnelCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.84 * S, 1));
    const fresnelCore = markNamedPart(makeMesh('lh_fresnel_core', fresnelCoreGeo, matBeacon, false));
    beaconRotorPivot.add(fresnelCore);
    fresnelCoreGeo.dispose();

    const lensBezelGeo = new THREE.TorusGeometry(0.62 * S, 0.08 * S, 8, lodSeg(14, 10));
    const lensDiscGeo = new THREE.CylinderGeometry(0.54 * S, 0.54 * S, 0.10 * S, lodSeg(12, 8));
    lensDiscGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const bezel = makeMesh(`lh_fresnel_bezel_${sz > 0 ? 'f' : 'b'}`, lensBezelGeo, matBrass);
        bezel.position.set(0, 0, sz * 0.72 * S);
        beaconRotorPivot.add(bezel);
        const disc = makeMesh(`lh_fresnel_lens_${sz > 0 ? 'f' : 'b'}`, lensDiscGeo, matBeacon, false);
        disc.position.set(0, 0, sz * 0.70 * S);
        beaconRotorPivot.add(disc);
    }
    lensBezelGeo.dispose();
    lensDiscGeo.dispose();

    const cupolaBaseY = lanternBaseY + L.lanternH - 0.04 * S;
    const cupolaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCupola + 0.14 * S, 0],
        [L.rCupola + 0.18 * S, 0.22 * S],
        [L.rCupola * 0.94, 0.36 * S],
        [L.rCupola * 0.80, L.cupolaH * 0.42],
        [L.rCupola * 0.52, L.cupolaH * 0.74],
        [0.34 * S, L.cupolaH * 0.94],
        [0, L.cupolaH]
    ], lodSeg(20, 14)));
    const cupolaDome = markNamedPart(makeMesh('lh_cupola_dome', cupolaGeo, matCopper));
    cupolaDome.position.set(0, cupolaBaseY, 0);
    towerGroup.add(cupolaDome);
    cupolaGeo.dispose();

    for (let ci = 0; ci < 8; ci++) {
        const ang = (ci / 8) * Math.PI * 2;
        makeStrutBetween(
            `lh_cupola_rib_${ci + 1}`,
            [Math.sin(ang) * (L.rCupola * 0.92), cupolaBaseY + 0.32 * S, Math.cos(ang) * (L.rCupola * 0.92)],
            [Math.sin(ang) * 0.30 * S, cupolaBaseY + L.cupolaH - 0.12 * S, Math.cos(ang) * 0.30 * S],
            [0.06 * S, 0.045 * S],
            matBrass,
            { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
        );
    }

    const ventY = cupolaBaseY + L.cupolaH + L.rVent * 0.75;
    const ventBall = makeMesh('lh_ventilator_ball', new THREE.SphereGeometry(L.rVent, 12, 10), matBrass);
    ventBall.position.set(0, ventY, 0);
    towerGroup.add(ventBall);

    const spireBaseY = ventY + L.rVent * 0.75;
    const spireTopY = spireBaseY + L.spireH;
    makeStrutBetween(
        'lh_lightning_rod',
        [0, spireBaseY - 0.12 * S, 0],
        [0, spireTopY, 0],
        [0.075 * S, 0.03 * S],
        matBrass,
        { embed: 0.04 * S, radialSeg: 8, parent: towerGroup }
    );

    const vaneArrow = makeMesh('lh_weathervane_arrow', makeRoundedBox(0.10 * S, 0.24 * S, 1.45 * S, 0.03 * S, 1, 2.2), matBrass);
    vaneArrow.position.set(0, spireBaseY + L.spireH * 0.42, 0);
    towerGroup.add(vaneArrow);

    const avBeacon = makeMesh('lh_aviation_beacon', new THREE.SphereGeometry(0.19 * S, 10, 8), matBeacon, false);
    avBeacon.position.set(0, spireTopY + 0.12 * S, 0);
    towerGroup.add(avBeacon);

    const foghornX = L.rTowerBot + 0.78 * S;
    const foghornBaseY = L.plinthH + L.tier2H - 0.06 * S;
    const foghornHouse = markNamedPart(makeMesh('lh_foghorn_house', makeRoundedBox(1.45 * S, 1.85 * S, 1.55 * S, 0.08 * S, 1, 2.4), matSlate));
    foghornHouse.position.set(foghornX, foghornBaseY + 0.90 * S, 0.45 * S);
    plinthGroup.add(foghornHouse);

    const hornGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.14 * S, 0.45 * S], [0.34 * S, 0.85 * S], [0.38 * S, 0.92 * S], [0, 0.92 * S]
    ], lodSeg(12, 8));
    hornGeo.rotateX(Math.PI * 0.5);
    for (const hi of [-1, 1]) {
        const horn = makeMesh(`lh_foghorn_bell_${hi > 0 ? 'l' : 'r'}`, hornGeo, matBrass);
        horn.position.set(foghornX + hi * 0.34 * S, foghornBaseY + 1.52 * S, 0.95 * S);
        plinthGroup.add(horn);
    }
    hornGeo.dispose();

    const mastX = L.tier2W * 0.39;
    const mastZ = -L.tier2W * 0.28;
    const mastTopY = foghornBaseY + 6.4 * S;
    makeStrutBetween(
        'lh_signal_mast',
        [mastX, foghornBaseY - 0.10 * S, mastZ],
        [mastX, mastTopY, mastZ],
        [0.11 * S, 0.055 * S],
        matIron,
        { embed: 0.04 * S, radialSeg: 8, parent: plinthGroup }
    );
    makeStrutBetween(
        'lh_signal_yardarm',
        [mastX - 1.25 * S, mastTopY - 1.25 * S, mastZ],
        [mastX + 1.25 * S, mastTopY - 1.25 * S, mastZ],
        0.048 * S,
        matBrass,
        { embed: 0.02 * S, radialSeg: 6, parent: plinthGroup }
    );

    let cottageGroup = null;
    if (hasKeeperCottage) {
        cottageGroup = makeGroup('lh_keeper_cottage_group');
        animGroup.add(cottageGroup);

        const cotX = -(L.rTowerBot + L.cottageW * 0.42);
        const cotBaseY = L.plinthH - 0.06 * S;
        const cotPlinth = makeMesh('lh_cottage_plinth', makeRoundedBox(L.cottageW + 0.45 * S, 0.95 * S, L.cottageD + 0.45 * S, 0.10 * S, 1, 2.4), matStone);
        cotPlinth.position.set(cotX, cotBaseY * 0.5 + 0.20 * S, -0.35 * S);
        cottageGroup.add(cotPlinth);

        const cotBody = markNamedPart(makeMesh('lh_cottage_body', makeRoundedBox(L.cottageW, L.cottageH, L.cottageD, 0.10 * S, 2, 2.45), matTower));
        cotBody.position.set(cotX, cotBaseY + L.cottageH * 0.5, -0.35 * S);
        cottageGroup.add(cotBody);

        const roofPitchH = 1.65 * S;
        const cotRoofGeo = makeFlaredRoof(L.cottageW + 0.65 * S, roofPitchH, L.cottageD + 0.65 * S, 0.22 * S, 0.10 * S, { ridgeAxis: 'x' });
        const cotRoof = markNamedPart(makeMesh('lh_cottage_roof', cotRoofGeo, matStripe));
        cotRoof.position.set(cotX, cotBaseY + L.cottageH - 0.08 * S, -0.35 * S);
        cottageGroup.add(cotRoof);
        cotRoofGeo.dispose();

        const chimney = makeMesh('lh_cottage_chimney', makeRoundedBox(0.72 * S, 2.25 * S, 0.72 * S, 0.06 * S, 1, 2.3), matStone);
        chimney.position.set(cotX - L.cottageW * 0.28, cotBaseY + L.cottageH + 0.75 * S, -0.35 * S - L.cottageD * 0.26);
        cottageGroup.add(chimney);

        const chimneyCap = makeMesh('lh_cottage_chimney_cap', makeRoundedBox(0.92 * S, 0.22 * S, 0.92 * S, 0.04 * S, 1, 2.3), matSlate);
        chimneyCap.position.set(chimney.position.x, chimney.position.y + 1.15 * S, chimney.position.z);
        cottageGroup.add(chimneyCap);

        const cotWinFrameGeo = makeRoundedBox(0.96 * S, 1.12 * S, 0.16 * S, 0.04 * S, 1, 2.3);
        const cotWinPaneGeo = makeRoundedBox(0.74 * S, 0.90 * S, 0.10 * S, 0.02 * S, 1, 2.2);
        const cotWindows = [
            { name: 'front', pos: [cotX - 0.35 * S, cotBaseY + L.cottageH * 0.54, -0.35 * S + L.cottageD * 0.5 + 0.04 * S], ry: 0 },
            { name: 'back', pos: [cotX - 0.35 * S, cotBaseY + L.cottageH * 0.54, -0.35 * S - L.cottageD * 0.5 - 0.04 * S], ry: Math.PI },
            { name: 'side', pos: [cotX - L.cottageW * 0.5 - 0.04 * S, cotBaseY + L.cottageH * 0.54, -0.35 * S], ry: -Math.PI * 0.5 }
        ];
        for (const cw of cotWindows) {
            const wf = makeMesh(`lh_cottage_win_frame_${cw.name}`, cotWinFrameGeo, matWood);
            wf.position.set(cw.pos[0], cw.pos[1], cw.pos[2]);
            wf.rotation.y = cw.ry;
            cottageGroup.add(wf);
            const wp = makeMesh(`lh_cottage_win_pane_${cw.name}`, cotWinPaneGeo, matWindow, false);
            wp.position.set(
                cw.pos[0] + Math.sin(cw.ry) * 0.06 * S,
                cw.pos[1],
                cw.pos[2] + Math.cos(cw.ry) * 0.06 * S
            );
            wp.rotation.y = cw.ry;
            cottageGroup.add(wp);
        }
        cotWinFrameGeo.dispose();
        cotWinPaneGeo.dispose();
    }

    if (hasFloodlights) {
        const floodPostGeo = makeRoundedBox(0.54 * S, 0.88 * S, 0.54 * S, 0.08 * S, 1, 2.4);
        const floodLensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        const corners = [
            ['fl', 0.84, 0.84],
            ['fr', -0.84, 0.84],
            ['bl', 0.84, -0.84],
            ['br', -0.84, -0.84]
        ];
        for (const [tag, fx, fz] of corners) {
            const post = makeMesh(`lh_floodlight_${tag}`, floodPostGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            plinthGroup.add(post);
            const lens = makeMesh(`lh_flood_lens_${tag}`, floodLensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            plinthGroup.add(lens);
        }
        floodPostGeo.dispose();
        floodLensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.tier2W * 0.5 + 0.90 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.36 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', beaconRotorPivot, [0, 0, 0.92 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(plinthGroup, { name: 'col_lh_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_lh_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (cottageGroup) {
        addAutoCollider(cottageGroup, { name: 'col_lh_cottage', type: 'box', parentNode: animGroup, layer: 'architecture' });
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