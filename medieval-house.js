// Asset: medieval_house | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Medieval Half-Timber House with Jettied Second Story, Flared Slate Roof & Asymmetric Stone Chimney
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'medieval_house',
    name: 'Medieval Half-Timber House',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'cottage', 'medieval', 'half_timber', 'village', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'timber_slate', options: ['timber_slate', 'burgundy_hearth', 'moss_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasChimneyAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Timber Slate House', values: { colorway: 'timber_slate', accentColor: '', floors: 2, footprintWidth: 4.2, hasChimneyAndGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Village Cottage', values: { colorway: 'moss_cottage', accentColor: '', floors: 1, footprintWidth: 3.6, hasChimneyAndGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Merchant Manor', values: { colorway: 'burgundy_hearth', accentColor: '', floors: 2, footprintWidth: 4.8, hasChimneyAndGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth-Lit Evening', values: { colorway: 'timber_slate', accentColor: '#FF9E2C', floors: 2, footprintWidth: 4.5, hasChimneyAndGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Hearth Cottage', values: { colorway: 'burgundy_hearth', accentColor: '#FFBE42', floors: 1, footprintWidth: 4.5, hasChimneyAndGarden: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_market_stall', 'medieval_stone_well', 'medieval_wooden_cart', 'medieval_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_slate', 'burgundy_hearth', 'moss_cottage'], 'timber_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 2, 2);
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasChimneyAndGarden = options.hasChimneyAndGarden !== undefined ? Boolean(options.hasChimneyAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasChimneyAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        timber_slate: {
            plaster: '#F0E6D6', timber: '#684324', doorWood: '#8E5E36', stone: '#767F8B',
            roof: '#3F546E', roofTrim: '#54351C', grass: '#56A846', flower: '#E05365', glow: '#FF9E2C'
        },
        burgundy_hearth: {
            plaster: '#F3E9DC', timber: '#57341E', doorWood: '#87542F', stone: '#6E737D',
            roof: '#8D3540', roofTrim: '#4A2B18', grass: '#4F9E42', flower: '#F2B84B', glow: '#FF9E2C'
        },
        moss_cottage: {
            plaster: '#ECE7D9', timber: '#5F4126', doorWood: '#8F643C', stone: '#6D7772',
            roof: '#34684B', roofTrim: '#4E341D', grass: '#5EB04B', flower: '#E8735A', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.3 * S;
    const floor1H = 2.15 * S;
    const floor2H = floors === 2 ? 1.85 * S : 0;
    const jettyOverhang = floors === 2 ? 0.18 * S : 0;
    const topWallW = wallW + jettyOverhang * 2;
    const topWallD = wallD + jettyOverhang * 2;

    const L = strictLayout({
        S,
        floors,
        plinthW: (footprintWidth + 1.25) * S,
        plinthH: 0.26 * S,
        plinthD: 4.65 * S,
        wallW,
        wallD,
        floor1H,
        floor2H,
        jettyOverhang,
        topWallW,
        topWallD,
        totalWallH: floor1H + floor2H,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: topWallW + 0.88 * S,
        roofD: topWallD + 0.86 * S,
        pitchH: 1.85 * S,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        doorX: -0.58 * S,
        doorW: 1.04 * S,
        doorH: 1.66 * S
    });

    const matPlaster = makeMat('mat_house_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matTimber = makeMat('mat_house_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matDoorWood = makeMat('mat_house_door_wood', 'wood_natural', {
        color: pal.doorWood, roughness: 0.70, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matRoof = makeMat('mat_house_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles', aoMode: 'cool'
    });
    const matRoofTrim = makeMat('mat_house_roof_trim', 'secondary_trim', {
        color: pal.roofTrim, roughness: 0.64, metalness: 0.04, microKind: 'wood'
    });
    const matIron = makeMat('mat_house_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_house_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrass = makeMat('mat_house_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matFlower = makeMat('mat_house_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_house_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_plaster) matByName.mat_house_plaster.color.set(p.plaster);
        if (matByName.mat_house_timber) matByName.mat_house_timber.color.set(p.timber);
        if (matByName.mat_house_door_wood) matByName.mat_house_door_wood.color.set(p.doorWood);
        if (matByName.mat_house_stone) matByName.mat_house_stone.color.set(p.stone);
        if (matByName.mat_house_roof) matByName.mat_house_roof.color.set(p.roof);
        if (matByName.mat_house_roof_trim) matByName.mat_house_roof_trim.color.set(p.roofTrim);
        if (matByName.mat_house_grass) matByName.mat_house_grass.color.set(p.grass);
        if (matByName.mat_house_flower) matByName.mat_house_flower.color.set(p.flower);
        if (matByName.mat_house_window_glow) {
            matByName.mat_house_window_glow.color.set(g);
            setDayEmissive(matByName.mat_house_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_house_window_glow, g, 1.45);
        }
    });

    // 1. Diorama Plinth & Grass Verge
    const plinth = markNamedPart(makeMesh('house_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const lawnPad = makeMesh('house_lawn_pad', makeRoundedBox(L.plinthW - 0.16 * S, 0.05 * S, L.plinthD - 0.16 * S, 0.02 * S, 2, 2.5), matGrass);
    lawnPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(lawnPad);

    const wallBaseY = L.plinthH + 0.02 * S;

    // 2. Ground Floor Walls, Stone Dado & Corner Quoins
    const floor1Walls = markNamedPart(makeMesh('house_floor1_walls', makeRoundedBox(L.wallW, L.floor1H, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    floor1Walls.position.set(0, wallBaseY + L.floor1H * 0.5, 0);
    animGroup.add(floor1Walls);

    const dadoH = 0.72 * S;
    const stoneDado = markNamedPart(makeMesh('house_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.96), matStone));
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let q = 0; q < 2; q++) {
                const qScale = q === 0 ? 1.0 : 0.92;
                const qm = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q}`, quoinGeo, matStone);
                qm.scale.set(qScale, 1, qScale);
                qm.position.set(sx * (L.wallW * 0.495), wallBaseY + 0.18 * S + q * 0.28 * S, sz * (L.wallD * 0.495));
                animGroup.add(qm);
            }
        }
    }
    quoinGeo.dispose();

    // Ground Floor Half-Timber Posts, Beams & Diagonal Braces
    const post1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.floor1H + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`f1_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, post1Geo, matTimber);
            p.position.set(sx * (L.wallW * 0.48), wallBaseY + L.floor1H * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    post1Geo.dispose();

    const beltBeam1 = makeMesh('f1_top_belt_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.18 * S, L.wallD + 0.14 * S, 0.03 * S, 2, 2.5)), matTimber);
    beltBeam1.position.set(0, wallBaseY + L.floor1H - 0.06 * S, 0);
    animGroup.add(beltBeam1);

    // Back-wall & side-wall decorative half-timber diagonal braces for 4-view polish
    const f1BackZ = -(L.wallD * 0.5 * 0.96 + 0.02 * S);
    makeStrutBetween('f1_back_brace_l', [L.wallW * 0.44, wallBaseY + dadoH, f1BackZ], [L.wallW * 0.18, wallBaseY + L.floor1H - 0.12 * S, f1BackZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('f1_back_brace_r', [-L.wallW * 0.44, wallBaseY + dadoH, f1BackZ], [-L.wallW * 0.18, wallBaseY + L.floor1H - 0.12 * S, f1BackZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    // 3. Recessed Front Door, Porch Awning, Steps & Heraldic Plaque
    const doorFrame = markNamedPart(makeMesh('house_front_door_frame', makeRecessedPanel(L.doorW, L.doorH, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + L.doorH * 0.5, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('house_front_door_leaf', makeRoundedBox(L.doorW - 0.22 * S, L.doorH - 0.16 * S, 0.08 * S, 0.015 * S, 1, 2.5), matDoorWood);
    doorLeaf.position.set(L.doorX, wallBaseY + L.doorH * 0.5 - 0.02 * S, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(0.46 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    for (const dy of [0.36 * S, -0.34 * S]) {
        const strap = makeMesh(`door_iron_strap_${dy > 0 ? 'top' : 'bot'}`, strapGeo, matIron);
        strap.position.set(L.doorX - 0.12 * S, wallBaseY + L.doorH * 0.5 + dy, L.wallD * 0.5 + 0.06 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const knocker = makeMesh('door_brass_knocker', makeRoundedBox(0.11 * S, 0.14 * S, 0.06 * S, 0.03 * S, 2, 2.4), matBrass);
    knocker.position.set(L.doorX + 0.24 * S, wallBaseY + L.doorH * 0.5 - 0.04 * S, L.wallD * 0.5 + 0.075 * S);
    animGroup.add(knocker);

    // Clamped stone entry steps
    const step1Z = Math.min(L.plinthD * 0.5 - 0.24 * S, L.wallD * 0.5 + 0.34 * S);
    const step1 = makeMesh('house_entry_step_1', makeRoundedBox(1.26 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, L.plinthH + 0.06 * S, step1Z);
    animGroup.add(step1);

    const porchRoof = markNamedPart(makeMesh('house_porch_awning', makeRoundedBox(1.48 * S, 0.13 * S, 0.70 * S, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + L.doorH + 0.16 * S, L.wallD * 0.5 + 0.30 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `porch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.56 * S, wallBaseY + L.doorH - 0.26 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.56 * S, wallBaseY + L.doorH + 0.09 * S, L.wallD * 0.5 + 0.52 * S],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const heraldryMat = makeCanvasDecal('mat_house_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('house_door_crest', doorFrame, heraldryMat, [0.42 * S, 0.42 * S], {
        face: '+z', offsetUV: [0, 0.52 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // 4. Jettied Upper Story (when floors === 2)
    const floor2BaseY = wallBaseY + L.floor1H - 0.04 * S;
    if (L.floors === 2) {
        const floor2Walls = markNamedPart(makeMesh('house_floor2_walls', makeRoundedBox(L.topWallW, L.floor2H, L.topWallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
        floor2Walls.position.set(0, floor2BaseY + L.floor2H * 0.5, 0);
        animGroup.add(floor2Walls);

        const jettyFloorPlate = makeMesh('house_jetty_floor_plate', makeRoundedBox(L.topWallW + 0.08 * S, 0.16 * S, L.topWallD + 0.08 * S, 0.03 * S, 2, 2.5), matTimber);
        jettyFloorPlate.position.set(0, floor2BaseY + 0.04 * S, 0);
        animGroup.add(jettyFloorPlate);

        // Carved timber corbels supporting the jettied overhang
        const corbelCount = 4;
        for (const sz of [-1, 1]) {
            for (let ci = 0; ci < corbelCount; ci++) {
                const cx = -L.wallW * 0.40 + (ci / (corbelCount - 1)) * (L.wallW * 0.80);
                makeStrutBetween(
                    `jetty_corbel_${sz > 0 ? 'f' : 'b'}_${ci}`,
                    [cx, floor2BaseY - 0.28 * S, sz * (L.wallD * 0.47)],
                    [cx, floor2BaseY + 0.02 * S, sz * (L.topWallD * 0.48)],
                    0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }

        const post2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, L.floor2H + 0.04 * S, 0.19 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p2 = makeMesh(`f2_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, post2Geo, matTimber);
                p2.position.set(sx * (L.topWallW * 0.48), floor2BaseY + L.floor2H * 0.5, sz * (L.topWallD * 0.48));
                animGroup.add(p2);
            }
        }
        post2Geo.dispose();

        // Center timber vertical mullion + diagonal half-timber braces on front & back
        const midPostGeo = makeRoundedBox(0.14 * S, L.floor2H, 0.14 * S, 0.02 * S, 1, 2.55);
        for (const sz of [-1, 1]) {
            const mp = makeMesh(`f2_mid_post_${sz > 0 ? 'f' : 'b'}`, midPostGeo, matTimber);
            mp.position.set(0, floor2BaseY + L.floor2H * 0.5, sz * (L.topWallD * 0.48));
            animGroup.add(mp);
            const bz = sz * (L.topWallD * 0.5 * 0.96 + 0.015 * S);
            makeStrutBetween(`f2_brace_${sz > 0 ? 'f' : 'b'}_l`, [L.topWallW * 0.44, floor2BaseY + 0.12 * S, bz], [L.topWallW * 0.14, floor2BaseY + L.floor2H - 0.10 * S, bz], 0.048 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`f2_brace_${sz > 0 ? 'f' : 'b'}_r`, [-L.topWallW * 0.44, floor2BaseY + 0.12 * S, bz], [-L.topWallW * 0.14, floor2BaseY + L.floor2H - 0.10 * S, bz], 0.048 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }
        midPostGeo.dispose();
    }

    // 5. Recessed Windows with Timber Mullions, Sills & Open Shutters
    const winFrameGeo = makeRecessedPanel(0.80 * S, 0.86 * S, 0.18 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.60 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullVGeo = makeRoundedBox(0.05 * S, 0.68 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    const winMullHGeo = makeRoundedBox(0.62 * S, 0.05 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.94 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.32 * S, 0.78 * S, 0.05 * S, 0.012 * S, 1, 2.5);

    const f1WinY = wallBaseY + 1.32 * S;
    const f1Taper = 1 - (1 - L.wallTaper) * ((f1WinY - wallBaseY) / L.floor1H);
    const f1SlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.floor1H);
    const f1SlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.floor1H);

    const windows = [
        { id: 'f1_front_r', x: 0.96 * S, y: f1WinY, z: L.wallD * 0.5 * f1Taper + 0.02 * S, ry: 0, tilt: -f1SlopeZ, shutters: true },
        { id: 'f1_back_l', x: 0.86 * S, y: f1WinY, z: -(L.wallD * 0.5 * f1Taper + 0.02 * S), ry: Math.PI, tilt: -f1SlopeZ, shutters: true },
        { id: 'f1_back_r', x: -0.86 * S, y: f1WinY, z: -(L.wallD * 0.5 * f1Taper + 0.02 * S), ry: Math.PI, tilt: -f1SlopeZ, shutters: false },
        { id: 'f1_side_l', x: L.wallW * 0.5 * f1Taper + 0.02 * S, y: f1WinY, z: 0.25 * S, ry: Math.PI * 0.5, tilt: -f1SlopeX, shutters: false },
        { id: 'f1_side_r', x: -(L.wallW * 0.5 * f1Taper + 0.02 * S), y: f1WinY, z: 0.15 * S, ry: -Math.PI * 0.5, tilt: -f1SlopeX, shutters: true }
    ];

    if (L.floors === 2) {
        const f2WinY = floor2BaseY + L.floor2H * 0.54;
        const f2Taper = 1 - (1 - L.wallTaper) * ((f2WinY - floor2BaseY) / L.floor2H);
        const f2SlopeZ = Math.atan2(L.topWallD * 0.5 * (1 - L.wallTaper), L.floor2H);
        const f2SlopeX = Math.atan2(L.topWallW * 0.5 * (1 - L.wallTaper), L.floor2H);
        windows.push(
            { id: 'f2_front_l', x: -0.92 * S, y: f2WinY, z: L.topWallD * 0.5 * f2Taper + 0.02 * S, ry: 0, tilt: -f2SlopeZ, shutters: true },
            { id: 'f2_front_r', x: 0.92 * S, y: f2WinY, z: L.topWallD * 0.5 * f2Taper + 0.02 * S, ry: 0, tilt: -f2SlopeZ, shutters: true },
            { id: 'f2_back_c', x: 0, y: f2WinY, z: -(L.topWallD * 0.5 * f2Taper + 0.02 * S), ry: Math.PI, tilt: -f2SlopeZ, shutters: true },
            { id: 'f2_side_r', x: -(L.topWallW * 0.5 * f2Taper + 0.02 * S), y: f2WinY, z: 0, ry: -Math.PI * 0.5, tilt: -f2SlopeX, shutters: false }
        );
    }

    for (const w of windows) {
        const nx = Math.sin(w.ry), nz = Math.cos(w.ry);
        const wf = makeMesh(`win_frame_${w.id}`, winFrameGeo, matTimber);
        wf.position.set(w.x, w.y, w.z);
        wf.rotation.set(0, w.ry, 0);
        wf.rotateX(w.tilt);

        const wg = makeMesh(`win_glass_${w.id}`, winGlassGeo, matGlow, false);
        wg.position.set(w.x + nx * 0.015 * S, w.y, w.z + nz * 0.015 * S);
        wg.rotation.set(0, w.ry, 0);
        wg.rotateX(w.tilt);

        const mv = makeMesh(`win_mull_v_${w.id}`, winMullVGeo, matTimber);
        mv.position.set(w.x + nx * 0.048 * S, w.y, w.z + nz * 0.048 * S);
        mv.rotation.set(0, w.ry, 0);
        mv.rotateX(w.tilt);

        const mh = makeMesh(`win_mull_h_${w.id}`, winMullHGeo, matTimber);
        mh.position.set(w.x + nx * 0.056 * S, w.y, w.z + nz * 0.056 * S);
        mh.rotation.set(0, w.ry, 0);
        mh.rotateX(w.tilt);

        const ws = makeMesh(`win_sill_${w.id}`, winSillGeo, matTimber);
        ws.position.set(w.x + nx * 0.045 * S, w.y - 0.44 * S, w.z + nz * 0.045 * S);
        ws.rotation.y = w.ry;
        animGroup.add(wf, wg, mv, mh, ws);

        if (w.shutters) {
            const tx = Math.cos(w.ry), tz = -Math.sin(w.ry);
            for (const ss of [-1, 1]) {
                const sh = makeMesh(`win_shutter_${w.id}_${ss > 0 ? 'l' : 'r'}`, shutterGeo, matDoorWood);
                sh.position.set(w.x + tx * ss * 0.56 * S + nx * 0.05 * S, w.y, w.z + tz * ss * 0.56 * S + nz * 0.05 * S);
                sh.rotation.y = w.ry - ss * 0.22;
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winMullVGeo.dispose(); winMullHGeo.dispose(); winSillGeo.dispose(); shutterGeo.dispose();

    // 6. Flared Medieval Roof, Matching Gables, Ridge Finials & Front Dormer
    const roofBaseY = wallBaseY + L.totalWallH - (L.floors === 2 ? 0.10 * S : 0.06 * S);
    const roofMesh = markNamedPart(makeMesh('house_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('house_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matRoofTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable wall extrusions matching evalFlaredRoofY(..., 'x') with 0.035*S embed
    const gHalfD = L.topWallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.topWallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gm = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gm.position.set(sgn * (L.topWallW * 0.45), roofBaseY, 0);
        animGroup.add(gm);
    }
    gableGeo.dispose();

    // Exposed eaves rafter tails along front & back eaves (top_down & back_34 richness)
    const rafterGeo = makeRoundedBox(0.10 * S, 0.12 * S, 0.34 * S, 0.02 * S, 1, 2.55);
    const rafterCount = 6;
    for (const sz of [-1, 1]) {
        for (let ri = 0; ri < rafterCount; ri++) {
            const rx = -L.roofW * 0.42 + (ri / (rafterCount - 1)) * (L.roofW * 0.84);
            const rft = makeMesh(`roof_rafter_${sz > 0 ? 'f' : 'b'}_${ri}`, rafterGeo, matRoofTrim);
            rft.position.set(rx, roofBaseY - 0.04 * S, sz * (L.roofD * 0.46));
            animGroup.add(rft);
        }
    }
    rafterGeo.dispose();

    // Asymmetric Front Roof Dormer (adds strong silhouette interest in front_34 & top_down)
    const dormerX = -0.72 * S;
    const dormerZ = L.topWallD * 0.34;
    const dormerY = roofBaseY + 0.68 * S;
    const dormerBody = markNamedPart(makeMesh('house_roof_dormer', makeRoundedBox(0.92 * S, 0.78 * S, 0.96 * S, 0.03 * S, 2, 2.5), matPlaster));
    dormerBody.position.set(dormerX, dormerY, dormerZ);
    const dormerRoof = makeMesh('house_dormer_roof', makeFlaredRoof(1.16 * S, 0.46 * S, 1.18 * S, 0.10 * S, 0.03 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(dormerX, dormerY + 0.34 * S, dormerZ + 0.04 * S);
    const dormerWin = makeMesh('house_dormer_win', makeRecessedPanel(0.54 * S, 0.52 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.012 * S), matTimber);
    dormerWin.position.set(dormerX, dormerY - 0.02 * S, dormerZ + 0.46 * S);
    const dormerGlass = makeMesh('house_dormer_glass', makeRoundedBox(0.38 * S, 0.36 * S, 0.04 * S, 0.008 * S, 1, 2.6), matGlow, false);
    dormerGlass.position.set(dormerX, dormerY - 0.02 * S, dormerZ + 0.48 * S);
    animGroup.add(dormerBody, dormerRoof, dormerWin, dormerGlass);

    // 7. Hero Asymmetric Accents: Stone Chimney, Flower Planter, Lantern Post, Shrubs & Rear Barrel/Crate
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.24, scaleY: 0.82, scaleZ: 1.08, seed: 17 });
    const bushClampedZ = Math.min(L.plinthD * 0.5 - 0.36 * S, L.wallD * 0.5 + 0.30 * S);
    const bushClampedX = Math.min(L.plinthW * 0.5 - 0.40 * S, L.wallW * 0.44);
    for (const [bi, bx, bz, bScale] of [
        [1, bushClampedX, bushClampedZ, 1.0],
        [2, -bushClampedX, bushClampedZ, 0.88],
        [3, bushClampedX, -bushClampedZ, 0.92]
    ]) {
        const bush = makeMesh(`house_bush_${bi}`, bushGeo, matGrass);
        bush.scale.setScalar(bScale);
        bush.position.set(bx, L.plinthH + 0.17 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const chimX = L.topWallW * 0.32;
    const chimZ = -L.topWallD * 0.22;
    const chimTopY = roofBaseY + L.pitchH + 0.42 * S;

    if (hasChimneyAndGarden) {
        const chimH = chimTopY - wallBaseY;
        const chimney = markNamedPart(makeMesh('house_stone_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCollar = makeMesh('house_chimney_collar', makeRoundedBox(0.88 * S, 0.18 * S, 0.88 * S, 0.04 * S, 2, 2.5), matStone);
        chimCollar.position.set(chimX, chimTopY - 0.04 * S, chimZ);
        const potGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.08 * S], [0.14 * S, 0.28 * S],
            [0.19 * S, 0.34 * S], [0.17 * S, 0.38 * S], [0, 0.38 * S]
        ], 12);
        const chimPot = makeMesh('house_chimney_pot', potGeo, matIron);
        chimPot.position.set(chimX, chimTopY + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimPot);

        // Front Window Flower Planter Box
        const planterBox = markNamedPart(makeMesh('house_flower_planter', makeRoundedBox(0.92 * S, 0.24 * S, 0.28 * S, 0.025 * S, 2, 2.5, 1.08), matDoorWood));
        planterBox.position.set(0.96 * S, f1WinY - 0.58 * S, L.wallD * 0.5 * f1Taper + 0.14 * S);
        animGroup.add(planterBox);
        const flowerGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.10, seed: 31 });
        for (let fi = -1; fi <= 1; fi++) {
            const fl = makeMesh(`planter_flower_${fi + 1}`, flowerGeo, fi === 0 ? matFlower : matGrass);
            fl.position.set(0.96 * S + fi * 0.24 * S, f1WinY - 0.42 * S, L.wallD * 0.5 * f1Taper + 0.16 * S);
            animGroup.add(fl);
        }
        flowerGeo.dispose();

        // Clamped Wrought-Iron Entry Lantern Post
        const postX = Math.max(-L.plinthW * 0.5 + 0.34 * S, L.doorX - 0.92 * S);
        const postZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.44 * S);
        const lanternBase = makeMesh('lantern_post_base', makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.5), matStone);
        lanternBase.position.set(postX, L.plinthH + 0.11 * S, postZ);
        makeStrutBetween('lantern_post_shaft', [postX, L.plinthH + 0.18 * S, postZ], [postX, L.plinthH + 1.64 * S, postZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_post_arm', [postX, L.plinthH + 1.60 * S, postZ], [postX + 0.32 * S, L.plinthH + 1.60 * S, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternGlow = markNamedPart(makeMesh('entry_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.5), matGlow, false));
        lanternGlow.position.set(postX + 0.30 * S, L.plinthH + 1.44 * S, postZ);
        const lanternCap = makeMesh('entry_lantern_cap', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matBrass);
        lanternCap.position.set(postX + 0.30 * S, L.plinthH + 1.58 * S, postZ);
        animGroup.add(lanternBase, lanternGlow, lanternCap);

        // Rear-Left Wooden Storage Barrel & Crate (back_34 storytelling, strictly inside plinth)
        const barrelX = Math.max(-L.plinthW * 0.5 + 0.42 * S, -L.wallW * 0.38);
        const barrelZ = Math.max(-L.plinthD * 0.5 + 0.42 * S, -(L.wallD * 0.5 + 0.34 * S));
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.26 * S, 0.26 * S], [0.22 * S, 0.54 * S], [0, 0.54 * S]
        ], 12);
        const barrel = makeMesh('rear_oak_barrel', barrelGeo, matDoorWood);
        barrel.position.set(barrelX, L.plinthH + 0.02 * S, barrelZ);
        const crate = makeMesh('rear_wood_crate', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.5), matTimber);
        crate.position.set(barrelX + 0.52 * S, L.plinthH + 0.22 * S, barrelZ + 0.04 * S);
        crate.rotation.y = 0.22;
        animGroup.add(barrel, crate);
    }

    // 8. Standard Hardware Sockets (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.12 * S, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [0.96 * S, f1WinY - 0.39 * S, L.wallD * 0.5 * f1Taper + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    if (hasChimneyAndGarden) {
        addSocket('vfx_exhaust', animGroup, [chimX, chimTopY + 0.44 * S, chimZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    }

    // 9. Analytical Physics Colliders (Base AABB + Pitched Roof OBBs)
    const bodyHalfH = (L.plinthH + L.totalWallH) * 0.5;
    addCollider({
        name: 'col_house_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, bodyHalfH, 0],
        halfExtents: [L.topWallW * 0.52, bodyHalfH, L.topWallD * 0.52],
        layer: 'architecture'
    });
    const roofSlopeRad = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSpanLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_roof_${sz > 0 ? 'front' : 'back'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, roofBaseY + L.pitchH * 0.52, sz * L.roofD * 0.25],
            rot: [sz * roofSlopeRad, 0, 0],
            halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSpanLen * 0.52],
            layer: 'architecture'
        });
    }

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