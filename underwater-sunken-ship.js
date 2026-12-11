// Asset: underwater_sunken_ship | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Vinyl Chibi Miniature Shipwreck Diorama
// Features: Listed lofted galleon hull, recessed stern cabin, snapped mast & tattered sail, porous coral reef, bioluminescent night mode

export const meta = {
    id: 'underwater_sunken_ship',
    name: 'Underwater Sunken Ship',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_landmark', 'coral_reef_shelter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['shipwreck', 'sunken_ship', 'underwater', 'galleon', 'coral', 'reef', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_oak', options: ['abyssal_oak', 'coral_galleon', 'ghost_frigate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        hasCoralAndMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Oak Wreck',
            values: { colorway: 'abyssal_oak', accentColor: '', hullLength: 5.6, hasCoralAndMast: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sunken Sloop Hull',
            values: { colorway: 'abyssal_oak', accentColor: '', hullLength: 4.8, hasCoralAndMast: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coral Galleon',
            values: { colorway: 'coral_galleon', accentColor: '', hullLength: 6.4, hasCoralAndMast: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Ghost',
            values: { colorway: 'ghost_frigate', accentColor: '#00E5FF', hullLength: 5.6, hasCoralAndMast: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hulked Reef Hull',
            values: { colorway: 'coral_galleon', accentColor: '#FF9E2C', hullLength: 6.0, hasCoralAndMast: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['underwater_coral_reef_arch', 'underwater_treasure_chest', 'underwater_abyssal_angler', 'underwater_diving_bell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeSubdividedSheet, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_oak', 'coral_galleon', 'ghost_frigate'], 'abyssal_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 4.8, 6.4, 5.6);
    const hasCoralAndMast = options.hasCoralAndMast !== undefined ? Boolean(options.hasCoralAndMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasCoralAndMast, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_oak: {
            wood: '#6A4E38', woodDark: '#433124', sand: '#C9B38A', rock: '#5A6770',
            coral: '#E56478', coralAlt: '#34A89A', kelp: '#2F7D57', sail: '#D9CEB8',
            brass: '#C89B4B', iron: '#3B444E', glow: '#00E5FF'
        },
        coral_galleon: {
            wood: '#7E5739', woodDark: '#4D3422', sand: '#DFC79A', rock: '#69727B',
            coral: '#F06A5A', coralAlt: '#E0A43E', kelp: '#3A8B5E', sail: '#E6DCC8',
            brass: '#D8A84E', iron: '#434B54', glow: '#FF9E2C'
        },
        ghost_frigate: {
            wood: '#445764', woodDark: '#2A3842', sand: '#86969E', rock: '#3B4854',
            coral: '#4ECDC4', coralAlt: '#7B6EE8', kelp: '#286E68', sail: '#B8CBD4',
            brass: '#95A8B8', iron: '#2C3640', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullL = hullLength * S;
    const L = strictLayout({
        S,
        hullL,
        halfL: hullL * 0.5,
        beamW: 2.05 * S,
        hullH: 1.38 * S,
        plinthW: 4.1 * S,
        plinthH: 0.34 * S,
        plinthD: hullL + 1.55 * S,
        sternW: 1.66 * S,
        sternH: 1.02 * S,
        sternD: 1.48 * S,
        mastH: 2.85 * S,
        rMast: 0.13 * S,
        rCannon: 0.065 * S,
        rLantern: 0.12 * S
    });

    const hullProfile = [
        [-0.36, -0.50], [-0.74, -0.34], [-0.98, -0.02], [-1.00, 0.34], [-0.88, 0.50],
        [-0.42, 0.48], [0.42, 0.48], [0.88, 0.50], [1.00, 0.34], [0.98, -0.02],
        [0.74, -0.34], [0.36, -0.50]
    ];

    const matSand = makeMat('mat_ship_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoBottom: 0.58
    });
    const matRock = makeMat('mat_ship_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_ship_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_ship_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matSail = makeMat('mat_ship_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCoral = makeMat('mat_ship_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matCoralAlt = makeMat('mat_ship_coral_alt', 'organic_skin', {
        color: pal.coralAlt, roughness: 0.46, metalness: 0.04
    });
    const matKelp = makeMat('mat_ship_kelp', 'primary_surface', {
        color: pal.kelp, roughness: 0.48, metalness: 0.04
    });
    const matIron = makeMat('mat_ship_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ship_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_sand) matByName.mat_ship_sand.color.set(p.sand);
        if (matByName.mat_ship_rock) matByName.mat_ship_rock.color.set(p.rock);
        if (matByName.mat_ship_wood) matByName.mat_ship_wood.color.set(p.wood);
        if (matByName.mat_ship_wood_dark) matByName.mat_ship_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ship_sail) matByName.mat_ship_sail.color.set(p.sail);
        if (matByName.mat_ship_coral) matByName.mat_ship_coral.color.set(p.coral);
        if (matByName.mat_ship_coral_alt) matByName.mat_ship_coral_alt.color.set(p.coralAlt);
        if (matByName.mat_ship_kelp) matByName.mat_ship_kelp.color.set(p.kelp);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_iron) matByName.mat_ship_iron.color.set(p.iron);
        if (matByName.mat_ship_bio_glow) {
            matByName.mat_ship_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_ship_bio_glow, g, 0.24);
            setNightEmissive(matByName.mat_ship_bio_glow, g, 1.55);
        }
    });

    // --- 1. Seabed Diorama Plinth & Sculpted Reef Rocks ---
    const plinth = markNamedPart(makeMesh(
        'seabed_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.94),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const duneGeo = makeSmoothBlob(0.88 * S, { wSeg: 12, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.55, seed: 11 });
    for (const [di, dx, dz, ry] of [
        [1, -0.82 * S, 0.95 * S, 0.35],
        [2, 0.95 * S, -1.15 * S, -0.45],
        [3, 0.72 * S, 1.65 * S, 0.80]
    ]) {
        const dune = makeMesh(`seabed_sand_mound_${di}`, duneGeo, matSand);
        dune.position.set(dx, L.plinthH + 0.04 * S, dz);
        dune.rotation.y = ry;
        animGroup.add(dune);
    }
    duneGeo.dispose();

    const rockLeftGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.32 * S, 0], r: 0.52 * S },
        { op: 'add', pos: [0.34 * S, 0.22 * S, 0.24 * S], r: 0.38 * S },
        { op: 'add', pos: [-0.26 * S, 0.44 * S, -0.18 * S], r: 0.34 * S },
        { op: 'sub', pos: [0.12 * S, 0.36 * S, 0.32 * S], r: 0.20 * S }
    ], { resolution: 16, blend: 0.18 * S, noiseAmp: 0.025, seed: 23 })));
    const rockLeft = markNamedPart(makeMesh('seabed_reef_rock_l', rockLeftGeo, matRock));
    rockLeft.position.set(L.plinthW * 0.32, L.plinthH - 0.06 * S, L.halfL * 0.32);
    animGroup.add(rockLeft);
    rockLeftGeo.dispose();

    const rockRightGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.54 * S, {
        wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.25, seed: 37
    })));
    const rockRight = markNamedPart(makeMesh('seabed_reef_rock_r', rockRightGeo, matRock));
    rockRight.position.set(-L.plinthW * 0.33, L.plinthH + 0.18 * S, -L.halfL * 0.38);
    animGroup.add(rockRight);
    rockRightGeo.dispose();

    // --- 2. Listed Galleon Hull Assembly ---
    const hullGroup = makeGroup('sunken_hull_assembly');
    hullGroup.position.set(-0.08 * S, L.plinthH + 0.48 * S, -0.05 * S);
    hullGroup.rotation.set(-0.07, 0.05, 0.19);
    animGroup.add(hullGroup);

    const hullPath = [
        [0, 0.10 * S, -L.halfL],
        [0, 0.02 * S, -L.halfL * 0.58],
        [0, 0, 0],
        [0, 0.04 * S, L.halfL * 0.54],
        [0, 0.18 * S, L.halfL * 0.86],
        [0, 0.34 * S, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: hullProfile, scaleX: L.beamW * 0.38, scaleY: L.hullH * 0.84 },
        { t: 0.22, profile: hullProfile, scaleX: L.beamW * 0.48, scaleY: L.hullH * 0.96 },
        { t: 0.50, profile: hullProfile, scaleX: L.beamW * 0.52, scaleY: L.hullH * 1.00 },
        { t: 0.76, profile: hullProfile, scaleX: L.beamW * 0.40, scaleY: L.hullH * 0.94 },
        { t: 0.92, profile: hullProfile, scaleX: L.beamW * 0.20, scaleY: L.hullH * 0.86 },
        { t: 1.00, profile: hullProfile, scaleX: L.beamW * 0.07, scaleY: L.hullH * 0.72 }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 22, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('ship_hull_body', hullGeo, matWood));
    hullGroup.add(hullMesh);
    hullGeo.dispose();

    const keelBeam = markNamedPart(makeMesh(
        'ship_keel_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, L.hullL * 0.88, 0.04 * S, 2, 2.5)),
        matWoodDark
    ));
    keelBeam.position.set(0, -L.hullH * 0.46, -0.06 * S);
    hullGroup.add(keelBeam);

    const deckPlank = markNamedPart(makeMesh(
        'ship_main_deck',
        makeRoundedBox(L.beamW * 0.78, 0.12 * S, L.hullL * 0.74, 0.03 * S, 2, 2.5),
        matWoodDark
    ));
    deckPlank.position.set(0, L.hullH * 0.44, -0.08 * S);
    hullGroup.add(deckPlank);

    // Side Bulwarks, Strakes, Gunports & Cannons
    const bulwarkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, L.hullL * 0.44, 0.03 * S, 2, 2.5));
    const strakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.12 * S, L.hullL * 0.62, 0.025 * S, 1, 2.5));
    const portGeo = makeRecessedPanel(0.14 * S, 0.22 * S, 0.26 * S, 0.035 * S, 0.08 * S, 0.014 * S, { upAxis: '+x' });
    const cannonGeo = makeLatheProfile([
        [0, 0], [L.rCannon * 1.15, 0], [L.rCannon * 1.18, 0.06 * S], [L.rCannon * 0.92, 0.34 * S],
        [L.rCannon * 1.05, 0.40 * S], [L.rCannon * 0.75, 0.42 * S], [0, 0.42 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bulwark = makeMesh(`ship_bulwark_${tag}`, bulwarkGeo, matWood);
        bulwark.position.set(sx * (L.beamW * 0.44), L.hullH * 0.58, 0.08 * S);
        if (sx > 0) bulwark.scale.z = 0.68;
        hullGroup.add(bulwark);

        for (const [si, sy] of [[1, 0.14 * S], [2, -0.14 * S]]) {
            const strake = makeMesh(`ship_strake_${tag}_${si}`, strakeGeo, matWoodDark);
            strake.position.set(sx * (L.beamW * 0.49), sy, -0.04 * S);
            hullGroup.add(strake);
        }

        for (const [pi, pz] of [[1, -0.45 * S], [2, 0.48 * S]]) {
            const gp = makeMesh(`ship_gunport_${tag}_${pi}`, portGeo, matWoodDark);
            gp.position.set(sx * (L.beamW * 0.48), 0.28 * S, pz);
            if (sx < 0) gp.rotation.y = Math.PI;
            hullGroup.add(gp);

            if (sx < 0 || pi === 1) {
                const can = makeMesh(`ship_cannon_${tag}_${pi}`, cannonGeo, matIron);
                can.position.set(sx * (L.beamW * 0.42), 0.28 * S, pz);
                can.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
                hullGroup.add(can);
            }
        }
    }
    bulwarkGeo.dispose(); strakeGeo.dispose(); portGeo.dispose(); cannonGeo.dispose();

    // Hero Asymmetric Breached Timber Ribs (Port Side)
    for (let ri = 0; ri < 4; ri++) {
        const rz = -0.35 * S + ri * 0.34 * S;
        const ribH = (0.48 + (ri % 2) * 0.16) * S;
        const ribGeo = makeTaperedTube([
            [L.beamW * 0.42, 0.28 * S, rz],
            [L.beamW * 0.47, 0.48 * S, rz + 0.02 * S],
            [L.beamW * 0.41, 0.34 * S + ribH, rz + 0.04 * S]
        ], [0.065 * S, 0.055 * S, 0.032 * S], 8, 6);
        const rib = makeMesh(`ship_broken_rib_${ri + 1}`, ribGeo, matWoodDark);
        hullGroup.add(rib);
        ribGeo.dispose();
    }

    // --- 3. Stern Quarterdeck, Captain's Cabin, Compass Decal & Lantern ---
    const sternZ = -L.halfL + L.sternD * 0.56;
    const sternY = L.hullH * 0.44 + L.sternH * 0.5 - 0.06 * S;
    const sternCastle = markNamedPart(makeMesh(
        'ship_stern_castle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sternW, L.sternH, L.sternD, 0.08 * S, 2, 2.45, 0.90)),
        matWood
    ));
    sternCastle.position.set(0, sternY, sternZ);
    hullGroup.add(sternCastle);

    const sternDeck = makeMesh(
        'ship_quarterdeck_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sternW + 0.14 * S, 0.14 * S, L.sternD + 0.14 * S, 0.04 * S, 2, 2.5)),
        matWoodDark
    );
    sternDeck.position.set(0, sternY + L.sternH * 0.5 + 0.02 * S, sternZ);
    hullGroup.add(sternDeck);

    // Stern Gallery Recess + 3 Glowing Cabin Windows (Back-3/4 Polish)
    const sternGallery = markNamedPart(makeMesh(
        'ship_stern_gallery',
        makeRecessedPanel(L.sternW * 0.78, 0.46 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.018 * S),
        matWoodDark
    ));
    sternGallery.position.set(0, sternY + 0.10 * S, sternZ - L.sternD * 0.48);
    sternGallery.rotation.y = Math.PI;
    hullGroup.add(sternGallery);

    const sWinGeo = makeRoundedBox(0.24 * S, 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    for (const [wi, wx] of [[1, -0.34 * S], [2, 0], [3, 0.34 * S]]) {
        const sw = makeMesh(`ship_stern_window_${wi}`, sWinGeo, matGlow, false);
        sw.position.set(wx, sternY + 0.10 * S, sternZ - L.sternD * 0.51);
        hullGroup.add(sw);
    }
    sWinGeo.dispose();

    // 512px Maritime Compass Transom Crest Decal
    const compassMat = makeCanvasDecal('mat_ship_compass_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.woodDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('ship_stern_compass_decal', sternCastle, compassMat, [0.42 * S, 0.42 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, -0.26 * S], surfaceOffset: 0.014 * S, parent: hullGroup
    });

    // Quarterdeck Balustrade Rail + Ship's Helm Wheel
    const qDeckTopY = sternY + L.sternH * 0.5 + 0.09 * S;
    const railTop = makeMesh('ship_quarter_rail', makeRoundedBox(L.sternW * 0.92, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWoodDark);
    railTop.position.set(0, qDeckTopY + 0.34 * S, sternZ + L.sternD * 0.44);
    hullGroup.add(railTop);
    for (const bx of [-0.62 * S, -0.22 * S, 0.22 * S, 0.62 * S]) {
        makeStrutBetween(`ship_quarter_baluster_${bx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(bx) * 100)}`,
            [bx, qDeckTopY - 0.02 * S, sternZ + L.sternD * 0.44],
            [bx, qDeckTopY + 0.34 * S, sternZ + L.sternD * 0.44],
            0.032 * S, matWoodDark, { parent: hullGroup, embed: 0.02 * S });
    }

    const helmStand = makeMesh('ship_helm_pedestal', makeRoundedBox(0.22 * S, 0.44 * S, 0.18 * S, 0.03 * S, 1, 2.5), matWoodDark);
    helmStand.position.set(0, qDeckTopY + 0.20 * S, sternZ + 0.12 * S);
    hullGroup.add(helmStand);
    const helmRim = markNamedPart(makeMesh('ship_helm_wheel', new THREE.TorusGeometry(0.24 * S, 0.032 * S, 8, 16), matBrass));
    helmRim.position.set(0, qDeckTopY + 0.42 * S, sternZ + 0.24 * S);
    hullGroup.add(helmRim);
    for (let sp = 0; sp < 4; sp++) {
        const ang = (sp * Math.PI) * 0.25;
        const dx = Math.cos(ang) * 0.30 * S, dy = Math.sin(ang) * 0.30 * S;
        makeStrutBetween(`ship_helm_spoke_${sp + 1}`,
            [-dx, qDeckTopY + 0.42 * S - dy, sternZ + 0.24 * S],
            [dx, qDeckTopY + 0.42 * S + dy, sternZ + 0.24 * S],
            0.018 * S, matWoodDark, { parent: hullGroup, embed: 0.01 * S });
    }

    // Hanging Stern Brass Lantern
    const lantPos = [0, qDeckTopY + 0.36 * S, sternZ - L.sternD * 0.56 - 0.22 * S];
    makeStrutBetween('ship_lantern_bracket',
        [0, qDeckTopY + 0.24 * S, sternZ - L.sternD * 0.44],
        [0, lantPos[1] + 0.16 * S, lantPos[2]],
        0.028 * S, matIron, { parent: hullGroup, embed: 0.03 * S });
    const lantCapGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rLantern * 0.85, -0.10 * S], [L.rLantern * 1.10, 0.08 * S],
        [L.rLantern * 0.45, 0.18 * S], [0, 0.22 * S]
    ], 8);
    const lantCap = markNamedPart(makeMesh('ship_stern_lantern_frame', lantCapGeo, matBrass));
    lantCap.position.set(lantPos[0], lantPos[1], lantPos[2]);
    hullGroup.add(lantCap);
    lantCapGeo.dispose();
    const lantCore = makeMesh('ship_stern_lantern_glow', new THREE.SphereGeometry(L.rLantern * 0.72, 10, 8), matGlow, false);
    lantCore.position.set(lantPos[0], lantPos[1] - 0.02 * S, lantPos[2]);
    hullGroup.add(lantCore);

    // --- 4. Bow Forecastle, Bowsprit, Cargo Hatch & Deck Props ---
    const bowDeck = markNamedPart(makeMesh(
        'ship_forecastle_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.56, 0.34 * S, 1.05 * S, 0.06 * S, 2, 2.45, 0.84)),
        matWood
    ));
    bowDeck.position.set(0, L.hullH * 0.54, L.halfL * 0.56);
    hullGroup.add(bowDeck);

    const bowspritGeo = makeTaperedTube([
        [0, L.hullH * 0.54, L.halfL * 0.46],
        [0, L.hullH * 0.76, L.halfL * 0.96],
        [0, L.hullH * 0.96, L.halfL + 0.95 * S]
    ], [0.11 * S, 0.085 * S, 0.045 * S], 10, 8);
    const bowsprit = markNamedPart(makeMesh('ship_bowsprit_spar', bowspritGeo, matWoodDark));
    hullGroup.add(bowsprit);
    bowspritGeo.dispose();

    const figurehead = makeMesh('ship_bow_figurehead', makeSmoothBlob(0.18 * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.75, scaleY: 1.25, scaleZ: 1.15, seed: 42
    }), matBrass);
    figurehead.position.set(0, L.hullH * 0.44, L.halfL + 0.04 * S);
    hullGroup.add(figurehead);

    const cargoHatch = markNamedPart(makeMesh(
        'ship_cargo_hatch',
        makeRecessedPanel(0.76 * S, 0.16 * S, 0.82 * S, 0.08 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    cargoHatch.position.set(0, L.hullH * 0.52, 0.42 * S);
    hullGroup.add(cargoHatch);
    for (const gx of [-0.16 * S, 0, 0.16 * S]) {
        makeStrutBetween(`ship_hatch_bar_${Math.round((gx + S) * 100)}`,
            [gx, L.hullH * 0.55, 0.10 * S], [gx, L.hullH * 0.55, 0.74 * S],
            0.022 * S, matIron, { parent: hullGroup, embed: 0.02 * S });
    }

    // Barnacle-encrusted Deck Chest & Half-Buried Barrel
    const deckChest = markNamedPart(makeMesh(
        'ship_deck_chest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.34 * S, 0.34 * S, 0.05 * S, 2, 2.4)),
        matWoodDark
    ));
    deckChest.position.set(-0.32 * S, L.hullH * 0.64, -0.34 * S);
    deckChest.rotation.y = 0.42;
    hullGroup.add(deckChest);
    const chestClasp = makeMesh('ship_chest_clasp', makeRoundedBox(0.12 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
    chestClasp.position.set(-0.24 * S, L.hullH * 0.65, -0.18 * S);
    chestClasp.rotation.y = 0.42;
    hullGroup.add(chestClasp);

    const barrelGeo = makeLatheProfile([
        [0, -0.22 * S], [0.15 * S, -0.22 * S], [0.19 * S, 0], [0.15 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);
    const seabedBarrel = makeMesh('seabed_sunken_barrel', barrelGeo, matWood);
    seabedBarrel.position.set(-1.12 * S, L.plinthH + 0.12 * S, 1.38 * S);
    seabedBarrel.rotation.set(0.55, 0.42, 0.85);
    animGroup.add(seabedBarrel);
    barrelGeo.dispose();

    // Heavy Iron Anchor on Seabed + Chain to Bow
    const anchorPos = [-1.05 * S, L.plinthH + 0.16 * S, L.halfL * 0.76];
    const anchorShank = markNamedPart(makeMesh('ship_anchor_shank', makeRoundedBox(0.09 * S, 0.68 * S, 0.09 * S, 0.02 * S, 1, 2.5), matIron));
    anchorShank.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
    anchorShank.rotation.set(0.95, 0.35, -0.45);
    animGroup.add(anchorShank);
    const anchorFlukeGeo = makeTaperedTube([
        [anchorPos[0] - 0.34 * S, anchorPos[1] + 0.06 * S, anchorPos[2] + 0.26 * S],
        [anchorPos[0], anchorPos[1] - 0.06 * S, anchorPos[2] + 0.14 * S],
        [anchorPos[0] + 0.30 * S, anchorPos[1] + 0.08 * S, anchorPos[2] + 0.24 * S]
    ], [0.03 * S, 0.075 * S, 0.03 * S], 10, 6);
    const anchorFlukes = makeMesh('ship_anchor_flukes', anchorFlukeGeo, matIron);
    animGroup.add(anchorFlukes);
    anchorFlukeGeo.dispose();
    makeStrutBetween('ship_anchor_chain',
        [anchorPos[0] + 0.06 * S, anchorPos[1] + 0.18 * S, anchorPos[2] - 0.14 * S],
        [-0.54 * S, L.plinthH + 0.88 * S, L.halfL * 0.56],
        0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });

    // --- 5. Structure Toggle: Snapped Main Mast, Tattered Sail & Bioluminescent Coral Reef ---
    if (hasCoralAndMast) {
        const mastBaseY = L.hullH * 0.44;
        const mastZ = -0.06 * S;
        const mainMastGeo = makeTaperedTube([
            [0, mastBaseY - 0.10 * S, mastZ],
            [0, mastBaseY + L.mastH * 0.55, mastZ - 0.04 * S],
            [0.06 * S, mastBaseY + L.mastH, mastZ - 0.08 * S]
        ], [L.rMast, L.rMast * 0.82, L.rMast * 0.56], 10, 8);
        const mainMast = markNamedPart(makeMesh('ship_main_mast', mainMastGeo, matWoodDark));
        hullGroup.add(mainMast);
        mainMastGeo.dispose();

        const splinterGeo = makeTaperedTube([
            [0.04 * S, mastBaseY + L.mastH - 0.18 * S, mastZ - 0.07 * S],
            [0.52 * S, mastBaseY + L.mastH + 0.28 * S, mastZ + 0.12 * S],
            [0.98 * S, mastBaseY + L.mastH + 0.08 * S, mastZ + 0.34 * S]
        ], [L.rMast * 0.52, L.rMast * 0.36, L.rMast * 0.16], 8, 6);
        const mastSplinter = markNamedPart(makeMesh('ship_snapped_mast_top', splinterGeo, matWood));
        hullGroup.add(mastSplinter);
        splinterGeo.dispose();

        // Crow's Nest (Closed Watertight Lathe)
        const nestY = mastBaseY + L.mastH * 0.68;
        const nestGeo = makeLatheProfile([
            [0, -0.14 * S], [0.24 * S, -0.12 * S], [0.34 * S, 0.04 * S],
            [0.36 * S, 0.24 * S], [0.28 * S, 0.24 * S], [0, 0.10 * S]
        ], 10);
        const crowsNest = markNamedPart(makeMesh('ship_crows_nest', nestGeo, matWood));
        crowsNest.position.set(0.02 * S, nestY, mastZ - 0.05 * S);
        hullGroup.add(crowsNest);
        nestGeo.dispose();

        // Tilted Yardarm + Tattered Sail + Rigging Stays
        const yardY = mastBaseY + L.mastH * 0.52;
        const yardArm = markNamedPart(makeMesh(
            'ship_main_yardarm',
            makeRoundedBox(2.25 * S, 0.10 * S, 0.10 * S, 0.03 * S, 2, 2.5),
            matWoodDark
        ));
        yardArm.position.set(0, yardY, mastZ + 0.10 * S);
        yardArm.rotation.z = -0.22;
        hullGroup.add(yardArm);

        const sailGeo = makeSubdividedSheet(1.92 * S, 1.18 * S, 0.025 * S, {
            segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.22 * S, pleatAmp: 0.045 * S, pleatCount: 4, centered: false
        });
        const tatteredSail = markNamedPart(makeMesh('ship_tattered_sail', sailGeo, matSail));
        tatteredSail.receiveShadow = false;
        tatteredSail.position.set(0, yardY - 0.02 * S, mastZ + 0.14 * S);
        tatteredSail.rotation.z = -0.22;
        hullGroup.add(tatteredSail);
        sailGeo.dispose();

        makeStrutBetween('ship_rigging_stay_f',
            [0.02 * S, nestY, mastZ - 0.02 * S],
            [0, L.hullH * 0.74, L.halfL * 0.90],
            0.018 * S, matIron, { parent: hullGroup, embed: 0.03 * S });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`ship_rigging_shroud_${sx > 0 ? 'l' : 'r'}`,
                [0.02 * S, nestY - 0.04 * S, mastZ - 0.04 * S],
                [sx * (L.beamW * 0.44), L.hullH * 0.58, mastZ - 0.22 * S],
                0.016 * S, matIron, { parent: hullGroup, embed: 0.03 * S });
        }

        // Porous Branching Coral Arch & Bioluminescent Coral Clusters
        const coralArchGeo = makeImplicitBlob([
            { op: 'add', pos: [-0.36 * S, 0.18 * S, 0], r: 0.28 * S },
            { op: 'add', pos: [-0.22 * S, 0.56 * S, 0.04 * S], r: 0.24 * S },
            { op: 'add', pos: [0.16 * S, 0.62 * S, -0.04 * S], r: 0.24 * S },
            { op: 'add', pos: [0.38 * S, 0.22 * S, 0.06 * S], r: 0.28 * S },
            { op: 'sub', pos: [0, 0.24 * S, 0], r: 0.24 * S }
        ], { resolution: 16, blend: 0.16 * S, noiseAmp: 0.02, seed: 51 });
        const coralArch = markNamedPart(makeMesh('underwater_coral_cluster', coralArchGeo, matCoral));
        coralArch.position.set(L.plinthW * 0.28, L.plinthH - 0.02 * S, -L.halfL * 0.34);
        coralArch.rotation.y = -0.45;
        animGroup.add(coralArch);
        coralArchGeo.dispose();

        const polypGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: 63 });
        const bulbGeo = new THREE.SphereGeometry(0.068 * S, 8, 6);
        for (const [ci, cx, cy, cz, useAlt] of [
            [1, L.plinthW * 0.30, L.plinthH + 0.52 * S, L.halfL * 0.34, false],
            [2, -L.plinthW * 0.32, L.plinthH + 0.44 * S, -L.halfL * 0.32, true],
            [3, L.plinthW * 0.22, L.plinthH + 0.18 * S, L.halfL * 0.72, true],
            [4, -L.plinthW * 0.24, L.plinthH + 0.16 * S, -L.halfL * 0.76, false]
        ]) {
            const cMesh = makeMesh(`seabed_coral_polyp_${ci}`, polypGeo, useAlt ? matCoralAlt : matCoral);
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(cMesh);

            const bulb = makeMesh(`biolum_coral_bulb_${ci}`, bulbGeo, matGlow, false);
            bulb.position.set(cx, cy + 0.17 * S, cz);
            animGroup.add(bulb);
        }
        polypGeo.dispose(); bulbGeo.dispose();

        // Swaying Seabed Kelp Fronds
        for (const [ki, kx, kz, kh] of [
            [1, L.plinthW * 0.34, L.halfL * 0.14, 1.35 * S],
            [2, L.plinthW * 0.26, -L.halfL * 0.62, 1.15 * S],
            [3, -L.plinthW * 0.34, 0.22 * S, 1.25 * S]
        ]) {
            const kelpGeo = makeTaperedTube([
                [kx, L.plinthH - 0.04 * S, kz],
                [kx + 0.12 * S, L.plinthH + kh * 0.45, kz + 0.06 * S],
                [kx - 0.08 * S, L.plinthH + kh, kz - 0.05 * S]
            ], [0.065 * S, 0.055 * S, 0.020 * S], 10, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1] });
            const kelp = makeMesh(`seabed_kelp_frond_${ki}`, kelpGeo, matKelp);
            animGroup.add(kelp);
            kelpGeo.dispose();
        }
    }

    // --- 6. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', hullGroup, [0, qDeckTopY + 0.08 * S, sternZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', hullGroup, [0.18 * S, L.hullH * 0.54, -0.30 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(plinth, { name: 'col_seabed_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(hullGroup, { name: 'col_sunken_ship_hull', type: 'box', parentNode: hullGroup, layer: 'architecture' });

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