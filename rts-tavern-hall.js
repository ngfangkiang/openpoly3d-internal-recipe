// Asset: rts_tavern_hall | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi RTS Tavern Hall with faction roof, optional 2nd-story loft, hearth chimney, hanging tankard sign & cloth banner.

export const meta = {
    id: 'rts_tavern_hall',
    name: 'RTS Tavern Hall',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rts_faction_color'],
    sceneTags: ['rts', 'tavern', 'hall', 'building', 'base', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_cobalt', options: ['royal_cobalt', 'crimson_vanguard', 'emerald_wardens'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.9, min: 4.2, max: 5.6, step: 0.35 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasTavernYardAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Tavern Hall', values: { colorway: 'royal_cobalt', accentColor: '', footprintWidth: 4.9, floors: 2, hasTavernYardAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Taproom', values: { colorway: 'royal_cobalt', accentColor: '', footprintWidth: 4.2, floors: 1, hasTavernYardAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Hero Meadhall', values: { colorway: 'crimson_vanguard', accentColor: '', footprintWidth: 5.6, floors: 2, hasTavernYardAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearthlit Night Inn', values: { colorway: 'emerald_wardens', accentColor: '#FF9E2C', footprintWidth: 4.55, floors: 2, hasTavernYardAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Story Longhall', values: { colorway: 'crimson_vanguard', accentColor: '#FFBE42', footprintWidth: 5.25, floors: 1, hasTavernYardAndBanner: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_barracks_hall', 'rts_watch_tower', 'stylized_ale_cart', 'medieval_well_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_cobalt', 'crimson_vanguard', 'emerald_wardens'], 'royal_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.9);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasTavernYardAndBanner = options.hasTavernYardAndBanner !== undefined ? Boolean(options.hasTavernYardAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasTavernYardAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_cobalt: { plaster: '#F0E6D5', timber: '#6B4423', woodLight: '#9C6B3F', stone: '#757E8A', roof: '#2E5C9E', banner: '#2F6FD6', trim: '#D4A24C', glow: '#FF9E2C' },
        crimson_vanguard: { plaster: '#F3E9DC', timber: '#5B351E', woodLight: '#966238', stone: '#6D737D', roof: '#98313C', banner: '#C93B4B', trim: '#E0B252', glow: '#FF9E2C' },
        emerald_wardens: { plaster: '#ECE6D7', timber: '#5C3C22', woodLight: '#8E623B', stone: '#6A7570', roof: '#2E6D4C', banner: '#3B8C5A', trim: '#D8A94E', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const floor1H = 2.25 * S;
    const floor2H = floors === 2 ? 1.38 * S : 0;
    const upperOverhang = floors === 2 ? 0.16 * S : 0;
    const topWallW = wallW + upperOverhang * 2;
    const topWallD = wallD + upperOverhang * 2;
    const totalWallH = floor1H + floor2H;
    const plinthW = (footprintWidth + 1.45) * S;
    const plinthH = 0.26 * S;
    const plinthD = 5.15 * S;
    const roofW = topWallW + 0.92 * S;
    const roofD = topWallD + 0.96 * S;
    const pitchH = (floors === 2 ? 1.82 : 1.98) * S;
    const roofThick = 0.17 * S;
    const roofSag = Math.max(0.08, roleProfile.roofSag || 0.11) * S;
    const wallTaper = 0.94;
    const wallBaseY = plinthH + 0.04 * S;
    const roofBaseY = wallBaseY + totalWallH - 0.06 * S;

    const L = strictLayout({
        S, floors, hasTavernYardAndBanner: hasTavernYardAndBanner ? 1 : 0,
        plinthW, plinthH, plinthD,
        wallW, wallD, floor1H, floor2H, upperOverhang, topWallW, topWallD, totalWallH,
        wallBaseY, roofBaseY, roofW, roofD, pitchH, roofThick, roofSag, wallTaper,
        doorX: -0.38 * S, doorW: 1.24 * S, doorH: 1.78 * S,
        chimX: topWallW * 0.31, chimZ: -topWallD * 0.22
    });

    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.85, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_tavern_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodLight = makeMat('mat_tavern_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_tavern_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_tavern_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.06, microKind: 'roof_tiles', weathering: 'subtle' });
    const matBanner = makeMat('mat_tavern_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', { color: '#383F49', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', { color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_tavern_foliage', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_tavern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_timber) matByName.mat_tavern_timber.color.set(p.timber);
        if (matByName.mat_tavern_wood_light) matByName.mat_tavern_wood_light.color.set(p.woodLight);
        if (matByName.mat_tavern_stone) matByName.mat_tavern_stone.color.set(p.stone);
        if (matByName.mat_tavern_roof) matByName.mat_tavern_roof.color.set(p.roof);
        if (matByName.mat_tavern_banner) matByName.mat_tavern_banner.color.set(p.banner);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.trim);
        if (matByName.mat_tavern_glow) {
            matByName.mat_tavern_glow.color.set(g);
            setDayEmissive(matByName.mat_tavern_glow, g, 0.24);
            setNightEmissive(matByName.mat_tavern_glow, g, 1.5);
        }
    });

    // 1. Stepped Miniature Courtyard Plinth
    const plinth = markNamedPart(makeMesh('tavern_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobblePad = makeMesh('tavern_plinth_pad', makeRoundedBox(L.plinthW - 0.24 * S, 0.08 * S, L.plinthD - 0.24 * S, 0.04 * S, 2, 2.5), matStone);
    cobblePad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(cobblePad);

    const stepLower = makeMesh('tavern_entry_step_lower', makeRoundedBox(1.56 * S, 0.12 * S, 0.48 * S, 0.03 * S, 2, 2.5), matStone);
    stepLower.position.set(L.doorX, L.plinthH + 0.08 * S, L.wallD * 0.5 + 0.42 * S);
    const stepUpper = makeMesh('tavern_entry_step_upper', makeRoundedBox(1.38 * S, 0.10 * S, 0.30 * S, 0.03 * S, 2, 2.5), matStone);
    stepUpper.position.set(L.doorX, L.plinthH + 0.18 * S, L.wallD * 0.5 + 0.24 * S);
    animGroup.add(stepLower, stepUpper);

    // 2. Ground Floor Tapered Hall, Stone Dado & Corner Quoins
    const bodyColliderNodes = [];
    const groundWalls = markNamedPart(makeMesh('tavern_ground_walls', makeRoundedBox(L.wallW, L.floor1H, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    groundWalls.position.set(0, L.wallBaseY + L.floor1H * 0.5, 0);
    animGroup.add(groundWalls);
    bodyColliderNodes.push(groundWalls);

    const stoneDado = markNamedPart(makeMesh('tavern_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.66 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5, 0.97), matStone));
    stoneDado.position.set(0, L.wallBaseY + 0.33 * S, 0);
    animGroup.add(stoneDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.floor1H + 0.02 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_f1_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), L.wallBaseY + L.floor1H * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(p);
            for (let qi = 0; qi < 2; qi++) {
                const q = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matStone);
                q.position.set(sx * (L.wallW * 0.49), L.wallBaseY + (0.20 + qi * 0.30) * S, sz * (L.wallD * 0.49));
                q.rotation.y = (rand() - 0.5) * 0.05;
                animGroup.add(q);
            }
        }
    }
    postGeo.dispose(); quoinGeo.dispose();

    const midBand = makeMesh('tavern_floor_girder', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.22 * S, 0.18 * S, L.wallD + 0.22 * S, 0.03 * S, 2, 2.5)), matTimber);
    midBand.position.set(0, L.wallBaseY + L.floor1H - 0.04 * S, 0);
    animGroup.add(midBand);

    // 3. Optional Cantilevered 2nd-Story Half-Timber Loft
    if (L.floors === 2) {
        const upperY = L.wallBaseY + L.floor1H;
        const upperWalls = markNamedPart(makeMesh('tavern_upper_loft', makeRoundedBox(L.topWallW, L.floor2H, L.topWallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
        upperWalls.position.set(0, upperY + L.floor2H * 0.5, 0);
        animGroup.add(upperWalls);
        bodyColliderNodes.push(upperWalls);

        const upPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.floor2H + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const up = makeMesh(`timber_post_f2_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, upPostGeo, matTimber);
                up.position.set(sx * (L.topWallW * 0.475), upperY + L.floor2H * 0.5, sz * (L.topWallD * 0.475));
                animGroup.add(up);
            }
        }
        upPostGeo.dispose();

        // Diagonal corbel brackets supporting front & back overhangs
        for (const sz of [-1, 1]) {
            for (const bx of [-L.wallW * 0.34, 0, L.wallW * 0.34]) {
                makeStrutBetween(
                    `loft_corbel_${sz > 0 ? 'f' : 'b'}_${Math.round(bx * 10)}`,
                    [bx, upperY - 0.38 * S, sz * (L.wallD * 0.47)],
                    [bx, upperY + 0.02 * S, sz * (L.topWallD * 0.47)],
                    0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
    }

    // 4. Flared RTS Faction Roof (ridgeAxis: 'x'), Gables, Ridge Finials & Top-Down Cupola
    const roofMesh = markNamedPart(makeMesh('tavern_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tavern_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.02 * S], [0.14 * S, 0.12 * S], [0.07 * S, 0.22 * S], [0.11 * S, 0.30 * S], [0, 0.42 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.06 * S), L.roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.topWallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.topWallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tavern_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.topWallW * 0.445), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Central roof cupola / beacon lantern for unmistakable top-down RTS silhouette
    const cupolaBaseY = L.roofBaseY + L.pitchH + 0.02 * S;
    const cupolaBase = makeMesh('tavern_cupola_base', makeRoundedBox(0.76 * S, 0.44 * S, 0.76 * S, 0.05 * S, 2, 2.5), matTimber);
    cupolaBase.position.set(-0.22 * S, cupolaBaseY + 0.18 * S, 0);
    const cupolaGlow = makeMesh('tavern_cupola_lantern', makeRoundedBox(0.54 * S, 0.34 * S, 0.54 * S, 0.04 * S, 1, 2.6), matGlow, false);
    cupolaGlow.position.set(-0.22 * S, cupolaBaseY + 0.48 * S, 0);
    const cupolaCap = markNamedPart(makeMesh('tavern_cupola_spire', makeLatheProfile([[0, 0], [0.58 * S, 0.02 * S], [0.46 * S, 0.24 * S], [0.16 * S, 0.54 * S], [0, 0.72 * S]], 8), matRoof));
    cupolaCap.position.set(-0.22 * S, cupolaBaseY + 0.60 * S, 0);
    animGroup.add(cupolaBase, cupolaGlow, cupolaCap);

    // Front (+Z) and Back (-Z) roof dormers for 4-view richness
    const dormerBodyGeo = makeRoundedBox(0.92 * S, 0.78 * S, 0.88 * S, 0.04 * S, 2, 2.5);
    const dormerCapGeo = makeFlaredRoof(1.16 * S, 0.44 * S, 1.08 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'z' });
    const dormerWinGeo = makeRoundedBox(0.48 * S, 0.46 * S, 0.08 * S, 0.015 * S, 1, 2.6);
    for (const [tag, dx, dz, ry] of [['front', 0.35 * S, L.roofD * 0.26, 0], ['back', -0.45 * S, -L.roofD * 0.26, Math.PI]]) {
        const dY = L.roofBaseY + L.pitchH * 0.46;
        const db = makeMesh(`tavern_dormer_body_${tag}`, dormerBodyGeo, matPlaster);
        db.position.set(dx, dY, dz);
        const dc = makeMesh(`tavern_dormer_cap_${tag}`, dormerCapGeo, matRoof);
        dc.position.set(dx, dY + 0.34 * S, dz);
        const dw = makeMesh(`tavern_dormer_win_${tag}`, dormerWinGeo, matGlow, false);
        dw.position.set(dx, dY, dz + Math.cos(ry) * 0.43 * S);
        animGroup.add(db, dc, dw);
    }
    dormerBodyGeo.dispose(); dormerCapGeo.dispose(); dormerWinGeo.dispose();

    // 5. Recessed Front Vestibule Door, Porch Awning & 512px Heraldic Lintel Crest
    const doorZ = L.wallD * 0.5 + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('tavern_front_door', makeRecessedPanel(L.doorW, L.doorH, 0.28 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, L.wallBaseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('tavern_door_leaf', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWoodLight);
    doorPanel.position.set(L.doorX, L.wallBaseY + L.doorH * 0.5, doorZ - 0.02 * S);
    animGroup.add(doorPanel);

    for (const sy of [0.46, 1.24]) {
        const strap = makeMesh(`door_strap_${Math.round(sy * 10)}`, makeRoundedBox(L.doorW - 0.34 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6), matIron);
        strap.position.set(L.doorX, L.wallBaseY + sy * S, doorZ + 0.03 * S);
        animGroup.add(strap);
    }

    const porchRoof = markNamedPart(makeMesh('tavern_porch_awning', makeRoundedBox(1.74 * S, 0.14 * S, 0.84 * S, 0.035 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, L.wallBaseY + 1.98 * S, L.wallD * 0.5 + 0.40 * S);
    porchRoof.rotation.x = 0.26;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.68 * S, L.wallBaseY + 1.42 * S, L.wallD * 0.5], [L.doorX + sgn * 0.68 * S, L.wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.66 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const lintelPlate = makeMesh('tavern_lintel_plaque', makeRoundedBox(0.58 * S, 0.54 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTimber);
    lintelPlate.position.set(L.doorX, L.wallBaseY + 2.28 * S, L.wallD * 0.5 + 0.12 * S);
    animGroup.add(lintelPlate);

    const heraldryMat = makeCanvasDecal('mat_tavern_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E8BC54', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('tavern_lintel_crest', lintelPlate, heraldryMat, [0.46 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Recessed Leaded Windows on All 4 Facades (Ground + Optional Upper Loft)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.68 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const mullionHGeo = makeRoundedBox(0.64 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.6);

    const winY1 = L.wallBaseY + 1.38 * S;
    const taper1 = 1 - (1 - L.wallTaper) * ((winY1 - L.wallBaseY) / L.floor1H);
    const slopeZ1 = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.floor1H);
    const slopeX1 = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.floor1H);
    const winPlacements = [
        [1, 1.15 * S, winY1, L.wallD * 0.5 * taper1 + 0.02 * S, 0, -slopeZ1],
        [2, -0.85 * S, winY1, -(L.wallD * 0.5 * taper1 + 0.02 * S), Math.PI, -slopeZ1],
        [3, 0.95 * S, winY1, -(L.wallD * 0.5 * taper1 + 0.02 * S), Math.PI, -slopeZ1],
        [4, L.wallW * 0.5 * taper1 + 0.02 * S, winY1, 0.25 * S, Math.PI * 0.5, -slopeX1],
        [5, -(L.wallW * 0.5 * taper1 + 0.02 * S), winY1, 0.0, -Math.PI * 0.5, -slopeX1]
    ];
    if (L.floors === 2) {
        const winY2 = L.wallBaseY + L.floor1H + L.floor2H * 0.52;
        const taper2 = 1 - (1 - L.wallTaper) * 0.52;
        const slopeZ2 = Math.atan2(L.topWallD * 0.5 * (1 - L.wallTaper), L.floor2H);
        const slopeX2 = Math.atan2(L.topWallW * 0.5 * (1 - L.wallTaper), L.floor2H);
        winPlacements.push(
            [6, -1.10 * S, winY2, L.topWallD * 0.5 * taper2 + 0.02 * S, 0, -slopeZ2],
            [7, 1.10 * S, winY2, L.topWallD * 0.5 * taper2 + 0.02 * S, 0, -slopeZ2],
            [8, 0.0, winY2, -(L.topWallD * 0.5 * taper2 + 0.02 * S), Math.PI, -slopeZ2],
            [9, -(L.topWallW * 0.5 * taper2 + 0.02 * S), winY2, 0.0, -Math.PI * 0.5, -slopeX2]
        );
    }

    for (const [wi, wx, wy, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`tavern_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tavern_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`tavern_win_mv_${wi}`, mullionVGeo, matTimber);
        mv.position.set(wx + Math.sin(ry) * 0.05 * S, wy, wz + Math.cos(ry) * 0.05 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`tavern_win_mh_${wi}`, mullionHGeo, matTimber);
        mh.position.set(wx + Math.sin(ry) * 0.05 * S, wy, wz + Math.cos(ry) * 0.05 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`tavern_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.44 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    // 7. Back-3/4 Detail: Recessed Cellar Hatch & Stacked Firewood Rack (clamped inside plinth)
    const cellarHatch = markNamedPart(makeMesh('tavern_rear_cellar_hatch', makeRecessedPanel(1.06 * S, 0.64 * S, 0.34 * S, 0.09 * S, 0.10 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
    cellarHatch.position.set(0.05 * S, L.plinthH + 0.22 * S, -(L.wallD * 0.5 + 0.32 * S));
    cellarHatch.rotation.x = -0.32;
    animGroup.add(cellarHatch);

    const logGeo = makeLatheProfile([[0, -0.36 * S], [0.068 * S, -0.35 * S], [0.068 * S, 0.35 * S], [0, 0.36 * S]], 7);
    const rackX = -L.wallW * 0.30;
    const rackZ = -(L.wallD * 0.5 + 0.22 * S);
    for (let li = 0; li < 4; li++) {
        const log = makeMesh(`rear_firewood_${li}`, logGeo, matWoodLight);
        log.position.set(rackX + (li - 1.5) * 0.14 * S, L.plinthH + 0.13 * S + (li % 2) * 0.05 * S, rackZ);
        log.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.06;
        animGroup.add(log);
    }
    logGeo.dispose();

    // Clamped vinyl foliage shrubs at plinth corners
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.10 });
    const bushMaxX = L.plinthW * 0.5 - 0.42 * S;
    const bushMaxZ = L.plinthD * 0.5 - 0.42 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(L.wallW * 0.42, bushMaxX), Math.min(L.wallD * 0.5 + 0.36 * S, bushMaxZ)],
        [2, -Math.min(L.wallW * 0.46, bushMaxX), -Math.min(L.wallD * 0.5 + 0.34 * S, bushMaxZ)]
    ]) {
        const bush = makeMesh(`tavern_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.20 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Hero Asymmetric Accents: Stone Hearth Chimney, Twin-Chain Tankard Sign, RTS Faction Banner & Ale Yard
    if (hasTavernYardAndBanner) {
        // Tapered stone hearth chimney (+X, -Z quadrant)
        const chimH = L.totalWallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('tavern_hearth_chimney', makeRoundedBox(0.76 * S, chimH, 0.76 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(L.chimX, L.wallBaseY + chimH * 0.5, L.chimZ);
        const chimCrown = makeMesh('tavern_chimney_crown', makeRoundedBox(0.92 * S, 0.20 * S, 0.92 * S, 0.04 * S, 2, 2.5), matStone);
        chimCrown.position.set(L.chimX, L.wallBaseY + chimH + 0.04 * S, L.chimZ);
        const chimPot = makeMesh('tavern_chimney_pot', makeLatheProfile([[0, 0], [0.16 * S, 0.02 * S], [0.13 * S, 0.28 * S], [0.18 * S, 0.34 * S], [0, 0.36 * S]], 10), matIron);
        chimPot.position.set(L.chimX, L.wallBaseY + chimH + 0.12 * S, L.chimZ);
        animGroup.add(chimney, chimCrown, chimPot);

        // Twin-chain hanging tavern tankard signboard (+X, +Z)
        const signX = L.wallW * 0.38;
        const signWallZ = L.wallD * 0.5;
        const signArmY = L.wallBaseY + 2.08 * S;
        const signTipZ = signWallZ + 0.78 * S;
        makeStrutBetween('sign_bracket_top', [signX, signArmY, signWallZ - 0.04 * S], [signX, signArmY, signTipZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('sign_bracket_brace', [signX, signArmY - 0.36 * S, signWallZ - 0.04 * S], [signX, signArmY, signWallZ + 0.42 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const signCenterZ = signWallZ + 0.44 * S;
        const signBoard = markNamedPart(makeMesh('tavern_sign_board', makeRoundedBox(0.11 * S, 0.52 * S, 0.62 * S, 0.022 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, signArmY - 0.48 * S, signCenterZ);
        animGroup.add(signBoard);

        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signArmY, signCenterZ + dz], [signX, signArmY - 0.24 * S, signCenterZ + dz], 0.013 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }

        const tankardMat = makeCanvasDecal('mat_tavern_tankard_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4B2D16';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E0B252';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#E6A832';
            ctx2d.fillRect(156, 170, 176, 210);
            ctx2d.strokeStyle = '#FFF3D1';
            ctx2d.lineWidth = 22;
            ctx2d.beginPath();
            ctx2d.arc(348, 274, 52, -Math.PI * 0.45, Math.PI * 0.45);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFF6E5';
            for (const [fx, fy, fr] of [[186, 152, 44], [244, 134, 52], [302, 154, 42]]) {
                ctx2d.beginPath();
                ctx2d.arc(fx, fy, fr, 0, Math.PI * 2);
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F7DF9C';
            ctx2d.font = 'bold 54px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('TAVERN', w * 0.5, 456, w - 72);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('tavern_sign_face_l', signBoard, tankardMat, [0.54 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('tavern_sign_face_r', signBoard, tankardMat, [0.54 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: animGroup });

        // RTS Faction War-Banner Pole + Skinned Cloth Flag (-X, +Z yard, clamped inside plinth)
        const flagX = -Math.min(L.wallW * 0.44, L.plinthW * 0.5 - 0.48 * S);
        const flagZ = Math.min(L.wallD * 0.5 + 0.52 * S, L.plinthD * 0.5 - 0.36 * S);
        const poleH = 2.65 * S;
        const flagSocket = makeMesh('tavern_flag_base', makeRoundedBox(0.36 * S, 0.22 * S, 0.36 * S, 0.04 * S, 2, 2.5), matStone);
        flagSocket.position.set(flagX, L.plinthH + 0.12 * S, flagZ);
        makeStrutBetween('tavern_flag_pole', [flagX, L.plinthH + 0.12 * S, flagZ], [flagX, L.plinthH + poleH, flagZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        const poleFinial = makeMesh('tavern_flag_finial', makeLatheProfile([[0, 0], [0.07 * S, 0.05 * S], [0.09 * S, 0.12 * S], [0, 0.28 * S]], 8), matBrass);
        poleFinial.position.set(flagX, L.plinthH + poleH - 0.02 * S, flagZ);
        makeStrutBetween('tavern_flag_crossbar', [flagX - 0.34 * S, L.plinthH + poleH - 0.18 * S, flagZ + 0.05 * S], [flagX + 0.34 * S, L.plinthH + poleH - 0.18 * S, flagZ + 0.05 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(flagSocket, poleFinial);

        const flagPivot = mountPivotAtLocal('flag_pivot', animGroup, [flagX, L.plinthH + poleH - 0.20 * S, flagZ + 0.06 * S], {
            role: 'cloth_chain', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
        });
        const bannerGeo = makeSubdividedSheet(0.60 * S, 1.08 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('tavern_faction_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, shadow: true
        });
        bannerRig.mesh.receiveShadow = false;

        // Oak Ale Barrels & Yard Lantern Post (strictly clamped inside plinth)
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0.01 * S], [0.25 * S, 0.16 * S], [0.27 * S, 0.32 * S],
            [0.25 * S, 0.48 * S], [0.20 * S, 0.62 * S], [0, 0.63 * S]
        ], 12);
        const hoopGeo = makeLatheProfile([[0, 0], [0.265 * S, 0.005 * S], [0.265 * S, 0.045 * S], [0, 0.05 * S]], 12);
        const yardX = Math.min(L.wallW * 0.22, L.plinthW * 0.5 - 0.64 * S);
        const yardZ = Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.42 * S);
        for (const [bi, bx, bz] of [[1, yardX, yardZ], [2, yardX + 0.50 * S, yardZ - 0.14 * S]]) {
            const barrel = makeMesh(`tavern_ale_barrel_${bi}`, barrelGeo, matWoodLight);
            barrel.position.set(bx, L.plinthH + 0.04 * S, bz);
            const hoop = makeMesh(`tavern_barrel_hoop_${bi}`, hoopGeo, matIron);
            hoop.position.set(bx, L.plinthH + 0.20 * S, bz);
            animGroup.add(barrel, hoop);
        }
        barrelGeo.dispose(); hoopGeo.dispose();

        // Warm Yard Lantern Post near front entry (clamped inside plinth)
        const lantX = Math.min(L.doorX + 1.10 * S, L.plinthW * 0.5 - 0.40 * S);
        const lantZ = Math.min(L.wallD * 0.5 + 0.56 * S, L.plinthD * 0.5 - 0.34 * S);
        const lantBase = makeMesh('yard_lantern_base', makeRoundedBox(0.26 * S, 0.18 * S, 0.26 * S, 0.03 * S, 1, 2.5), matStone);
        lantBase.position.set(lantX, L.plinthH + 0.10 * S, lantZ);
        makeStrutBetween('yard_lantern_post', [lantX, L.plinthH + 0.12 * S, lantZ], [lantX, L.plinthH + 1.48 * S, lantZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const lantCore = makeMesh('yard_lantern_glow', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.6), matGlow, false);
        lantCore.position.set(lantX, L.plinthH + 1.56 * S, lantZ);
        const lantCap = makeMesh('yard_lantern_cap', makeLatheProfile([[0, 0], [0.19 * S, 0.02 * S], [0.06 * S, 0.14 * S], [0, 0.18 * S]], 8), matIron);
        lantCap.position.set(lantX, L.plinthH + 1.66 * S, lantZ);
        animGroup.add(lantBase, lantCore, lantCap);
    }

    // 9. Standard Sockets & Analytical Colliders (OBB Roof + Box Plinth/Body)
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.24 * S, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.22 * S, cupolaBaseY + 1.32 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.doorX, L.wallBaseY + 2.28 * S, L.wallD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasTavernYardAndBanner) {
        addSocket('vfx_exhaust', animGroup, [L.chimX, L.wallBaseY + L.totalWallH + L.pitchH + 0.88 * S, L.chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider(plinth, { name: 'col_tavern_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bodyColliderNodes, { name: 'col_tavern_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeAng = Math.atan2(L.pitchH, L.roofD * 0.5);
    const roofSlopeLen = Math.hypot(L.pitchH, L.roofD * 0.5);
    addCollider({
        name: 'col_tavern_roof_front', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, L.roofD * 0.25],
        rot: [roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tavern_roof_back', type: 'box', parentNode: animGroup,
        center: [0, L.roofBaseY + L.pitchH * 0.5, -L.roofD * 0.25],
        rot: [-roofSlopeAng, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.65, roofSlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}