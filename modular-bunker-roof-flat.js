// Asset: modular_bunker_roof_flat | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m reinforced concrete flat bunker roof tile with recessed armored deck,
// configurable parapet perimeter, lifting lugs, cable conduits, stencil decal, and optional blast vent.

export const meta = {
    id: 'modular_bunker_roof_flat',
    name: 'Modular Bunker Roof Flat',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'rooftop_mount'],
    sceneTags: ['bunker', 'roof', 'flat', 'modular', 'concrete', 'industrial', 'military', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_concrete', options: ['bunker_concrete', 'desert_outpost', 'arctic_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.26, min: 0.22, max: 0.38, step: 0.04 },
        parapetStyle: { type: 'select', group: 'structure', default: 'low_parapet', options: ['flush_curb', 'low_parapet', 'castellated_wall'] },
        hasBlastVent: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Bunker Roof',
            values: { colorway: 'bunker_concrete', accentColor: '', slabThickness: 0.26, parapetStyle: 'low_parapet', hasBlastVent: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flush Deck',
            values: { colorway: 'bunker_concrete', accentColor: '', slabThickness: 0.22, parapetStyle: 'flush_curb', hasBlastVent: false, nightMode: false }
        },
        grand_max: {
            label: 'Fortified Desert Bastion',
            values: { colorway: 'desert_outpost', accentColor: '', slabThickness: 0.38, parapetStyle: 'castellated_wall', hasBlastVent: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Beacon Deck',
            values: { colorway: 'bunker_concrete', accentColor: '#00E5FF', slabThickness: 0.30, parapetStyle: 'flush_curb', hasBlastVent: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Castellated Roof',
            values: { colorway: 'arctic_bastion', accentColor: '#FF9E2C', slabThickness: 0.34, parapetStyle: 'castellated_wall', hasBlastVent: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bunker_wall_slit',
        'modular_bunker_blast_door',
        'modular_bunker_corner_pillar',
        'modular_bunker_floor_grate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_concrete', 'desert_outpost', 'arctic_bastion'], 'bunker_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.22, 0.38, 0.26);
    const parapetStyle = pick(options.parapetStyle, ['flush_curb', 'low_parapet', 'castellated_wall'], 'low_parapet');
    const hasBlastVent = options.hasBlastVent !== undefined ? Boolean(options.hasBlastVent) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, parapetStyle, hasBlastVent, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_concrete: {
            concrete: '#777F88',
            trim: '#565D66',
            steel: '#9AA6B2',
            iron: '#3B424B',
            hazard: '#D4A24C',
            beacon: '#FF9E2C'
        },
        desert_outpost: {
            concrete: '#BFA98A',
            trim: '#8E795E',
            steel: '#999287',
            iron: '#443E37',
            hazard: '#C96A3B',
            beacon: '#FF9E2C'
        },
        arctic_bastion: {
            concrete: '#C8D3DC',
            trim: '#8B9AA8',
            steel: '#A9B8C6',
            iron: '#36414D',
            hazard: '#2F6FD6',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const parapetH = parapetStyle === 'castellated_wall' ? 0.34 : (parapetStyle === 'low_parapet' ? 0.20 : 0.065);
    const merlonH = parapetStyle === 'castellated_wall' ? 0.14 : 0.0;
    const ventH = hasBlastVent ? 0.34 : 0.0;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        deckW: 1.72,
        deckD: 1.72,
        deckH: 0.08,
        deckEmbed: 0.015,
        deckRecess: 0.044,
        deckBorder: 0.12,
        deckRimY: slabThickness + 0.065,
        deckFloorY: slabThickness + 0.021,
        parapetOuter: 0.992,
        parapetThick: 0.108,
        parapetH,
        merlonH,
        ventW: 0.72,
        ventD: 0.62,
        ventH,
        ventX: 0.12,
        ventZ: -0.14,
        totalH: slabThickness + Math.max(parapetH + merlonH, 0.065 + ventH),
        mountTopY: slabThickness + (hasBlastVent ? 0.021 + ventH : 0.065),
        smoothness: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_bunker_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.50,
        metalness: 0.08
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A30';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.save();
        ctx.beginPath();
        ctx.rect(26, 26, w - 52, 42);
        ctx.clip();
        ctx.fillStyle = pal.hazard;
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 26);
            ctx.lineTo(sx + 18, 26);
            ctx.lineTo(sx - 6, 68);
            ctx.lineTo(sx - 24, 68);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#E8EEF2';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // ROOF', w * 0.5, h * 0.54, w - 72);

        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('LOAD MAX 12T - BLAST DECK', w * 0.5, h * 0.78, w - 72);
    }, {
        width: 512,
        height: 256,
        roughness: 0.62,
        metalness: 0.08,
        transparent: true,
        alphaTest: 0.2
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_iron) matByName.mat_bunker_iron.color.set(p.iron);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_bunker_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_bunker_beacon, bHex, 1.55);
        }
    });

    const roofSlabGeo = makeRoundedBox(L.tileW, L.slabH, L.tileD, 0.012, {
        segments: 2,
        smoothness: L.smoothness,
        flatAxes: ['x', 'z']
    });
    const roofSlab = markNamedPart(makeMesh('bunker_roof_slab', roofSlabGeo, matConcrete));
    roofSlab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(roofSlab);
    roofSlabGeo.dispose();

    const recessedDeckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, L.deckBorder, L.deckRecess, 0.012, { upAxis: '+y' });
    const recessedDeck = markNamedPart(makeMesh('roof_recessed_deck', recessedDeckGeo, matTrim));
    recessedDeck.position.set(0, L.slabH - L.deckEmbed + L.deckH * 0.5, 0);
    animGroup.add(recessedDeck);
    recessedDeckGeo.dispose();

    const plateLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.044, 0.36, 0.010, 2, L.smoothness));
    const plateL = markNamedPart(makeMesh('deck_armor_plate_l', plateLGeo, matSteel));
    plateL.position.set(-0.36, L.deckFloorY + 0.012, 0.44);
    animGroup.add(plateL);
    plateLGeo.dispose();

    mountSurfaceDecal('roof_sector_stencil', plateL, matStencil, [0.46, 0.24], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const plateRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.044, 0.36, 0.010, 2, L.smoothness));
    const plateR = markNamedPart(makeMesh('deck_armor_plate_r', plateRGeo, matSteel));
    plateR.position.set(0.38, L.deckFloorY + 0.012, 0.44);
    animGroup.add(plateR);
    plateRGeo.dispose();

    const ribGeo = makeRoundedBox(1.44, 0.026, 0.064, 0.008, 1, L.smoothness);
    for (const [idx, rz] of [[-0.58], [0.21]].entries()) {
        const rib = makeMesh(`expansion_rib_${idx + 1}`, ribGeo, matIron);
        rib.position.set(0, L.deckFloorY + 0.005, rz[0]);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rBolt = 0.018;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022, 6);
    const boltCoords = [
        [-0.58, 0.56], [-0.14, 0.56], [-0.58, 0.32], [-0.14, 0.32],
        [0.20, 0.56], [0.56, 0.56], [0.20, 0.32], [0.56, 0.32]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`deck_plate_bolt_${i + 1}`, boltGeo, matIron);
        bolt.position.set(boltCoords[i][0], L.deckFloorY + 0.036, boltCoords[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.030, 0.16, 0.008, 1, L.smoothness));
    const rLug = 0.036;
    const lugGeo = new THREE.TorusGeometry(rLug, 0.013, 6, 12);
    const corners = [[-0.77, -0.77], [0.77, -0.77], [-0.77, 0.77], [0.77, 0.77]];
    for (let i = 0; i < corners.length; i++) {
        const [cx, cz] = corners[i];
        const gusset = makeMesh(`corner_anchor_plate_${i + 1}`, gussetGeo, matIron);
        gusset.position.set(cx, L.deckRimY + 0.005, cz);
        animGroup.add(gusset);

        const lug = makeMesh(`lifting_lug_${i + 1}`, lugGeo, matHazard);
        lug.position.set(cx, L.deckRimY + 0.034, cz);
        lug.rotation.y = (cx * cz > 0) ? Math.PI * 0.25 : -Math.PI * 0.25;
        animGroup.add(lug);
    }
    gussetGeo.dispose();
    lugGeo.dispose();

    const scupperGeo = makeRoundedBox(0.22, 0.032, 0.09, 0.008, 1, L.smoothness);
    const scupperSpecs = [
        [0, 0.80, 0],
        [0, -0.80, 0],
        [0.80, 0, Math.PI * 0.5],
        [-0.80, 0, Math.PI * 0.5]
    ];
    for (let i = 0; i < scupperSpecs.length; i++) {
        const [sx, sz, sRotY] = scupperSpecs[i];
        const scupper = makeMesh(`drainage_scupper_${i + 1}`, scupperGeo, matIron);
        scupper.position.set(sx, L.deckRimY + 0.004, sz);
        scupper.rotation.y = sRotY;
        animGroup.add(scupper);
    }
    scupperGeo.dispose();

    const rPipe = 0.022;
    const conduitPoints = [
        [0.78, L.deckRimY + 0.018, -0.58],
        [0.78, L.deckRimY + 0.018, -0.18],
        [0.78, L.deckRimY + 0.018, 0.18],
        [0.78, L.deckRimY + 0.018, 0.58]
    ];
    const conduitGeo = makeTaperedTube(conduitPoints, rPipe, 12, 8);
    const conduitA = markNamedPart(makeMesh('rooftop_conduit_a', conduitGeo, matSteel));
    animGroup.add(conduitA);
    conduitGeo.dispose();

    const conduitPointsB = [
        [0.73, L.deckRimY + 0.016, -0.54],
        [0.73, L.deckRimY + 0.016, 0.54]
    ];
    const conduitGeoB = makeTaperedTube(conduitPointsB, 0.015, 8, 8);
    const conduitB = makeMesh('rooftop_conduit_b', conduitGeoB, matHazard);
    animGroup.add(conduitB);
    conduitGeoB.dispose();

    const clampGeo = makeRoundedBox(0.11, 0.044, 0.036, 0.006, 1, L.smoothness);
    for (let i = 0; i < 3; i++) {
        const cz = -0.40 + i * 0.40;
        const cl = makeMesh(`conduit_clamp_${i + 1}`, clampGeo, matIron);
        cl.position.set(0.755, L.deckRimY + 0.014, cz);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.062, 0.032], [0.046, 0.044], [0, 0.044]], 10);
    const beaconBase = markNamedPart(makeMesh('status_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(-0.78, L.deckRimY - 0.010, -0.46);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.038;
    const beaconLensGeo = makeLatheProfile([[0, 0], [rBeacon, 0], [rBeacon * 0.96, 0.042], [rBeacon * 0.65, 0.062], [0, 0.066]], 10);
    const beaconLens = markNamedPart(makeMesh('status_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(-0.78, L.deckRimY + 0.028, -0.46);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCageGeo = new THREE.TorusGeometry(0.046, 0.008, 6, 10);
    const beaconCage = makeMesh('status_beacon_cage', beaconCageGeo, matSteel);
    beaconCage.position.set(-0.78, L.deckRimY + 0.056, -0.46);
    beaconCage.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconCage);
    beaconCageGeo.dispose();

    const pSpanX = L.parapetOuter * 2.0;
    const pSpanZ = pSpanX - L.parapetThick * 2.0;
    const pCenter = L.parapetOuter - L.parapetThick * 0.5;
    const pMat = parapetStyle === 'flush_curb' ? matTrim : matConcrete;

    const curbXGeo = bakeConvexEdgeHighlight(makeRoundedBox(pSpanX, L.parapetH + 0.016, L.parapetThick, 0.012, 2, L.smoothness));
    const curbZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick, L.parapetH + 0.016, pSpanZ, 0.012, 2, L.smoothness));
    for (const [sgn, tag] of [[-1, 'back'], [1, 'front']]) {
        const wallX = markNamedPart(makeMesh(`parapet_wall_${tag}`, curbXGeo, pMat));
        wallX.position.set(0, L.slabH + L.parapetH * 0.5 - 0.008, sgn * pCenter);
        animGroup.add(wallX);
    }
    for (const [sgn, tag] of [[-1, 'right'], [1, 'left']]) {
        const wallZ = markNamedPart(makeMesh(`parapet_wall_${tag}`, curbZGeo, pMat));
        wallZ.position.set(sgn * pCenter, L.slabH + L.parapetH * 0.5 - 0.008, 0);
        animGroup.add(wallZ);
    }
    curbXGeo.dispose();
    curbZGeo.dispose();

    if (parapetStyle === 'low_parapet' || parapetStyle === 'castellated_wall') {
        const capXGeo = makeRoundedBox(pSpanX - 0.024, 0.036, L.parapetThick + 0.016, 0.008, 1, L.smoothness);
        const capZGeo = makeRoundedBox(L.parapetThick + 0.016, 0.036, pSpanZ - 0.024, 0.008, 1, L.smoothness);
        for (const [sgn, tag] of [[-1, 'back'], [1, 'front']]) {
            const cap = makeMesh(`parapet_cap_${tag}`, capXGeo, matTrim);
            cap.position.set(0, L.slabH + L.parapetH + 0.010, sgn * pCenter);
            animGroup.add(cap);
        }
        for (const [sgn, tag] of [[-1, 'right'], [1, 'left']]) {
            const cap = makeMesh(`parapet_cap_${tag}`, capZGeo, matTrim);
            cap.position.set(sgn * pCenter, L.slabH + L.parapetH + 0.010, 0);
            animGroup.add(cap);
        }
        capXGeo.dispose();
        capZGeo.dispose();

        const bollardW = 0.148;
        const bollardPos = L.parapetOuter - bollardW * 0.5;
        const bollardH = L.parapetH + 0.068;
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(bollardW, bollardH, bollardW, 0.014, 2, L.smoothness));
        const bCorners = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
        for (let i = 0; i < bCorners.length; i++) {
            const [sx, sz] = bCorners[i];
            const bollard = makeMesh(`parapet_corner_bollard_${i + 1}`, bollardGeo, matTrim);
            bollard.position.set(sx * bollardPos, L.slabH + bollardH * 0.5 - 0.010, sz * bollardPos);
            animGroup.add(bollard);
        }
        bollardGeo.dispose();
    }

    if (parapetStyle === 'castellated_wall') {
        const merlonXGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.merlonH + 0.016, L.parapetThick + 0.012, 0.010, 2, L.smoothness));
        const merlonZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick + 0.012, L.merlonH + 0.016, 0.36, 0.010, 2, L.smoothness));
        const merlonOffsets = [-0.42, 0.42];
        for (let i = 0; i < merlonOffsets.length; i++) {
            const mo = merlonOffsets[i];
            for (const [sgn, tag] of [[-1, 'back'], [1, 'front']]) {
                const mx = makeMesh(`parapet_merlon_${tag}_${i + 1}`, merlonXGeo, matConcrete);
                mx.position.set(mo, L.slabH + L.parapetH + L.merlonH * 0.5 + 0.012, sgn * pCenter);
                animGroup.add(mx);
            }
            for (const [sgn, tag] of [[-1, 'right'], [1, 'left']]) {
                const mz = makeMesh(`parapet_merlon_${tag}_${i + 1}`, merlonZGeo, matConcrete);
                mz.position.set(sgn * pCenter, L.slabH + L.parapetH + L.merlonH * 0.5 + 0.012, mo);
                animGroup.add(mz);
            }
        }
        merlonXGeo.dispose();
        merlonZGeo.dispose();
    }

    let ventGroup = null;
    if (hasBlastVent) {
        ventGroup = makeGroup('blast_vent_assembly');
        ventGroup.position.set(L.ventX, L.deckFloorY, L.ventZ);
        animGroup.add(ventGroup);

        const flangeGeo = makeRoundedBox(L.ventW + 0.08, 0.044, L.ventD + 0.08, 0.010, 1, L.smoothness);
        const flange = markNamedPart(makeMesh('blast_vent_flange', flangeGeo, matIron));
        flange.position.set(0, 0.012, 0);
        ventGroup.add(flange);
        flangeGeo.dispose();

        const shroudProfile = [
            [-L.ventD * 0.5, 0],
            [L.ventD * 0.5, 0],
            [L.ventD * 0.42, L.ventH],
            [-L.ventD * 0.42, L.ventH]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudProfile, L.ventW, 0.016, {
            axis: 'x',
            cornerRadius: 0.018,
            bevelSegments: 2
        }));
        const shroud = markNamedPart(makeMesh('blast_vent_shroud', shroudGeo, matSteel));
        shroud.position.set(0, 0.020, 0);
        ventGroup.add(shroud);
        shroudGeo.dispose();

        const capGeo = makeRoundedBox(L.ventW * 0.86, 0.036, L.ventD * 0.78, 0.010, 2, L.smoothness);
        const cap = markNamedPart(makeMesh('blast_vent_top_cap', capGeo, matIron));
        cap.position.set(0, L.ventH + 0.022, 0);
        ventGroup.add(cap);
        capGeo.dispose();

        const louverGeo = makeRoundedBox(L.ventW * 0.78, 0.026, 0.056, 0.005, 1, L.smoothness);
        for (const [sgn, tag] of [[-1, 'back'], [1, 'front']]) {
            for (let li = 0; li < 3; li++) {
                const ly = 0.085 + li * 0.072;
                const lz = sgn * (L.ventD * 0.45 - li * 0.010);
                const blade = makeMesh(`vent_louver_${tag}_${li + 1}`, louverGeo, matIron);
                blade.position.set(0, ly, lz);
                blade.rotation.x = sgn * 0.36;
                ventGroup.add(blade);
            }
        }
        louverGeo.dispose();

        const rollPts = [
            [-L.ventW * 0.44, 0.02, 0],
            [-L.ventW * 0.44, L.ventH + 0.075, 0],
            [0, L.ventH + 0.085, 0],
            [L.ventW * 0.44, L.ventH + 0.075, 0],
            [L.ventW * 0.44, 0.02, 0]
        ];
        const rollBarGeo = makeTaperedTube(rollPts, 0.018, 16, 8);
        for (const [sgn, tag] of [[-1, 'back'], [1, 'front']]) {
            const bar = makeMesh(`vent_roll_bar_${tag}`, rollBarGeo, matHazard);
            bar.position.set(0, 0, sgn * (L.ventD * 0.30));
            ventGroup.add(bar);
        }
        rollBarGeo.dispose();

        const statusStripGeo = makeRoundedBox(L.ventW * 0.44, 0.024, 0.024, 0.005, 1, L.smoothness);
        const statusStrip = makeMesh('vent_status_strip', statusStripGeo, matBeacon, false);
        statusStrip.position.set(0, L.ventH - 0.012, L.ventD * 0.435);
        ventGroup.add(statusStrip);
        statusStripGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.mountTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(roofSlab, { name: 'col_roof_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (ventGroup) {
        addAutoCollider(ventGroup, { name: 'col_blast_vent', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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