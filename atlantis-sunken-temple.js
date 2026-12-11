// Asset: atlantis_sunken_temple | Pack: underwater | OpenPoly3D V1.0 Recipe
// Monumental sunken Atlantean temple diorama with fluted columns, recessed sanctum, coral reef, and glowing crystal altar.
// Rig: static_diorama | Archetype: nature_structure | Scale: 1:1 meters

export const meta = {
    id: 'atlantis_sunken_temple',
    name: 'Atlantis Sunken Temple',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'underwater_ruin'],
    sceneTags: ['atlantis', 'temple', 'sunken', 'underwater', 'ruin', 'coral', 'greco_roman', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_teal', options: ['abyssal_teal', 'coral_ivory', 'deep_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        templeWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        ruinState: { type: 'select', group: 'structure', default: 'sunken_ruin', options: ['sunken_ruin', 'intact_sanctum'] },
        hasCoralAndCrystal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Sunken Ruin',
            values: { colorway: 'abyssal_teal', accentColor: '', templeWidth: 4.8, ruinState: 'sunken_ruin', hasCoralAndCrystal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Coral Shrine',
            values: { colorway: 'coral_ivory', accentColor: '', templeWidth: 4.2, ruinState: 'sunken_ruin', hasCoralAndCrystal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Intact Sanctum',
            values: { colorway: 'coral_ivory', accentColor: '', templeWidth: 5.4, ruinState: 'intact_sanctum', hasCoralAndCrystal: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Depths',
            values: { colorway: 'deep_obsidian', accentColor: '#00E5FF', templeWidth: 4.8, ruinState: 'sunken_ruin', hasCoralAndCrystal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Restored Teal Pavilion',
            values: { colorway: 'abyssal_teal', accentColor: '#FF3B6B', templeWidth: 4.5, ruinState: 'intact_sanctum', hasCoralAndCrystal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['atlantis_trident_pedestal', 'atlantis_guardian_golem', 'glowing_abyssal_coral_arch', 'sunken_amphora_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_teal', 'coral_ivory', 'deep_obsidian'], 'abyssal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const templeWidth = clamp(options.templeWidth, 4.2, 5.4, 4.8);
    const ruinState = pick(options.ruinState, ['sunken_ruin', 'intact_sanctum'], 'sunken_ruin');
    const hasCoralAndCrystal = options.hasCoralAndCrystal !== undefined ? Boolean(options.hasCoralAndCrystal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, templeWidth, ruinState, hasCoralAndCrystal, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_teal: {
            stone: '#7FA3A8',
            stoneDark: '#4D6B73',
            sand: '#C9B48B',
            bronze: '#C99B4E',
            coral: '#E86A7A',
            moss: '#2F7D6B',
            glow: '#00E5FF'
        },
        coral_ivory: {
            stone: '#DFD9C8',
            stoneDark: '#8F8D82',
            sand: '#E2C68D',
            bronze: '#D4A24C',
            coral: '#F0785A',
            moss: '#3E8E6E',
            glow: '#40F0E0'
        },
        deep_obsidian: {
            stone: '#424E5E',
            stoneDark: '#262E3A',
            sand: '#6E747A',
            bronze: '#B8965A',
            coral: '#C94A82',
            moss: '#285E63',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isRuin = ruinState === 'sunken_ruin';

    const L = strictLayout({
        S,
        plinthW: (templeWidth + 1.8) * S,
        plinthH: 0.32 * S,
        plinthD: 6.2 * S,
        tier1W: (templeWidth + 0.65) * S,
        tier1H: 0.28 * S,
        tier1D: 4.95 * S,
        tier2W: templeWidth * S,
        tier2H: 0.28 * S,
        tier2D: 4.35 * S,
        colH: 2.55 * S,
        rColBase: 0.24 * S,
        rColTop: 0.19 * S,
        entabH: 0.44 * S,
        pedimentH: 0.92 * S,
        cellaW: (templeWidth * 0.56) * S,
        cellaH: 2.38 * S,
        cellaD: 1.55 * S,
        altarR: 0.66 * S,
        altarH: 0.52 * S,
        stepW: 1.85 * S
    });

    const matSand = makeMat('mat_atl_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_atl_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_atl_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matBronze = makeMat('mat_atl_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCoral = makeMat('mat_atl_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.50, metalness: 0.04
    });
    const matMoss = makeMat('mat_atl_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.72, metalness: 0.03
    });
    const matGlow = makeMat('mat_atl_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_atl_sand) matByName.mat_atl_sand.color.set(p.sand);
        if (matByName.mat_atl_stone) matByName.mat_atl_stone.color.set(p.stone);
        if (matByName.mat_atl_stone_dark) matByName.mat_atl_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_atl_bronze) matByName.mat_atl_bronze.color.set(p.bronze);
        if (matByName.mat_atl_coral) matByName.mat_atl_coral.color.set(p.coral);
        if (matByName.mat_atl_moss) matByName.mat_atl_moss.color.set(p.moss);
        if (matByName.mat_atl_crystal) {
            matByName.mat_atl_crystal.color.set(g);
            setDayEmissive(matByName.mat_atl_crystal, g, 0.38);
            setNightEmissive(matByName.mat_atl_crystal, g, 1.55);
        }
    });

    // 1. Seabed Plinth & Stepped Crepidoma (non-overlapping stepped tiers)
    const seabedPlinth = markNamedPart(makeMesh(
        'atlantis_seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35, 0.96),
        matSand
    ));
    seabedPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(seabedPlinth);

    const tier1BaseY = L.plinthH - 0.02 * S;
    const tier1 = markNamedPart(makeMesh(
        'atlantis_stereobate_tier1',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier1W, L.tier1H, L.tier1D, 0.06 * S, 2, 2.5)),
        matStoneDark
    ));
    tier1.position.set(0, tier1BaseY + L.tier1H * 0.5, -0.18 * S);
    animGroup.add(tier1);

    const tier2BaseY = tier1BaseY + L.tier1H - 0.015 * S;
    const tier2 = markNamedPart(makeMesh(
        'atlantis_stylobate_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.06 * S, 2, 2.5)),
        matStone
    ));
    tier2.position.set(0, tier2BaseY + L.tier2H * 0.5, -0.18 * S);
    animGroup.add(tier2);

    const deckY = tier2BaseY + L.tier2H;

    // Front grand steps & flanking cheek walls
    const stepFrontZ = -0.18 * S + L.tier1D * 0.5;
    for (let si = 0; si < 3; si++) {
        const sH = (L.tier1H + L.tier2H) * ((3 - si) / 3);
        const sD = 0.34 * S;
        const stepMesh = makeMesh(
            `atlantis_front_step_${si + 1}`,
            makeRoundedBox(L.stepW - si * 0.04 * S, sH, sD, 0.03 * S, 1, 2.5),
            si % 2 === 0 ? matStone : matStoneDark
        );
        stepMesh.position.set(0, tier1BaseY + sH * 0.5, stepFrontZ + si * 0.28 * S + 0.06 * S);
        animGroup.add(stepMesh);
    }

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.64 * S, 0.96 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`atlantis_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
        cheek.position.set(sx * (L.stepW * 0.5 + 0.16 * S), tier1BaseY + 0.30 * S, stepFrontZ + 0.34 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Hero Asymmetric Left Stele on Stair Cheek
    const steleBase = makeMesh('atlantis_stele_plinth', makeRoundedBox(0.42 * S, 0.18 * S, 0.42 * S, 0.03 * S, 1, 2.5), matBronze);
    steleBase.position.set(L.stepW * 0.5 + 0.16 * S, tier1BaseY + 0.66 * S, stepFrontZ + 0.48 * S);
    const steleBody = markNamedPart(makeMesh('atlantis_trident_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.88 * S, 0.18 * S, 0.04 * S, 2, 2.5, 0.86)), matStone));
    steleBody.position.set(L.stepW * 0.5 + 0.16 * S, tier1BaseY + 1.14 * S, stepFrontZ + 0.48 * S);
    steleBody.rotation.z = 0.04;
    animGroup.add(steleBase, steleBody);

    // 2. Rear Inner Sanctum Wall & Recessed Alcoves (Front + Back 3/4 polish)
    const cellaZ = -0.18 * S - L.tier2D * 0.5 + L.cellaD * 0.5 + 0.38 * S;
    const cellaMesh = markNamedPart(makeMesh(
        'atlantis_sanctum_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cellaW, L.cellaH, L.cellaD, 0.08 * S, 2, 2.45, 0.94)),
        matStone
    ));
    cellaMesh.position.set(0, deckY + L.cellaH * 0.5 - 0.02 * S, cellaZ);
    animGroup.add(cellaMesh);

    const cellaCrown = makeMesh(
        'atlantis_sanctum_cornice',
        makeRoundedBox(L.cellaW + 0.18 * S, 0.22 * S, L.cellaD + 0.18 * S, 0.04 * S, 1, 2.5),
        matBronze
    );
    cellaCrown.position.set(0, deckY + L.cellaH - 0.04 * S, cellaZ);
    animGroup.add(cellaCrown);

    const frontAlcove = markNamedPart(makeMesh(
        'atlantis_sanctum_alcove_f',
        makeRecessedPanel(1.38 * S, 1.72 * S, 0.28 * S, 0.16 * S, 0.18 * S, 0.03 * S),
        matStoneDark
    ));
    frontAlcove.position.set(0, deckY + 0.90 * S, cellaZ + L.cellaD * 0.5 + 0.04 * S);
    animGroup.add(frontAlcove);

    const backAlcove = markNamedPart(makeMesh(
        'atlantis_sanctum_alcove_b',
        makeRecessedPanel(1.32 * S, 1.48 * S, 0.24 * S, 0.16 * S, 0.14 * S, 0.03 * S),
        matStoneDark
    ));
    backAlcove.position.set(0, deckY + 0.88 * S, cellaZ - L.cellaD * 0.5 - 0.04 * S);
    backAlcove.rotation.y = Math.PI;
    animGroup.add(backAlcove);

    // Carved 512px Atlantean Emblem Decals (Front & Back)
    const motifMat = makeCanvasDecal('mat_atl_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.24, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('atlantis_sanctum_emblem_f', frontAlcove, motifMat, [0.88 * S, 0.88 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.010 * S, parent: animGroup
    });
    mountSurfaceDecal('atlantis_sanctum_emblem_b', backAlcove, motifMat, [0.82 * S, 0.82 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 3. Fluted Perimeter Columns (6 columns: 3 left, 3 right)
    const makeColumnGeo = (hVal, isBroken) => {
        const rB = L.rColBase;
        const rT = L.rColTop;
        const pts = [
            [0, 0],
            [rB * 1.24, 0],
            [rB * 1.24, 0.12 * S],
            [rB * 1.06, 0.18 * S],
            [rB * 0.98, 0.24 * S],
            [rB * 0.92, hVal * 0.55]
        ];
        if (isBroken) {
            pts.push([rT * 1.02, hVal - 0.06 * S], [rT * 0.86, hVal], [0, hVal]);
        } else {
            pts.push(
                [rT * 0.96, hVal - 0.26 * S],
                [rT * 1.08, hVal - 0.20 * S],
                [rT * 1.28, hVal - 0.08 * S],
                [rT * 1.28, hVal],
                [0, hVal]
            );
        }
        return bakeConvexEdgeHighlight(makeLatheProfile(pts, 12, null, 28));
    };

    const fullColGeo = makeColumnGeo(L.colH, false);
    const brokenTallGeo = makeColumnGeo(L.colH * 0.60, true);
    const brokenShortGeo = makeColumnGeo(L.colH * 0.42, true);
    const plinthPadGeo = makeRoundedBox(L.rColBase * 2.55, 0.12 * S, L.rColBase * 2.55, 0.025 * S, 1, 2.5);
    const abacusGeo = makeRoundedBox(L.rColTop * 2.95, 0.14 * S, L.rColTop * 2.95, 0.025 * S, 1, 2.5);
    const ringGeo = new THREE.TorusGeometry(L.rColTop * 1.04, 0.032 * S, 8, 16);

    const colX = L.tier2W * 0.5 - 0.42 * S;
    const colZs = [
        -0.18 * S + L.tier2D * 0.5 - 0.44 * S,
        -0.18 * S,
        -0.18 * S - L.tier2D * 0.5 + 0.44 * S
    ];

    const colSpecs = [
        { id: 'fl', x: colX, z: colZs[0], state: 'full' },
        { id: 'ml', x: colX, z: colZs[1], state: 'full' },
        { id: 'bl', x: colX, z: colZs[2], state: isRuin ? 'broken_short' : 'full' },
        { id: 'fr', x: -colX, z: colZs[0], state: isRuin ? 'broken_tall' : 'full' },
        { id: 'mr', x: -colX, z: colZs[1], state: 'full' },
        { id: 'br', x: -colX, z: colZs[2], state: 'full' }
    ];

    for (const c of colSpecs) {
        const pad = makeMesh(`atlantis_col_pad_${c.id}`, plinthPadGeo, matStoneDark);
        pad.position.set(c.x, deckY + 0.04 * S, c.z);
        animGroup.add(pad);

        const geo = c.state === 'full' ? fullColGeo : (c.state === 'broken_tall' ? brokenTallGeo : brokenShortGeo);
        const colMesh = markNamedPart(makeMesh(`atlantis_col_${c.id}`, geo, matStone));
        colMesh.position.set(c.x, deckY + 0.08 * S, c.z);
        animGroup.add(colMesh);

        if (c.state === 'full') {
            const abacus = makeMesh(`atlantis_col_abacus_${c.id}`, abacusGeo, matStoneDark);
            abacus.position.set(c.x, deckY + 0.08 * S + L.colH + 0.05 * S, c.z);
            const neckRing = makeMesh(`atlantis_col_ring_${c.id}`, ringGeo, matBronze);
            neckRing.rotation.x = Math.PI * 0.5;
            neckRing.position.set(c.x, deckY + 0.08 * S + L.colH - 0.24 * S, c.z);
            animGroup.add(abacus, neckRing);
        } else {
            const hTop = c.state === 'broken_tall' ? L.colH * 0.60 : L.colH * 0.42;
            const capShard = makeMesh(
                `atlantis_col_fracture_${c.id}`,
                makeFaceted(makeSmoothBlob(L.rColTop * 0.92, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: c.x > 0 ? 11 : 23 })),
                matStoneDark
            );
            capShard.position.set(c.x, deckY + 0.08 * S + hTop - 0.02 * S, c.z);
            animGroup.add(capShard);
        }
    }
    fullColGeo.dispose(); brokenTallGeo.dispose(); brokenShortGeo.dispose();
    plinthPadGeo.dispose(); abacusGeo.dispose(); ringGeo.dispose();

    // 4. Entablature, Architrave Beams & Sculpted Pediment
    const beamBaseY = deckY + 0.08 * S + L.colH + 0.10 * S;
    const beamLenZ = L.tier2D - 0.36 * S;
    const beamLenX = L.tier2W - 0.36 * S;

    if (!isRuin) {
        // Intact full peripteral entablature + roof + twin pediments
        const entab = markNamedPart(makeMesh(
            'atlantis_entablature_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(beamLenX, L.entabH, beamLenZ, 0.05 * S, 2, 2.5)),
            matStone
        ));
        entab.position.set(0, beamBaseY + L.entabH * 0.5, -0.18 * S);
        animGroup.add(entab);

        const friezeBand = makeMesh(
            'atlantis_frieze_band',
            makeRoundedBox(beamLenX + 0.10 * S, 0.14 * S, beamLenZ + 0.10 * S, 0.03 * S, 1, 2.5),
            matBronze
        );
        friezeBand.position.set(0, beamBaseY + L.entabH * 0.5, -0.18 * S);
        animGroup.add(friezeBand);

        const pedHalfW = beamLenX * 0.5 + 0.14 * S;
        const pedPts = [[-pedHalfW, 0], [0, L.pedimentH], [pedHalfW, 0]];
        const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, beamLenZ + 0.24 * S, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S }));
        const pediment = markNamedPart(makeMesh('atlantis_pediment_roof', pedGeo, matStoneDark));
        pediment.position.set(0, beamBaseY + L.entabH - 0.02 * S, -0.18 * S);
        animGroup.add(pediment);
        pedGeo.dispose();

        const crestFinial = makeMesh('atlantis_roof_acroterion', makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 0)), matBronze);
        crestFinial.scale.set(0.85, 1.35, 0.85);
        crestFinial.position.set(0, beamBaseY + L.entabH + L.pedimentH + 0.18 * S, -0.18 * S + beamLenZ * 0.5);
        animGroup.add(crestFinial);
    } else {
        // Sunken Ruin: Left architrave span + Rear-right beam + Partial breached pediment
        const leftBeam = markNamedPart(makeMesh(
            'atlantis_architrave_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.entabH, beamLenZ * 0.62, 0.05 * S, 2, 2.5)),
            matStone
        ));
        leftBeam.position.set(colX, beamBaseY + L.entabH * 0.5, -0.18 * S + beamLenZ * 0.18);
        animGroup.add(leftBeam);

        const rightRearBeam = markNamedPart(makeMesh(
            'atlantis_architrave_r',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.entabH, beamLenZ * 0.62, 0.05 * S, 2, 2.5)),
            matStone
        ));
        rightRearBeam.position.set(-colX, beamBaseY + L.entabH * 0.5, -0.18 * S - beamLenZ * 0.18);
        animGroup.add(rightRearBeam);

        const rearCrossBeam = makeMesh(
            'atlantis_architrave_rear',
            bakeConvexEdgeHighlight(makeRoundedBox(beamLenX * 0.64, L.entabH * 0.92, 0.56 * S, 0.05 * S, 2, 2.5)),
            matStoneDark
        );
        rearCrossBeam.position.set(-beamLenX * 0.16, beamBaseY + L.entabH * 0.46, colZs[2]);
        animGroup.add(rearCrossBeam);

        // Breached front-left pediment corner perched on front-left & mid-left columns
        const partialPedPts = [[-0.25 * S, 0], [colX + 0.36 * S, 0], [0.22 * S, L.pedimentH * 0.84]];
        const partialPedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(partialPedPts, 0.52 * S, 0.04 * S, { axis: 'z', cornerRadius: 0.03 * S }));
        const partialPed = markNamedPart(makeMesh('atlantis_broken_pediment', partialPedGeo, matStoneDark));
        partialPed.position.set(0, beamBaseY + L.entabH - 0.03 * S, colZs[0]);
        animGroup.add(partialPed);
        partialPedGeo.dispose();

        // Bronze trim strip along left beam
        const trimStrip = makeMesh('atlantis_beam_bronze_trim', makeRoundedBox(0.62 * S, 0.11 * S, beamLenZ * 0.58, 0.02 * S, 1, 2.5), matBronze);
        trimStrip.position.set(colX, beamBaseY + L.entabH * 0.5, -0.18 * S + beamLenZ * 0.18);
        animGroup.add(trimStrip);

        // Fallen column drum resting on right-front seabed (clamped strictly inside plinth)
        const fallenDrum = markNamedPart(makeMesh(
            'atlantis_fallen_column_drum',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [L.rColTop * 1.05, 0], [L.rColBase * 0.96, 1.05 * S], [0, 1.05 * S]
            ], 12, null, 28)),
            matStone
        ));
        fallenDrum.rotation.set(Math.PI * 0.5, 0.32, -0.18);
        fallenDrum.position.set(-colX - 0.18 * S, L.plinthH + L.rColBase * 0.72, stepFrontZ + 0.18 * S);
        animGroup.add(fallenDrum);
    }

    // 5. Central Atlantean Altar & Energy Crystal Core
    const altarBaseGeo = makeLatheProfile([
        [0, 0],
        [L.altarR * 1.15, 0],
        [L.altarR * 1.12, 0.12 * S],
        [L.altarR * 0.86, 0.22 * S],
        [L.altarR * 0.96, L.altarH - 0.08 * S],
        [L.altarR * 1.04, L.altarH],
        [0, L.altarH]
    ], 16, null, 28);
    const altarBase = markNamedPart(makeMesh('atlantis_central_altar', bakeConvexEdgeHighlight(altarBaseGeo), matStoneDark));
    altarBase.position.set(0, deckY - 0.02 * S, 0.18 * S);
    animGroup.add(altarBase);
    altarBaseGeo.dispose();

    const altarRing = makeMesh('atlantis_altar_bronze_ring', new THREE.TorusGeometry(L.altarR * 0.98, 0.045 * S, 8, 20), matBronze);
    altarRing.rotation.x = Math.PI * 0.5;
    altarRing.position.set(0, deckY + L.altarH - 0.04 * S, 0.18 * S);
    animGroup.add(altarRing);

    if (hasCoralAndCrystal) {
        // Central Faceted Atlantean Crystal & 4-Prong Orichalcum Cradle
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.42 * S, 0)));
        const crystal = markNamedPart(makeMesh('atlantis_power_crystal', crystalGeo, matGlow, false));
        crystal.scale.set(0.76, 1.85, 0.76);
        crystal.position.set(0, deckY + L.altarH + 0.68 * S, 0.18 * S);
        animGroup.add(crystal);
        crystalGeo.dispose();

        const prongGeo = makeRoundedBox(0.09 * S, 0.56 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (let pi = 0; pi < 4; pi++) {
            const ang = (pi / 4) * Math.PI * 2 + Math.PI * 0.25;
            const prong = makeMesh(`atlantis_crystal_prong_${pi + 1}`, prongGeo, matBronze);
            prong.position.set(Math.cos(ang) * 0.34 * S, deckY + L.altarH + 0.22 * S, 0.18 * S + Math.sin(ang) * 0.34 * S);
            prong.rotation.y = -ang;
            prong.rotation.z = -0.22;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        // Twin Front Bioluminescent Pearl Braziers (seated cleanly on stylobate corners)
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.12 * S, 0.52 * S], [0.28 * S, 0.72 * S], [0.24 * S, 0.78 * S], [0, 0.72 * S]
        ], 12, null, 28);
        const pearlGeo = new THREE.SphereGeometry(0.14 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const bx = sx * (L.stepW * 0.5 + 0.52 * S);
            const bz = colZs[0] + 0.10 * S;
            const brazier = markNamedPart(makeMesh(`atlantis_brazier_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matBronze));
            brazier.position.set(bx, deckY - 0.02 * S, bz);
            const pearl = makeMesh(`atlantis_brazier_pearl_${sx > 0 ? 'l' : 'r'}`, pearlGeo, matGlow, false);
            pearl.position.set(bx, deckY + 0.80 * S, bz);
            animGroup.add(brazier, pearl);
        }
        brazierGeo.dispose(); pearlGeo.dispose();

        // Organic Porous Coral Reef Formations (makeImplicitBlob) on Left-Rear & Right-Front Seabed
        const coralReefL = markNamedPart(makeMesh(
            'atlantis_coral_reef_l',
            makeImplicitBlob([
                { op: 'add', a: [0, 0, 0], b: [0.12 * S, 0.85 * S, 0.08 * S], r: [0.34 * S, 0.22 * S] },
                { op: 'add', a: [0.06 * S, 0.35 * S, 0.02 * S], b: [0.46 * S, 0.76 * S, -0.14 * S], r: [0.24 * S, 0.16 * S] },
                { op: 'add', a: [-0.08 * S, 0.22 * S, 0.08 * S], b: [-0.36 * S, 0.62 * S, 0.28 * S], r: [0.22 * S, 0.14 * S] },
                { op: 'sub', pos: [0.12 * S, 0.42 * S, 0.22 * S], r: 0.16 * S }
            ], { resolution: 14, blend: 0.16 * S, noiseAmp: 0.025, seed: 42 }),
            matCoral
        ));
        placeOnPlinth(coralReefL, seabedPlinth, { xRatio: 0.86, zRatio: -0.68, margin: 0.22 * S, embed: 0.06 * S });
        animGroup.add(coralReefL);

        const coralReefR = markNamedPart(makeMesh(
            'atlantis_coral_reef_r',
            makeImplicitBlob([
                { op: 'add', a: [0, 0, 0], b: [-0.14 * S, 0.68 * S, 0.10 * S], r: [0.28 * S, 0.18 * S] },
                { op: 'add', a: [-0.05 * S, 0.28 * S, 0], b: [-0.38 * S, 0.56 * S, -0.18 * S], r: [0.20 * S, 0.13 * S] },
                { op: 'sub', pos: [-0.10 * S, 0.32 * S, 0.18 * S], r: 0.13 * S }
            ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.025, seed: 77 }),
            matCoral
        ));
        placeOnPlinth(coralReefR, seabedPlinth, { xRatio: -0.84, zRatio: 0.72, margin: 0.20 * S, embed: 0.06 * S });
        animGroup.add(coralReefR);

        // Sea Moss & Bioluminescent Kelp Bulbs tucked around stone joints
        const mossGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
        const glowBulbGeo = new THREE.SphereGeometry(0.09 * S, 8, 6);
        const mossSpots = [
            [L.tier1W * 0.48, tier1BaseY + 0.14 * S, L.tier1D * 0.34],
            [-L.tier1W * 0.46, tier1BaseY + 0.14 * S, -L.tier1D * 0.38],
            [colX - 0.10 * S, deckY + 0.12 * S, colZs[2] - 0.12 * S],
            [-colX + 0.08 * S, deckY + 0.12 * S, colZs[0] + 0.08 * S]
        ];
        for (const [mi, [mx, my, mz]] of mossSpots.entries()) {
            const moss = makeMesh(`atlantis_sea_moss_${mi + 1}`, mossGeo, matMoss);
            moss.position.set(mx, my, mz);
            moss.rotation.y = rand() * Math.PI * 2;
            animGroup.add(moss);
            if (mi < 2) {
                const bulb = makeMesh(`atlantis_glow_bulb_${mi + 1}`, glowBulbGeo, matGlow, false);
                bulb.position.set(mx, my + 0.20 * S, mz);
                animGroup.add(bulb);
            }
        }
        mossGeo.dispose(); glowBulbGeo.dispose();
    }

    // Scattered Seabed Boulders (Always present for grounded diorama silhouette)
    const rockGeo = makeFaceted(makeSmoothBlob(0.32 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 19 }));
    const rockRatios = [
        [0.88, 0.78, 1.0],
        [-0.88, -0.78, 1.15],
        [0.42, -0.88, 0.85],
        [-0.48, -0.86, 0.92]
    ];
    for (const [ri, [rx, rz, rScale]] of rockRatios.entries()) {
        const rock = makeMesh(`atlantis_seabed_rock_${ri + 1}`, rockGeo, matStoneDark);
        rock.scale.setScalar(rScale);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        placeOnPlinth(rock, seabedPlinth, { xRatio: rx, zRatio: rz, margin: 0.14 * S, embed: 0.06 * S });
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckY, stepFrontZ + 0.85 * S], [0, 0, 0], { accepts: ['character_npc'] });
    const roofSocketY = isRuin ? (beamBaseY + L.entabH + L.pedimentH * 0.85) : (beamBaseY + L.entabH + L.pedimentH + 0.45 * S);
    addSocket('roof_mount', animGroup, [0, roofSocketY, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, deckY + L.altarH + 0.02 * S, 0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([seabedPlinth, tier1, tier2], { name: 'col_atlantis_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cellaMesh, altarBase], { name: 'col_atlantis_sanctum', type: 'box', parentNode: animGroup, layer: 'architecture' });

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