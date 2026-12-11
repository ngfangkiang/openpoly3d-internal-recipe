// Asset: roman_colosseum | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'roman_colosseum',
    name: 'Roman Colosseum Amphitheatre Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 20.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'colosseum', 'amphitheatre', 'roman', 'arena', 'city', 'architecture'],
    region: ['europe', 'mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'travertine_gold',
            options: ['travertine_gold', 'imperial_marble', 'sunset_terracotta']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        ruinBreak: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iconic Travertine Colosseum',
            values: {
                colorway: 'travertine_gold',
                accentColor: '',
                tierHeightRatio: 1.0,
                ruinBreak: true,
                hasFloodlights: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Heritage Arena',
            values: {
                colorway: 'sunset_terracotta',
                accentColor: '',
                tierHeightRatio: 0.92,
                ruinBreak: true,
                hasFloodlights: false,
                nightMode: false,
                scale: 0.95
            }
        },
        grand_max: {
            label: 'Imperial Restored Amphitheatre',
            values: {
                colorway: 'imperial_marble',
                accentColor: '',
                tierHeightRatio: 1.15,
                ruinBreak: false,
                hasFloodlights: true,
                nightMode: false,
                scale: 1.08
            }
        },
        night_or_state: {
            label: 'Illuminated Night Colosseum',
            values: {
                colorway: 'travertine_gold',
                accentColor: '#FF9E2C',
                tierHeightRatio: 1.05,
                ruinBreak: true,
                hasFloodlights: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Intact Marble Colosseum',
            values: {
                colorway: 'imperial_marble',
                accentColor: '#D4A24C',
                tierHeightRatio: 1.0,
                ruinBreak: false,
                hasFloodlights: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'triumphal_arch_monument',
        'roman_forum_colonnade',
        'city_plaza_fountain',
        'classical_obelisk_plaza'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        inferHeroMechVehicleRoleProfile
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'imperial_marble', 'sunset_terracotta'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierHeightRatio = clamp(options.tierHeightRatio, 0.9, 1.15, 1.0);
    const ruinBreak = options.ruinBreak !== undefined ? Boolean(options.ruinBreak) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        tierHeightRatio,
        ruinBreak,
        hasFloodlights,
        nightMode,
        scale: S
    });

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
        travertine_gold: {
            stone: '#DFD2B8',
            stoneInner: '#C9B89A',
            darkStone: '#5B544A',
            sand: '#D8BC88',
            trim: '#D4A24C',
            wood: '#8C5B34',
            cloth: '#B8343E',
            glow: '#FF9E2C'
        },
        imperial_marble: {
            stone: '#EDE8DF',
            stoneInner: '#D6CFC2',
            darkStone: '#4D525B',
            sand: '#E2C999',
            trim: '#D8AC54',
            wood: '#7A4E2B',
            cloth: '#9E2A3B',
            glow: '#FFB347'
        },
        sunset_terracotta: {
            stone: '#D6B18B',
            stoneInner: '#B88F6B',
            darkStone: '#4F423B',
            sand: '#DFBA7E',
            trim: '#C98A3E',
            wood: '#6E4427',
            cloth: '#A63A2E',
            glow: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayCount = 20;
    const L = strictLayout({
        S,
        bayCount,
        plinthH1: 0.90 * S,
        plinthH2: 0.90 * S,
        plinthTopY: 1.76 * S,
        rPlinth1X: 19.6 * S,
        rPlinth1Z: 16.4 * S,
        rPlinth2X: 18.4 * S,
        rPlinth2Z: 15.2 * S,
        rOuterX: 17.2 * S,
        rOuterZ: 14.0 * S,
        rInnerWallX: 14.6 * S,
        rInnerWallZ: 11.4 * S,
        rArenaX: 9.6 * S,
        rArenaZ: 7.0 * S,
        tier1H: 5.4 * S * tierHeightRatio,
        tier2H: 5.2 * S * tierHeightRatio,
        tier3H: 5.0 * S * tierHeightRatio,
        atticH: 5.0 * S * tierHeightRatio,
        mastH: 4.6 * S,
        pierW: 1.42 * S,
        pierD: 1.28 * S,
        wallThick: 1.05 * S,
        ruinBreak,
        hasFloodlights
    });

    const matStone = makeMat('mat_col_travertine', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.87,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matStoneInner = makeMat('mat_col_inner_stone', 'stone_mineral', {
        color: pal.stoneInner,
        roughness: 0.89,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matDark = makeMat('mat_col_basalt', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.04
    });
    const matSand = makeMat('mat_col_arena_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.92,
        metalness: 0.0
    });
    const matTrim = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_col_timber', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03
    });
    const matCloth = makeMat('mat_col_banner', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_col_uplight', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_travertine) matByName.mat_col_travertine.color.set(p.stone);
        if (matByName.mat_col_inner_stone) matByName.mat_col_inner_stone.color.set(p.stoneInner);
        if (matByName.mat_col_basalt) matByName.mat_col_basalt.color.set(p.darkStone);
        if (matByName.mat_col_arena_sand) matByName.mat_col_arena_sand.color.set(p.sand);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.trim);
        if (matByName.mat_col_timber) matByName.mat_col_timber.color.set(p.wood);
        if (matByName.mat_col_banner) matByName.mat_col_banner.color.set(p.cloth);
        if (matByName.mat_col_uplight) {
            matByName.mat_col_uplight.color.set(g);
            setDayEmissive(matByName.mat_col_uplight, g, 0.28);
            setNightEmissive(matByName.mat_col_uplight, g, 1.65);
        }
    });

    const makeEllipsePts = (rx, rz, segs = 32, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([rx * Math.cos(a), rz * Math.sin(a)]);
        }
        return pts;
    };

    const placeExtrudeAtBottomY = (mesh, yBottom) => {
        mesh.geometry.computeBoundingBox();
        const minY = mesh.geometry.boundingBox ? mesh.geometry.boundingBox.min.y : 0;
        mesh.position.y = yBottom - minY;
        return mesh;
    };

    const makeArchSpandrelGeo = (spanW, archClearH, topHeaderH, depthZ) => {
        const halfW = spanW * 0.5;
        const rArch = Math.min(halfW - 0.16 * S, archClearH);
        const totalH = archClearH + topHeaderH;
        const springY = Math.max(0.04 * S, archClearH - rArch);
        const pts = [
            [-halfW, 0],
            [-rArch, 0]
        ];
        const segs = 8;
        for (let i = 0; i <= segs; i++) {
            const ang = Math.PI - (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * rArch, springY + Math.sin(ang) * rArch]);
        }
        pts.push([rArch, 0], [halfW, 0], [halfW, totalH], [-halfW, totalH]);
        return makeBeveledExtrude(pts, depthZ, 0.05 * S, { axis: 'z', bevelSegments: 1 });
    };

    // 1. Stepped Elliptical Plinth & Ceremonial Piazza
    const plinth1Geo = makeBeveledExtrude(makeEllipsePts(L.rPlinth1X, L.rPlinth1Z, 32, false), L.plinthH1, 0.10 * S, {
        axis: 'y',
        bevelSegments: 1
    });
    const plinth1 = markNamedPart(makeMesh('colosseum_plinth_base', plinth1Geo, matDark));
    placeExtrudeAtBottomY(plinth1, 0);
    animGroup.add(plinth1);
    plinth1Geo.dispose();

    const plinth2Geo = makeBeveledExtrude(makeEllipsePts(L.rPlinth2X, L.rPlinth2Z, 32, false), L.plinthH2, 0.10 * S, {
        axis: 'y',
        bevelSegments: 1
    });
    const plinth2 = markNamedPart(makeMesh('colosseum_plinth_podium', plinth2Geo, matStoneInner));
    placeExtrudeAtBottomY(plinth2, L.plinthH1 - 0.04 * S);
    animGroup.add(plinth2);
    plinth2Geo.dispose();

    // 2. Arena Floor, Recessed Hypogeum Substructure & Half Timber Deck
    const arenaGeo = makeBeveledExtrude(makeEllipsePts(L.rArenaX, L.rArenaZ, 28, false), 0.32 * S, 0.04 * S, {
        axis: 'y',
        bevelSegments: 1
    });
    const arenaFloor = markNamedPart(makeMesh('colosseum_arena_floor', arenaGeo, matSand));
    placeExtrudeAtBottomY(arenaFloor, L.plinthTopY - 0.04 * S);
    animGroup.add(arenaFloor);
    arenaGeo.dispose();

    const arenaTopY = L.plinthTopY + 0.28 * S;

    // Asymmetric Hypogeum exposed corridors on -X half + timber stage planking on +X half
    const hypoPitGeo = makeRoundedBox(L.rArenaX * 0.84, 0.36 * S, L.rArenaZ * 1.15, 0.08 * S, 1, 2.4);
    const hypoPit = markNamedPart(makeMesh('colosseum_hypogeum_basin', hypoPitGeo, matDark));
    hypoPit.position.set(-L.rArenaX * 0.36, arenaTopY + 0.12 * S, 0);
    animGroup.add(hypoPit);
    hypoPitGeo.dispose();

    for (let hi = -2; hi <= 2; hi++) {
        const ribLen = L.rArenaX * (0.78 - Math.abs(hi) * 0.11);
        const ribGeo = makeRoundedBox(ribLen, 0.56 * S, 0.28 * S, 0.04 * S, 1, 2.4);
        const rib = makeMesh(`colosseum_hypogeum_wall_${hi + 3}`, ribGeo, matStoneInner);
        rib.position.set(-L.rArenaX * 0.36, arenaTopY + 0.24 * S, hi * 1.25 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const timberDeckGeo = makeRoundedBox(L.rArenaX * 0.78, 0.28 * S, L.rArenaZ * 1.18, 0.06 * S, 1, 2.4);
    const timberDeck = markNamedPart(makeMesh('colosseum_arena_timber_deck', timberDeckGeo, matWood));
    timberDeck.position.set(L.rArenaX * 0.34, arenaTopY + 0.10 * S, 0);
    animGroup.add(timberDeck);
    timberDeckGeo.dispose();

    // 3. Elliptical Cavea Tiered Seating Bowl (3 Stepped Concentric Hollow Rings)
    const caveaSpecs = [
        { name: 'colosseum_cavea_podium', rOutX: 11.4 * S, rOutZ: 8.6 * S, rInX: L.rArenaX - 0.15 * S, rInZ: L.rArenaZ - 0.15 * S, h: 2.35 * S, y0: L.plinthTopY - 0.02 * S, mat: matStone },
        { name: 'colosseum_cavea_lower', rOutX: 13.0 * S, rOutZ: 10.1 * S, rInX: 11.1 * S, rInZ: 8.35 * S, h: 4.55 * S * tierHeightRatio, y0: L.plinthTopY - 0.02 * S, mat: matStoneInner },
        { name: 'colosseum_cavea_upper', rOutX: L.rInnerWallX, rOutZ: L.rInnerWallZ, rInX: 12.75 * S, rInZ: 9.85 * S, h: 7.45 * S * tierHeightRatio, y0: L.plinthTopY - 0.02 * S, mat: matStone }
    ];
    for (const c of caveaSpecs) {
        const ringGeo = makeBeveledExtrude(makeEllipsePts(c.rOutX, c.rOutZ, 30, false), c.h, 0.08 * S, {
            axis: 'y',
            bevelSegments: 1,
            holes: [makeEllipsePts(c.rInX, c.rInZ, 28, true)]
        });
        const ringMesh = markNamedPart(makeMesh(c.name, ringGeo, c.mat));
        placeExtrudeAtBottomY(ringMesh, c.y0);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    // Inner Continuous Vaulted Ambulatory Wall (Always intact 360° behind the outer ruin break)
    const innerDrumH = (L.tier1H + L.tier2H + L.tier3H * 0.82);
    const innerDrumGeo = makeBeveledExtrude(
        makeEllipsePts(L.rInnerWallX + 0.55 * S, L.rInnerWallZ + 0.55 * S, 30, false),
        innerDrumH,
        0.08 * S,
        {
            axis: 'y',
            bevelSegments: 1,
            holes: [makeEllipsePts(L.rInnerWallX - 0.45 * S, L.rInnerWallZ - 0.45 * S, 28, true)]
        }
    );
    const innerDrum = markNamedPart(makeMesh('colosseum_inner_ambulatory_ring', innerDrumGeo, matStoneInner));
    placeExtrudeAtBottomY(innerDrum, L.plinthTopY - 0.02 * S);
    animGroup.add(innerDrum);
    innerDrumGeo.dispose();

    const innerCapGeo = makeBeveledExtrude(
        makeEllipsePts(L.rInnerWallX + 0.80 * S, L.rInnerWallZ + 0.80 * S, 30, false),
        0.48 * S,
        0.06 * S,
        {
            axis: 'y',
            bevelSegments: 1,
            holes: [makeEllipsePts(L.rInnerWallX - 0.62 * S, L.rInnerWallZ - 0.62 * S, 28, true)]
        }
    );
    const innerCap = makeMesh('colosseum_inner_ring_cornice', innerCapGeo, matStone);
    placeExtrudeAtBottomY(innerCap, L.plinthTopY + innerDrumH - 0.06 * S);
    animGroup.add(innerCap);
    innerCapGeo.dispose();

    // 4. Imperial Box (Pulvinar) overlooking the Arena on +Z
    const boxY = L.plinthTopY + 2.30 * S;
    const impDeckGeo = makeRoundedBox(4.4 * S, 0.55 * S, 2.2 * S, 0.08 * S, 1, 2.5);
    const impDeck = markNamedPart(makeMesh('colosseum_imperial_box_deck', impDeckGeo, matStone));
    impDeck.position.set(0, boxY, L.rArenaZ + 0.72 * S);
    animGroup.add(impDeck);
    impDeckGeo.dispose();

    const impCanopyGeo = makeRoundedBox(4.6 * S, 0.48 * S, 2.35 * S, 0.08 * S, 1, 2.5);
    const impCanopy = markNamedPart(makeMesh('colosseum_imperial_box_canopy', impCanopyGeo, matCloth));
    impCanopy.position.set(0, boxY + 2.35 * S, L.rArenaZ + 0.72 * S);
    animGroup.add(impCanopy);
    impCanopyGeo.dispose();

    const impColGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.22 * S, 0.22 * S], [0.16 * S, 0.30 * S],
        [0.14 * S, 1.95 * S], [0.22 * S, 2.08 * S], [0.24 * S, 2.22 * S], [0, 2.22 * S]
    ], 8);
    for (const sx of [-1.75 * S, -0.60 * S, 0.60 * S, 1.75 * S]) {
        const col = makeMesh(`colosseum_imperial_col_${sx > 0 ? 'l' : 'r'}_${Math.abs(sx).toFixed(1)}`, impColGeo, matTrim);
        col.position.set(sx, boxY + 0.20 * S, L.rArenaZ + 0.08 * S);
        animGroup.add(col);
    }
    impColGeo.dispose();

    // 5. Outer 4-Story Monumental Roman Arcade Facade + Iconic Ruin Cut
    const yTier1 = L.plinthTopY - 0.02 * S;
    const yTier2 = yTier1 + L.tier1H;
    const yTier3 = yTier2 + L.tier2H;
    const yAttic = yTier3 + L.tier3H;
    const yAtticTop = yAttic + L.atticH;

    // Helper: determines max intact story (1..4) per bay index for iconic stepped ruin silhouette
    // Bay 0 is centered at +Z front entry; ruin break opens the back-right/front-right outer wall asymmetrically
    const getBayMaxStory = (bayIdx) => {
        if (!L.ruinBreak) return 4;
        // Bays 11..17 form the iconic broken-down outer wall arc, with stepped buttress transitions at 10 and 18
        if (bayIdx >= 12 && bayIdx <= 16) return 2;
        if (bayIdx === 11 || bayIdx === 17) return 3;
        return 4;
    };

    // Molded horizontal entablature cornice rings for Stories 1 & 2 (full 360°)
    const makeCorniceRing = (name, rx, rz, thick, h, yBot, mat) => {
        const cGeo = makeBeveledExtrude(makeEllipsePts(rx + 0.32 * S, rz + 0.32 * S, 32, false), h, 0.07 * S, {
            axis: 'y',
            bevelSegments: 1,
            holes: [makeEllipsePts(rx - thick, rz - thick, 30, true)]
        });
        const cMesh = markNamedPart(makeMesh(name, cGeo, mat));
        placeExtrudeAtBottomY(cMesh, yBot);
        animGroup.add(cMesh);
        cGeo.dispose();
    };

    makeCorniceRing('colosseum_cornice_tier1', L.rOuterX, L.rOuterZ, 1.35 * S, 0.54 * S, yTier2 - 0.44 * S, matStone);
    makeCorniceRing('colosseum_cornice_tier2', L.rOuterX - 0.05 * S, L.rOuterZ - 0.05 * S, 1.32 * S, 0.52 * S, yTier3 - 0.42 * S, matStone);

    if (!L.ruinBreak) {
        makeCorniceRing('colosseum_cornice_tier3', L.rOuterX - 0.10 * S, L.rOuterZ - 0.10 * S, 1.28 * S, 0.50 * S, yAttic - 0.40 * S, matStone);
        makeCorniceRing('colosseum_cornice_attic_crown', L.rOuterX - 0.14 * S, L.rOuterZ - 0.14 * S, 1.24 * S, 0.62 * S, yAtticTop - 0.12 * S, matStone);
    }

    const rMast = 0.13 * S;
    const mastGeo = makeLatheProfile([
        [0, 0], [rMast * 1.35, 0], [rMast, 0.25 * S], [rMast * 0.78, L.mastH - 0.35 * S],
        [rMast * 1.45, L.mastH - 0.22 * S], [rMast * 0.45, L.mastH], [0, L.mastH]
    ], 7);
    const shieldGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.54 * S, 0.12 * S], [0.20 * S, 0.20 * S], [0, 0.22 * S]
    ], 10);
    shieldGeo.rotateX(Math.PI * 0.5);

    const uplightGeo = makeRoundedBox(0.46 * S, 0.28 * S, 0.36 * S, 0.05 * S, 1, 2.4);

    // Build all 20 radial piers & arched bays around the ellipse
    for (let i = 0; i < L.bayCount; i++) {
        const a0 = ((i - 0.5) / L.bayCount) * Math.PI * 2;
        const a1 = ((i + 0.5) / L.bayCount) * Math.PI * 2;
        const maxStory = getBayMaxStory(i);
        const prevMaxStory = getBayMaxStory((i - 1 + L.bayCount) % L.bayCount);
        const pierMaxStory = Math.max(maxStory, prevMaxStory);

        // Pier at angle a0
        const px = L.rOuterX * Math.sin(a0);
        const pz = L.rOuterZ * Math.cos(a0);
        const pNx = L.rOuterZ * Math.sin(a0);
        const pNz = L.rOuterX * Math.cos(a0);
        const pRotY = Math.atan2(pNx, pNz);

        const pierTotalH =
            (pierMaxStory >= 1 ? L.tier1H : 0) +
            (pierMaxStory >= 2 ? L.tier2H : 0) +
            (pierMaxStory >= 3 ? L.tier3H : 0);

        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, pierTotalH, L.pierD, 0.09 * S, 1, 2.45));
        const pier = makeMesh(`colosseum_pier_${i + 1}`, pierGeo, matStone);
        pier.position.set(px, yTier1 + pierTotalH * 0.5, pz);
        pier.rotation.y = pRotY;
        animGroup.add(pier);
        pierGeo.dispose();

        // Engaged classical half-column on outer face of each pier
        const engColGeo = makeRoundedBox(0.48 * S, pierTotalH - 0.24 * S, 0.42 * S, 0.14 * S, 1, 2.2);
        const engCol = makeMesh(`colosseum_pier_col_${i + 1}`, engColGeo, matStoneInner);
        const pNormLen = Math.hypot(pNx, pNz) || 1;
        engCol.position.set(
            px + (pNx / pNormLen) * (L.pierD * 0.46),
            yTier1 + pierTotalH * 0.5,
            pz + (pNz / pNormLen) * (L.pierD * 0.46)
        );
        engCol.rotation.y = pRotY;
        animGroup.add(engCol);
        engColGeo.dispose();

        // Bay chord geometry between a0 and a1
        const x0 = L.rOuterX * Math.sin(a0);
        const z0 = L.rOuterZ * Math.cos(a0);
        const x1 = L.rOuterX * Math.sin(a1);
        const z1 = L.rOuterZ * Math.cos(a1);
        const mx = (x0 + x1) * 0.5;
        const mz = (z0 + z1) * 0.5;
        const dx = x1 - x0;
        const dz = z1 - z0;
        const chordLen = Math.hypot(dx, dz);
        const bayRotY = Math.atan2(-dz, dx);
        const bNx = -dz / (chordLen || 1);
        const bNz = dx / (chordLen || 1);

        const archSpanW = Math.max(2.0 * S, chordLen - L.pierW + 0.26 * S);

        // Story 1, 2, 3 semicircular Roman arch spandrels
        const tierList = [
            { idx: 1, yBot: yTier1, h: L.tier1H, inset: 0.0 },
            { idx: 2, yBot: yTier2, h: L.tier2H, inset: 0.05 * S },
            { idx: 3, yBot: yTier3, h: L.tier3H, inset: 0.10 * S }
        ];
        for (const t of tierList) {
            if (t.idx > maxStory) continue;
            const archClearH = t.h * 0.36;
            const headerH = t.h * 0.22;
            const spGeo = makeArchSpandrelGeo(archSpanW, archClearH, headerH, L.wallThick - t.inset);
            const spMesh = makeMesh(`colosseum_arch_t${t.idx}_b${i + 1}`, spGeo, matStone);
            spMesh.position.set(
                mx - bNx * t.inset,
                t.yBot + t.h - (archClearH + headerH),
                mz - bNz * t.inset
            );
            spMesh.rotation.y = bayRotY;
            animGroup.add(spMesh);
            spGeo.dispose();
        }

        // Story 3 partial cornice block when ruinBreak is active
        if (L.ruinBreak && maxStory >= 3) {
            const c3Geo = makeRoundedBox(chordLen + 0.18 * S, 0.50 * S, L.pierD + 0.38 * S, 0.06 * S, 1, 2.4);
            const c3 = makeMesh(`colosseum_t3_cornice_b${i + 1}`, c3Geo, matStone);
            c3.position.set(mx - bNx * 0.08 * S, yAttic - 0.18 * S, mz - bNz * 0.08 * S);
            c3.rotation.y = bayRotY;
            animGroup.add(c3);
            c3Geo.dispose();
        }

        // Story 4 Attic Wall + Bronze Clipeus Shield + Velarium Awning Mast
        if (maxStory >= 4) {
            const atticW = chordLen + 0.08 * S;
            const atticGeo = bakeConvexEdgeHighlight(
                makeRecessedPanel(atticW, L.atticH, L.wallThick * 0.92, 0.65 * S, 0.22 * S, 0.06 * S)
            );
            const atticMesh = makeMesh(`colosseum_attic_bay_${i + 1}`, atticGeo, matStone);
            atticMesh.position.set(mx - bNx * 0.14 * S, yAttic + L.atticH * 0.5 - 0.04 * S, mz - bNz * 0.14 * S);
            atticMesh.rotation.y = bayRotY;
            animGroup.add(atticMesh);
            atticGeo.dispose();

            if (L.ruinBreak) {
                const capGeo = makeRoundedBox(chordLen + 0.22 * S, 0.58 * S, L.pierD + 0.32 * S, 0.07 * S, 1, 2.4);
                const capBlock = makeMesh(`colosseum_attic_crown_b${i + 1}`, capGeo, matStone);
                capBlock.position.set(mx - bNx * 0.14 * S, yAtticTop + 0.18 * S, mz - bNz * 0.14 * S);
                capBlock.rotation.y = bayRotY;
                animGroup.add(capBlock);
                capGeo.dispose();
            }

            // Alternating decorative bronze clipeus shield on attic facade
            if (i % 2 === 0) {
                const shield = makeMesh(`colosseum_attic_shield_${i + 1}`, shieldGeo, matTrim);
                shield.position.set(
                    mx + bNx * (L.wallThick * 0.42),
                    yAttic + L.atticH * 0.52,
                    mz + bNz * (L.wallThick * 0.42)
                );
                shield.rotation.y = bayRotY;
                animGroup.add(shield);
            }

            // Tall timber/bronze Velarium awning mast mounted on attic corbel
            const mast = makeMesh(`colosseum_velarium_mast_${i + 1}`, mastGeo, matWood);
            mast.position.set(
                mx + bNx * (L.wallThick * 0.36),
                yAtticTop - 1.15 * S,
                mz + bNz * (L.wallThick * 0.36)
            );
            animGroup.add(mast);
        }

        // Ground-tier warm architectural arch uplight (every other bay, <= 10% emissive area)
        if (i % 2 === 0) {
            const up = makeMesh(`colosseum_arch_uplight_${i + 1}`, uplightGeo, matGlow, false);
            up.position.set(mx - bNx * 0.15 * S, L.plinthTopY + 0.12 * S, mz - bNz * 0.15 * S);
            up.rotation.y = bayRotY;
            animGroup.add(up);
        }
    }
    mastGeo.dispose();
    shieldGeo.dispose();
    uplightGeo.dispose();

    // Iconic Triangular Brick Buttress (Stern & Valadier style) anchoring the ruin cut ends
    if (L.ruinBreak) {
        for (const [bIdx, bTag] of [[10, 'east'], [18, 'west']]) {
            const ba = ((bIdx + 0.5) / L.bayCount) * Math.PI * 2;
            const bx = (L.rOuterX + 0.25 * S) * Math.sin(ba);
            const bz = (L.rOuterZ + 0.25 * S) * Math.cos(ba);
            const bRotY = Math.atan2(L.rOuterZ * Math.sin(ba), L.rOuterX * Math.cos(ba));
            const butH = L.tier1H + L.tier2H + L.tier3H * 0.85;
            const butGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.55 * S, butH, 2.25 * S, 0.10 * S, 1, 2.4, 0.58));
            const buttress = markNamedPart(makeMesh(`colosseum_ruin_buttress_${bTag}`, butGeo, matStoneInner));
            buttress.position.set(bx, yTier1 + butH * 0.5, bz);
            buttress.rotation.y = bRotY;
            animGroup.add(buttress);
            butGeo.dispose();
        }
    }

    // 6. Grand Imperial Triumphal Entrance Portal (+Z) & 512px Roman Plaque
    const portalZ = L.rOuterZ + 0.85 * S;
    const portalFrame = markNamedPart(makeMesh(
        'colosseum_imperial_entry_portal',
        makeRecessedPanel(5.4 * S, 4.6 * S, 1.35 * S, 0.72 * S, 0.78 * S, 0.08 * S),
        matStone
    ));
    portalFrame.position.set(0, L.plinthTopY + 2.26 * S, portalZ);
    animGroup.add(portalFrame);

    const portalEntabGeo = makeRoundedBox(6.1 * S, 0.88 * S, 1.65 * S, 0.08 * S, 1, 2.5);
    const portalEntab = markNamedPart(makeMesh('colosseum_imperial_entry_entablature', portalEntabGeo, matStone));
    portalEntab.position.set(0, L.plinthTopY + 4.92 * S, portalZ + 0.06 * S);
    animGroup.add(portalEntab);
    portalEntabGeo.dispose();

    const pedPts = [[-3.15 * S, 0], [3.15 * S, 0], [0, 1.45 * S]];
    const pedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, 1.42 * S, 0.07 * S, { axis: 'z', bevelSegments: 1 }));
    const pediment = markNamedPart(makeMesh('colosseum_imperial_entry_pediment', pedGeo, matTrim));
    pediment.position.set(0, L.plinthTopY + 5.32 * S, portalZ + 0.06 * S);
    animGroup.add(pediment);
    pedGeo.dispose();

    // Ceremonial front approach steps (+Z)
    for (let si = 0; si < 3; si++) {
        const sW = (6.8 - si * 0.55) * S;
        const sH = 0.58 * S;
        const sD = (2.6 - si * 0.65) * S;
        const stGeo = makeRoundedBox(sW, sH, sD, 0.06 * S, 1, 2.4);
        const step = makeMesh(`colosseum_entry_step_${si + 1}`, stGeo, matStoneInner);
        step.position.set(0, sH * 0.5 + si * (sH - 0.02 * S), L.rPlinth2Z + 0.55 * S - si * 0.34 * S);
        animGroup.add(step);
        stGeo.dispose();
    }

    // 512px Roman Inscription Plaque mounted on Imperial Portal Entablature
    const matPlaque = makeCanvasDecal('mat_col_spqr_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#DFD2B8';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AMPHITHEATRUM FLAVIUM', w * 0.5, h * 0.38, w - 72);
        ctx2d.fillStyle = '#F5E6C8';
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('S · P · Q · R   ·   LXXX A.D.', w * 0.5, h * 0.72, w - 96);
    }, {
        width: 512,
        height: 192,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('colosseum_spqr_plaque', portalEntab, matPlaque, [4.6 * S, 0.72 * S], {
        face: '+z',
        surfaceOffset: 0.020 * S,
        parent: animGroup
    });

    // Ceremonial Crimson & Gold Banners flanking the Imperial Portal
    const bannerGeo = makeRoundedBox(0.72 * S, 2.85 * S, 0.10 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-2.45 * S, 2.45 * S]) {
        const ban = makeMesh(`colosseum_entry_banner_${sx > 0 ? 'l' : 'r'}`, bannerGeo, matCloth);
        ban.position.set(sx, L.plinthTopY + 2.55 * S, portalZ + 0.74 * S);
        animGroup.add(ban);
    }
    bannerGeo.dispose();

    // 7. Perimeter Architectural Floodlights & Entrance Braziers (Structure Toggle)
    if (L.hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.62 * S, 1.15 * S, 0.62 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.26 * S, 8, 6);
        const floodRatios = [
            [-0.78, 0.72], [0.78, 0.72],
            [-0.90, 0.0], [0.90, 0.0],
            [-0.78, -0.72], [0.78, -0.72]
        ];
        for (let fi = 0; fi < floodRatios.length; fi++) {
            const [fx, fz] = floodRatios[fi];
            const post = makeMesh(`colosseum_floodlight_${fi + 1}`, stanchionGeo, matDark);
            placeOnPlinth(post, plinth1, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`colosseum_flood_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.68 * S, post.position.z);
            animGroup.add(lens);
        }

        // Flanking Bronze Tripod Braziers at the +Z Entrance Stairs
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.34 * S, 0.35 * S], [0.22 * S, 1.15 * S],
            [0.64 * S, 1.55 * S], [0.56 * S, 1.72 * S], [0, 1.52 * S]
        ], 10);
        for (const sx of [-3.9 * S, 3.9 * S]) {
            const brz = markNamedPart(makeMesh(`colosseum_entry_brazier_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matTrim));
            brz.position.set(sx, L.plinthH1 - 0.04 * S, L.rPlinth2Z + 0.45 * S);
            animGroup.add(brz);
            const ember = makeMesh(`colosseum_brazier_flame_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            ember.position.set(sx, L.plinthH1 + 1.62 * S, L.rPlinth2Z + 0.45 * S);
            animGroup.add(ember);
        }
        stanchionGeo.dispose();
        lensGeo.dispose();
        brazierGeo.dispose();
    }

    // 8. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth1Z + 0.85 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, yAtticTop + L.mastH - 0.8 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, arenaTopY + 0.25 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinth1, plinth2], {
        name: 'col_colosseum_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider(animGroup, {
        name: 'col_colosseum_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}