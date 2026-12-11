// Asset: wrought_iron_balcony | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked European wrought iron balcony with sculpted stone corbels, forged S-scroll filigree, optional flower boxes & lanterns.
export const meta = {
    id: 'wrought_iron_balcony',
    name: 'Wrought Iron Balcony',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'balcony_deck', 'tiling_facade'],
    sceneTags: ['balcony', 'wrought_iron', 'modular', 'architecture', 'european', 'railing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_limestone', options: ['parisian_limestone', 'victorian_granite', 'venetian_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        balconyDepth: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.15 },
        hasFlowerBoxes: { type: 'boolean', group: 'structure', default: true },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Parisian Bloom Balcony',
            values: { colorway: 'parisian_limestone', accentColor: '', railHeight: 1.05, balconyDepth: 1.05, hasFlowerBoxes: true, hasLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Juliet',
            values: { colorway: 'victorian_granite', accentColor: '', railHeight: 0.90, balconyDepth: 0.85, hasFlowerBoxes: false, hasLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Terrace Balcony',
            values: { colorway: 'parisian_limestone', accentColor: '', railHeight: 1.25, balconyDepth: 1.30, hasFlowerBoxes: true, hasLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Gaslamp Dusk Balcony',
            values: { colorway: 'victorian_granite', accentColor: '#FF9E2C', railHeight: 1.05, balconyDepth: 1.05, hasFlowerBoxes: false, hasLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Venetian Terracotta',
            values: { colorway: 'venetian_terracotta', accentColor: '#E85D75', railHeight: 1.15, balconyDepth: 1.15, hasFlowerBoxes: true, hasLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['stone_arch_window_module', 'victorian_street_lamp', 'terracotta_planter_box', 'french_double_door_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_limestone', 'victorian_granite', 'venetian_terracotta'], 'parisian_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.25, 1.05);
    const balconyDepth = clamp(options.balconyDepth, 0.85, 1.30, 1.05);
    const hasFlowerBoxes = options.hasFlowerBoxes !== undefined ? Boolean(options.hasFlowerBoxes) : true;
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, balconyDepth, hasFlowerBoxes, hasLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_limestone: {
            stone: '#D8CFC0', stoneTrim: '#B9AF9F', iron: '#2B313A', brass: '#D4A24C',
            terracotta: '#B96444', foliage: '#4B8B49', blossom: '#D94E5A', flame: '#FF9E2C'
        },
        victorian_granite: {
            stone: '#7B838E', stoneTrim: '#575E68', iron: '#232830', brass: '#C89B4B',
            terracotta: '#9E5A42', foliage: '#3D7846', blossom: '#F0B84B', flame: '#FF9E2C'
        },
        venetian_terracotta: {
            stone: '#D6B796', stoneTrim: '#B58D6B', iron: '#342D2A', brass: '#DCAA52',
            terracotta: '#C45E3E', foliage: '#528E47', blossom: '#E85D75', flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const corbelH = 0.36;
    const slabH = 0.18;
    const slabTopY = corbelH + slabH;
    const L = strictLayout({
        deckW: 2.0,
        deckD: balconyDepth,
        corbelH,
        slabH,
        slabTopY,
        ledgerD: 0.12,
        railH: railHeight,
        postHalfX: 0.92,
        frontRailZ: balconyDepth * 0.5 - 0.075,
        rearRailZ: -balconyDepth * 0.5 + 0.075,
        totalH: slabTopY + railHeight + (hasLanterns ? 0.32 : 0.14),
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_balc_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matStoneTrim = makeMat('mat_balc_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_balc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_balc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTerracotta = makeMat('mat_balc_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matSoil = makeMat('mat_balc_soil', 'stone_mineral', {
        color: '#4A3728', roughness: 0.92, metalness: 0.0
    });
    const matFoliage = makeMat('mat_balc_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matBlossom = makeMat('mat_balc_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.48, metalness: 0.02
    });
    const matGlass = makeMat('mat_balc_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_balc_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.25,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_balc_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#242A33';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C574';
        ctx.font = `bold ${Math.round(w * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18B', cx, cy + w * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_limestone;
        const fl = rHex(applied.accentColor, p.flame);
        const bl = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_balc_stone) matByName.mat_balc_stone.color.set(p.stone);
        if (matByName.mat_balc_stone_trim) matByName.mat_balc_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_balc_iron) matByName.mat_balc_iron.color.set(p.iron);
        if (matByName.mat_balc_brass) matByName.mat_balc_brass.color.set(p.brass);
        if (matByName.mat_balc_terracotta) matByName.mat_balc_terracotta.color.set(p.terracotta);
        if (matByName.mat_balc_foliage) matByName.mat_balc_foliage.color.set(p.foliage);
        if (matByName.mat_balc_blossom) matByName.mat_balc_blossom.color.set(bl);
        if (matByName.mat_balc_flame) {
            matByName.mat_balc_flame.color.set(fl);
            setDayEmissive(matByName.mat_balc_flame, fl, 0.25);
            setNightEmissive(matByName.mat_balc_flame, fl, 1.65);
        }
    });

    // 1. Rear wall-mount ledger beam (exact 2.000m flat-X mating faces) + back anchor bolts
    const ledgerMesh = markNamedPart(makeMesh(
        'balcony_rear_ledger',
        makeRoundedBox(L.deckW, L.corbelH, L.ledgerD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStoneTrim
    ));
    ledgerMesh.position.set(0, L.corbelH * 0.5, -L.deckD * 0.5 + L.ledgerD * 0.5);
    animGroup.add(ledgerMesh);

    const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.022, 0.006, 1, 2.5));
    const anchorBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.028, 6);
    anchorBoltGeo.rotateX(Math.PI * 0.5);
    for (const [idx, ax] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const plate = makeMesh(`rear_anchor_plate_${idx + 1}`, anchorPlateGeo, matIron);
        plate.position.set(ax, L.corbelH * 0.52, -L.deckD * 0.5 - 0.008);
        const bolt = makeMesh(`rear_anchor_bolt_${idx + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(ax, L.corbelH * 0.52, -L.deckD * 0.5 - 0.022);
        animGroup.add(plate, bolt);
    }
    anchorPlateGeo.dispose();
    anchorBoltGeo.dispose();

    // 2. Sculpted S-scroll stone corbels (cantilever support brackets)
    const corbelSpanZ = L.deckD - L.ledgerD - 0.06;
    const corbelPts = [
        [0.0, 0.0],
        [0.14, 0.0],
        [corbelSpanZ * 0.42, L.corbelH * 0.34],
        [corbelSpanZ * 0.74, L.corbelH * 0.58],
        [corbelSpanZ, L.corbelH * 0.78],
        [corbelSpanZ, L.corbelH + 0.02],
        [0.0, L.corbelH + 0.02]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.13, 0.012, {
        axis: 'x', cornerRadius: 0.014, bevelSegments: 2
    }));
    const corbelStudGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.148, 8);
    corbelStudGeo.rotateZ(Math.PI * 0.5);
    const corbelZ0 = -L.deckD * 0.5 + L.ledgerD - 0.015;
    for (const [ci, cx] of [-0.74, 0.0, 0.74].entries()) {
        const corbel = markNamedPart(makeMesh(`stone_corbel_${ci + 1}`, corbelGeo, matStoneTrim));
        corbel.position.set(cx, 0, corbelZ0);
        const stud = makeMesh(`corbel_rosette_${ci + 1}`, corbelStudGeo, matBrass);
        stud.position.set(cx, L.corbelH * 0.58, corbelZ0 + corbelSpanZ * 0.48);
        animGroup.add(corbel, stud);
    }
    corbelGeo.dispose();
    corbelStudGeo.dispose();

    // 3. Main cantilevered stone deck slab (exact 2.000m flat-X mating faces)
    const deckSlab = markNamedPart(makeMesh(
        'balcony_deck_slab',
        makeRoundedBox(L.deckW, L.slabH, L.deckD, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    deckSlab.position.set(0, L.corbelH + L.slabH * 0.5, 0);
    animGroup.add(deckSlab);

    // Front stepped cornice molding (inset 0.008m from x=±1.0 for zero inter-tile Z-fighting)
    const frontCornice = markNamedPart(makeMesh(
        'balcony_front_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.016, 0.068, 0.056, 0.010, 1, 2.5)),
        matStoneTrim
    ));
    frontCornice.position.set(0, L.slabTopY - 0.036, L.deckD * 0.5 + 0.018);
    animGroup.add(frontCornice);

    // Lower front dentil frieze blocks
    const dentilGeo = makeRoundedBox(0.085, 0.052, 0.042, 0.006, 1, 2.5);
    for (let i = 0; i < 11; i++) {
        const dx = -0.85 + i * 0.17;
        const dentil = makeMesh(`slab_dentil_${i + 1}`, dentilGeo, matStoneTrim);
        dentil.position.set(dx, L.corbelH + 0.038, L.deckD * 0.5 + 0.012);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // Top recessed stone floor inlay + paving tiles (top-down visual interest)
    const floorBorder = markNamedPart(makeMesh(
        'balcony_floor_tray',
        makeRecessedPanel(L.deckW - 0.14, 0.036, L.deckD - 0.14, 0.05, 0.014, 0.005, { upAxis: '+y' }),
        matStoneTrim
    ));
    floorBorder.position.set(0, L.slabTopY + 0.008, 0);
    animGroup.add(floorBorder);

    const tileW = (L.deckW - 0.30) / 4 - 0.014;
    const tileD = (L.deckD - 0.30) / 2 - 0.014;
    const tileGeo = makeRoundedBox(tileW, 0.014, tileD, 0.004, 1, 2.4);
    let tileIdx = 0;
    for (let ix = 0; ix < 4; ix++) {
        for (let iz = 0; iz < 2; iz++) {
            tileIdx++;
            const tx = -((L.deckW - 0.30) * 0.5) + (ix + 0.5) * ((L.deckW - 0.30) / 4);
            const tz = -((L.deckD - 0.30) * 0.5) + (iz + 0.5) * ((L.deckD - 0.30) / 2);
            const tile = makeMesh(`floor_tile_${tileIdx}`, tileGeo, (ix + iz) % 2 === 0 ? matStone : matStoneTrim);
            tile.position.set(tx, L.slabTopY + 0.014, tz);
            animGroup.add(tile);
        }
    }
    tileGeo.dispose();

    // 4. Wrought iron balustrade: 4 main newel posts + plinths + turned brass finials
    const postPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.095, 0.088, 0.010, 1, 2.5));
    const postShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.railH + 0.02, 0.052, 0.010, 1, 2.4));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.038, 0.018], [0.022, 0.032],
        [0.038, 0.058], [0.032, 0.088], [0.012, 0.112], [0, 0.125]
    ], 12);

    const postCoords = [
        { tag: 'fl', x: -L.postHalfX, z: L.frontRailZ, isFront: true },
        { tag: 'fr', x: L.postHalfX, z: L.frontRailZ, isFront: true },
        { tag: 'rl', x: -L.postHalfX, z: L.rearRailZ, isFront: false },
        { tag: 'rr', x: L.postHalfX, z: L.rearRailZ, isFront: false }
    ];
    for (const pc of postCoords) {
        const plinth = makeMesh(`newel_plinth_${pc.tag}`, postPlinthGeo, matIron);
        plinth.position.set(pc.x, L.slabTopY + 0.035, pc.z);
        const shaft = markNamedPart(makeMesh(`newel_post_${pc.tag}`, postShaftGeo, matIron));
        shaft.position.set(pc.x, L.slabTopY + L.railH * 0.5, pc.z);
        animGroup.add(plinth, shaft);

        if (pc.isFront || !hasLanterns) {
            const finial = makeMesh(`newel_finial_${pc.tag}`, finialGeo, matBrass);
            finial.position.set(pc.x, L.slabTopY + L.railH + 0.008, pc.z);
            animGroup.add(finial);
        }
    }
    postPlinthGeo.dispose();
    postShaftGeo.dispose();
    finialGeo.dispose();

    // 5. Horizontal wrought iron rails (front + side returns, cleanly terminated at post inner faces)
    const frontSpanW = L.postHalfX * 2 - 0.032;
    const sideSpanD = L.frontRailZ - L.rearRailZ - 0.032;
    const midSideZ = (L.frontRailZ + L.rearRailZ) * 0.5;
    const botRailY = L.slabTopY + 0.095;
    const lowFriezeY = L.slabTopY + 0.21;
    const topFriezeY = L.slabTopY + L.railH - 0.17;
    const handRailY = L.slabTopY + L.railH;

    const frontHandrail = markNamedPart(makeMesh(
        'balustrade_handrail_front',
        bakeConvexEdgeHighlight(makeRoundedBox(frontSpanW + 0.06, 0.044, 0.068, 0.012, 2, 2.4)),
        matIron
    ));
    frontHandrail.position.set(0, handRailY, L.frontRailZ);
    animGroup.add(frontHandrail);

    const railBarGeoF = makeRoundedBox(frontSpanW, 0.026, 0.034, 0.006, 1, 2.5);
    for (const [ri, ry] of [botRailY, lowFriezeY, topFriezeY].entries()) {
        const bar = makeMesh(`front_rail_bar_${ri + 1}`, railBarGeoF, matIron);
        bar.position.set(0, ry, L.frontRailZ);
        animGroup.add(bar);
    }
    railBarGeoF.dispose();

    const sideHandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060, 0.040, sideSpanD, 0.010, 2, 2.4));
    const sideBarGeo = makeRoundedBox(0.028, 0.024, sideSpanD, 0.005, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sHand = markNamedPart(makeMesh(`balustrade_handrail_${tag}`, sideHandGeo, matIron));
        sHand.position.set(sgn * L.postHalfX, handRailY, midSideZ);
        animGroup.add(sHand);
        for (const [ri, ry] of [botRailY, topFriezeY].entries()) {
            const sBar = makeMesh(`side_rail_${tag}_${ri + 1}`, sideBarGeo, matIron);
            sBar.position.set(sgn * L.postHalfX, ry, midSideZ);
            animGroup.add(sBar);
        }
    }
    sideHandGeo.dispose();
    sideBarGeo.dispose();

    // 6. Vertical wrought iron pickets + brass collar rings
    const picketH = topFriezeY - botRailY + 0.018;
    const picketMidY = (topFriezeY + botRailY) * 0.5;
    const picketGeo = makeRoundedBox(0.018, picketH, 0.018, 0.004, 1, 2.4);
    const collarGeo = makeLatheProfile([
        [0, -0.022], [0.016, -0.022], [0.024, 0], [0.016, 0.022], [0, 0.022]
    ], 10);

    const frontPicketXs = [-0.78, -0.62, -0.46, -0.30, -0.15, 0.15, 0.30, 0.46, 0.62, 0.78];
    for (let i = 0; i < frontPicketXs.length; i++) {
        const px = frontPicketXs[i];
        const picket = makeMesh(`front_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketMidY, L.frontRailZ);
        animGroup.add(picket);
        if (i % 2 === 0) {
            const col = makeMesh(`front_picket_collar_${i + 1}`, collarGeo, matBrass);
            col.position.set(px, picketMidY, L.frontRailZ);
            animGroup.add(col);
        }
    }

    const sidePicketCount = Math.max(3, Math.round(sideSpanD / 0.19));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        for (let i = 0; i < sidePicketCount; i++) {
            const t = (i + 1) / (sidePicketCount + 1);
            const pz = L.rearRailZ + 0.03 + t * (sideSpanD - 0.06);
            const sp = makeMesh(`side_picket_${tag}_${i + 1}`, picketGeo, matIron);
            sp.position.set(sgn * L.postHalfX, picketMidY, pz);
            animGroup.add(sp);
        }
    }
    picketGeo.dispose();
    collarGeo.dispose();

    // 7. Hero forged wrought iron S-scroll filigree bays + upper frieze rings + central brass medallion
    const scrollBayH = topFriezeY - lowFriezeY;
    const scrollBotY = lowFriezeY + 0.01;
    const scrollTopY = topFriezeY - 0.01;
    const rScroll = 0.010;
    const scrollCenters = [-0.62, 0.0, 0.62];
    for (let bi = 0; bi < scrollCenters.length; bi++) {
        const cx = scrollCenters[bi];
        const span = bi === 1 ? 0.14 : 0.13;
        for (const sgn of [-1, 1]) {
            const pts = [
                [cx + sgn * span * 0.35, scrollBotY + scrollBayH * 0.12, L.frontRailZ],
                [cx + sgn * span * 0.92, scrollBotY + scrollBayH * 0.08, L.frontRailZ],
                [cx + sgn * span * 0.85, scrollBotY + scrollBayH * 0.34, L.frontRailZ],
                [cx + sgn * span * 0.22, scrollBotY + scrollBayH * 0.50, L.frontRailZ],
                [cx + sgn * span * 0.85, scrollBotY + scrollBayH * 0.68, L.frontRailZ],
                [cx + sgn * span * 0.92, scrollTopY - scrollBayH * 0.08, L.frontRailZ],
                [cx + sgn * span * 0.35, scrollTopY - scrollBayH * 0.12, L.frontRailZ]
            ];
            const sGeo = makeTaperedTube(pts, rScroll, 14, 6, { profile: 'rect', aspect: 1.25 });
            const sMesh = makeMesh(`iron_scroll_${bi + 1}_${sgn < 0 ? 'l' : 'r'}`, sGeo, matIron);
            animGroup.add(sMesh);
            sGeo.dispose();
        }
    }

    // Upper frieze forged iron rings
    const friezeMidY = (handRailY + topFriezeY) * 0.5;
    const rRing = Math.max(0.042, (handRailY - topFriezeY) * 0.36);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0085, 6, 14);
    for (let i = 0; i < 8; i++) {
        const rx = -0.77 + i * 0.22;
        const ring = makeMesh(`frieze_ring_${i + 1}`, ringGeo, matIron);
        ring.position.set(rx, friezeMidY, L.frontRailZ);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    // Central gilded brass crest medallion + circular heraldic plaque decal
    const medGeo = makeLatheProfile([
        [0, -0.018], [0.115, -0.018], [0.125, -0.006], [0.125, 0.008], [0.108, 0.020], [0, 0.020]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('balcony_center_medallion', medGeo, matBrass));
    medallion.position.set(0, scrollBotY + scrollBayH * 0.5, L.frontRailZ + 0.006);
    animGroup.add(medallion);
    medGeo.dispose();

    mountSurfaceDecal('balcony_crest_plaque', medallion, matCrestDecal, [0.185, 0.185], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 8. Conditional Structure 1: Hanging wrought iron flower boxes with foliage & blossoms
    if (hasFlowerBoxes) {
        const boxW = 0.52;
        const boxH = 0.17;
        const boxD = 0.18;
        const boxY = handRailY - 0.14;
        const boxZ = L.frontRailZ + 0.135;

        const terraGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014, { segments: 2, smoothness: 2.4, taper: 1.12 }));
        const soilGeo = makeRoundedBox(boxW - 0.04, 0.032, boxD - 0.04, 0.008, 1, 2.5);
        const cageBarGeo = makeRoundedBox(boxW + 0.032, 0.016, boxD + 0.032, 0.004, 1, 2.6);

        for (const [fi, fx] of [-0.48, 0.48].entries()) {
            const tag = fi === 0 ? 'l' : 'r';
            const planter = markNamedPart(makeMesh(`flower_box_${tag}`, terraGeo, matTerracotta));
            planter.position.set(fx, boxY, boxZ);
            const soil = makeMesh(`flower_soil_${tag}`, soilGeo, matSoil);
            soil.position.set(fx, boxY + boxH * 0.42, boxZ);
            const cageTop = makeMesh(`flower_cage_top_${tag}`, cageBarGeo, matIron);
            cageTop.position.set(fx, boxY + boxH * 0.28, boxZ);
            const cageBot = makeMesh(`flower_cage_bot_${tag}`, cageBarGeo, matIron);
            cageBot.position.set(fx, boxY - boxH * 0.36, boxZ);
            animGroup.add(planter, soil, cageTop, cageBot);

            // Forged iron hanging hooks over the handrail + lower brace strut
            for (const hs of [-1, 1]) {
                const hx = fx + hs * (boxW * 0.34);
                const hookPts = [
                    [hx, boxY - boxH * 0.36, boxZ - boxD * 0.48],
                    [hx, boxY + boxH * 0.35, boxZ - boxD * 0.48],
                    [hx, handRailY + 0.028, L.frontRailZ + 0.022],
                    [hx, handRailY + 0.028, L.frontRailZ - 0.024],
                    [hx, handRailY - 0.035, L.frontRailZ - 0.036]
                ];
                const hGeo = makeTaperedTube(hookPts, 0.008, 10, 6, { profile: 'rect' });
                const hMesh = makeMesh(`flower_hook_${tag}_${hs < 0 ? 'a' : 'b'}`, hGeo, matIron);
                animGroup.add(hMesh);
                hGeo.dispose();

                makeStrutBetween(
                    `flower_brace_${tag}_${hs < 0 ? 'a' : 'b'}`,
                    [hx, boxY - boxH * 0.38, boxZ - boxD * 0.36],
                    [hx, boxY - boxH * 0.62, L.frontRailZ],
                    0.007, matIron, { embed: 0.012, parent: animGroup }
                );
            }

            // Lush foliage mounds + colorful blossom clusters
            for (let k = 0; k < 5; k++) {
                const u = (k - 2) / 2.2;
                const lx = fx + u * (boxW * 0.38) + (rand() - 0.5) * 0.03;
                const lz = boxZ + (rand() - 0.5) * 0.05;
                const ly = boxY + boxH * 0.56 + (k % 2) * 0.025;
                const leafGeo = makeSmoothBlob(0.068 + rand() * 0.018, {
                    wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 31 + fi * 17 + k
                });
                const leaf = makeMesh(`flower_foliage_${tag}_${k + 1}`, leafGeo, matFoliage);
                leaf.position.set(lx, ly, lz);
                leaf.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
                animGroup.add(leaf);
                leafGeo.dispose();

                if (k % 2 === 0 || k === 3) {
                    const blGeo = makeSmoothBlob(0.032, { wSeg: 7, hSeg: 5, amp: 0.15, freq: 3.0, seed: 91 + fi * 13 + k });
                    const blossom = makeMesh(`flower_blossom_${tag}_${k + 1}`, blGeo, matBlossom);
                    blossom.position.set(lx + (rand() - 0.5) * 0.03, ly + 0.048, lz + 0.018);
                    animGroup.add(blossom);
                    blGeo.dispose();
                }
            }
        }
        terraGeo.dispose();
        soilGeo.dispose();
        cageBarGeo.dispose();
    }

    // 9. Conditional Structure 2: Twin Victorian wrought iron post lanterns on rear newels
    if (hasLanterns) {
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.042, 0], [0.052, 0.025], [0.068, 0.048], [0, 0.048]
        ], 8);
        const lanRoofGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.072, 0.042], [0.028, 0.088], [0.014, 0.108], [0, 0.125]
        ], 8);
        const lanGlassGeo = makeRoundedBox(0.112, 0.165, 0.112, 0.008, { segments: 1, smoothness: 2.5, taper: 1.16 });
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const lx = sgn * L.postHalfX;
            const lz = L.rearRailZ;
            const ly0 = L.slabTopY + L.railH + 0.006;

            const lBase = markNamedPart(makeMesh(`lantern_base_${tag}`, lanBaseGeo, matIron));
            lBase.position.set(lx, ly0, lz);
            const lGlass = makeMesh(`lantern_glass_${tag}`, lanGlassGeo, matGlass, false);
            lGlass.position.set(lx, ly0 + 0.128, lz);
            const lFlame = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
            lFlame.position.set(lx, ly0 + 0.118, lz);
            const lRoof = markNamedPart(makeMesh(`lantern_roof_${tag}`, lanRoofGeo, matIron));
            lRoof.position.set(lx, ly0 + 0.208, lz);
            animGroup.add(lBase, lGlass, lFlame, lRoof);

            for (const [mi, [mx, mz]] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].entries()) {
                makeStrutBetween(
                    `lantern_mullion_${tag}_${mi + 1}`,
                    [lx + mx * 0.052, ly0 + 0.044, lz + mz * 0.052],
                    [lx + mx * 0.064, ly0 + 0.212, lz + mz * 0.064],
                    0.006, matIron, { embed: 0.008, parent: animGroup }
                );
            }
        }
        lanBaseGeo.dispose();
        lanRoofGeo.dispose();
        lanGlassGeo.dispose();
        flameGeo.dispose();
    }

    // 10. Standard 2m modular snap sockets + balcony deck prop socket + analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('balcony_floor', animGroup, [0, L.slabTopY + 0.022, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([ledgerMesh, deckSlab], { name: 'col_balcony_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_balcony_railing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.slabTopY + L.railH * 0.5, L.frontRailZ],
        halfExtents: [L.postHalfX + 0.04, L.railH * 0.5, 0.06],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}