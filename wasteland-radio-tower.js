// Asset: wasteland_radio_tower | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi post-apocalyptic salvage radio tower on reinforced concrete plinth with bunker, tapered steel lattice, catwalk deck, rotating dish, and aviation spire.

export const meta = {
    id: 'wasteland_radio_tower',
    name: 'Post-Apocalyptic Radio Tower',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['radio_tower', 'post_apocalyptic', 'wasteland', 'outpost', 'communications', 'tower', 'salvage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_wasteland', options: ['rust_wasteland', 'desert_salvage', 'toxic_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        towerTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasGeneratorAndDeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Outpost Tower', values: { colorway: 'rust_wasteland', accentColor: '', towerHeight: 1.0, towerTiers: 3, hasGeneratorAndDeck: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrap Relay Post', values: { colorway: 'desert_salvage', accentColor: '', towerHeight: 0.85, towerTiers: 2, hasGeneratorAndDeck: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Broadcast Spire', values: { colorway: 'rust_wasteland', accentColor: '', towerHeight: 1.15, towerTiers: 4, hasGeneratorAndDeck: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Signal Beacon', values: { colorway: 'toxic_bunker', accentColor: '#FF4B2B', towerHeight: 1.05, towerTiers: 3, hasGeneratorAndDeck: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Desert Mast', values: { colorway: 'desert_salvage', accentColor: '#FF9E2C', towerHeight: 1.1, towerTiers: 4, hasGeneratorAndDeck: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wasteland_scrap_barricade', 'wasteland_diesel_generator', 'wasteland_water_cistern', 'wasteland_watchtower_shack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_wasteland', 'desert_salvage', 'toxic_bunker'], 'rust_wasteland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.85, 1.15, 1.0);
    const towerTiers = clampInt(options.towerTiers, 2, 4, 3);
    const hasGeneratorAndDeck = options.hasGeneratorAndDeck !== undefined ? Boolean(options.hasGeneratorAndDeck) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, towerTiers, hasGeneratorAndDeck, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_wasteland: {
            concrete: '#6F7378', bunker: '#4A665E', lattice: '#A84E32',
            iron: '#3A414A', brass: '#D49A42', cloth: '#9E4738',
            sandbag: '#8C7A5B', glow: '#FF4B2B', crt: '#FF9E2C'
        },
        desert_salvage: {
            concrete: '#B59E82', bunker: '#7D6A52', lattice: '#C45B38',
            iron: '#3E3B37', brass: '#D4A24C', cloth: '#B85A34',
            sandbag: '#9E8C6E', glow: '#FF9E2C', crt: '#FFBE42'
        },
        toxic_bunker: {
            concrete: '#5C636A', bunker: '#465947', lattice: '#C4962E',
            iron: '#2E343C', brass: '#9BA8B4', cloth: '#7A3E36',
            sandbag: '#6F6D58', glow: '#3BFF6B', crt: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_wasteland;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 1.65 * S * towerHeight;
    const latticeTotalH = tierH * towerTiers;
    const plinthH = 0.30 * S;
    const padH = 0.14 * S;
    const padTopY = plinthH + padH - 0.02 * S;
    const bunkerH = 2.05 * S;
    const latticeBaseY = padTopY;
    const latticeTopY = latticeBaseY + latticeTotalH;
    const crownH = 0.56 * S;
    const crownTopY = latticeTopY + crownH;
    const spireH = 2.65 * S * towerHeight;
    const deckY = latticeBaseY + tierH * Math.max(1, towerTiers - 1);

    const L = strictLayout({
        S,
        towerTiers,
        hasGeneratorAndDeck,
        plinthW: 5.4 * S,
        plinthH,
        plinthD: 5.0 * S,
        padW: 4.5 * S,
        padH,
        padD: 4.1 * S,
        padTopY,
        bunkerW: 2.35 * S,
        bunkerH,
        bunkerD: 2.15 * S,
        tierH,
        latticeBaseY,
        latticeTotalH,
        latticeTopY,
        baseLegHalfX: 1.52 * S,
        baseLegHalfZ: 1.42 * S,
        topLegHalfX: 0.56 * S,
        topLegHalfZ: 0.52 * S,
        deckY,
        deckW: 2.45 * S,
        deckD: 2.35 * S,
        crownW: 1.38 * S,
        crownH,
        crownD: 1.32 * S,
        crownTopY,
        dishHubY: crownTopY + 0.42 * S,
        rDish: 0.68 * S,
        spireH,
        rMastBase: 0.11 * S,
        rMastTip: 0.032 * S,
        beaconY: crownTopY + spireH + 0.18 * S,
        rBeacon: 0.16 * S,
        flagAnchorX: 0.52 * S,
        flagAnchorY: latticeTopY - 0.32 * S,
        flagAnchorZ: -0.44 * S
    });

    const weather = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matConcrete = makeMat('mat_rt_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.89, metalness: 0.02, weathering: weather });
    const matBunker = makeMat('mat_rt_bunker', 'primary_surface', { color: pal.bunker, roughness: 0.62, metalness: 0.24, microKind: 'panel_lines', weathering: weather });
    const matLattice = makeMat('mat_rt_lattice', 'primary_surface', { color: pal.lattice, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.72, weathering: weather });
    const matIron = makeMat('mat_rt_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_rt_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSandbag = makeMat('mat_rt_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matFlag = makeMat('mat_rt_flag', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlass = makeMat('mat_rt_glass', 'glass_clear', { color: '#C6E6F2', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.48, depthWrite: false });
    const matBeacon = makeMat('mat_rt_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCrt = makeMat('mat_rt_crt', 'emissive_core', {
        color: pal.crt, roughness: 0.14, metalness: 0.06,
        emissive: pal.crt, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.crt, dayEmissiveIntensity: 0.25, nightEmissive: pal.crt, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_wasteland;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rt_concrete) matByName.mat_rt_concrete.color.set(p.concrete);
        if (matByName.mat_rt_bunker) matByName.mat_rt_bunker.color.set(p.bunker);
        if (matByName.mat_rt_lattice) matByName.mat_rt_lattice.color.set(p.lattice);
        if (matByName.mat_rt_iron) matByName.mat_rt_iron.color.set(p.iron);
        if (matByName.mat_rt_brass) matByName.mat_rt_brass.color.set(p.brass);
        if (matByName.mat_rt_sandbag) matByName.mat_rt_sandbag.color.set(p.sandbag);
        if (matByName.mat_rt_flag) matByName.mat_rt_flag.color.set(p.cloth);
        if (matByName.mat_rt_beacon) {
            matByName.mat_rt_beacon.color.set(g);
            setDayEmissive(matByName.mat_rt_beacon, g, 0.34);
            setNightEmissive(matByName.mat_rt_beacon, g, 1.65);
        }
        if (matByName.mat_rt_crt) {
            matByName.mat_rt_crt.color.set(p.crt);
            setDayEmissive(matByName.mat_rt_crt, p.crt, 0.25);
            setNightEmissive(matByName.mat_rt_crt, p.crt, 1.35);
        }
    });

    const evalLegXY = (t) => [
        L.baseLegHalfX + (L.topLegHalfX - L.baseLegHalfX) * t,
        L.baseLegHalfZ + (L.topLegHalfZ - L.baseLegHalfZ) * t
    ];

    // 1. Concrete Diorama Plinth, Stepped Pad & Footings
    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pad = markNamedPart(makeMesh('tower_concrete_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.05 * S, 2, 2.5), matIron));
    pad.position.set(0, L.plinthH + L.padH * 0.5 - 0.02 * S, 0);
    animGroup.add(pad);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.56 * S, 0.05 * S, 2, 2.5, 0.84));
    const footPlateGeo = makeRoundedBox(0.42 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fBlock = makeMesh(`tower_footing_${tag}`, footGeo, matConcrete);
            fBlock.position.set(sx * L.baseLegHalfX, L.padTopY + 0.14 * S, sz * L.baseLegHalfZ);
            const fPlate = makeMesh(`tower_footplate_${tag}`, footPlateGeo, matIron);
            fPlate.position.set(sx * L.baseLegHalfX, L.padTopY + 0.34 * S, sz * L.baseLegHalfZ);
            animGroup.add(fBlock, fPlate);
        }
    }
    footGeo.dispose();
    footPlateGeo.dispose();

    // Salvage sandbag barricade on front-right plinth corner
    const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.55, scaleY: 0.56, scaleZ: 0.92, seed: 17 });
    for (const [bi, bx, by, bz, ry] of [
        [1, -1.55 * S, L.plinthH + 0.10 * S, 1.88 * S, 0.18],
        [2, -0.96 * S, L.plinthH + 0.10 * S, 1.94 * S, -0.12],
        [3, -1.25 * S, L.plinthH + 0.31 * S, 1.90 * S, 0.05],
        [4, 1.52 * S, L.plinthH + 0.10 * S, -1.86 * S, -0.22]
    ]) {
        const bag = makeMesh(`plinth_sandbag_${bi}`, bagGeo, matSandbag);
        bag.position.set(bx, by, bz);
        bag.rotation.set((rand() - 0.5) * 0.05, ry, (rand() - 0.5) * 0.05);
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // 2. Fortified Communications Bunker
    const bunkerBody = markNamedPart(makeMesh('bunker_main_body', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.08 * S, 2, 2.45, 0.94)), matBunker));
    bunkerBody.position.set(0, L.padTopY + L.bunkerH * 0.5 - 0.02 * S, 0);
    animGroup.add(bunkerBody);

    const bunkerDado = makeMesh('bunker_armor_skirt', makeRoundedBox(L.bunkerW + 0.10 * S, 0.44 * S, L.bunkerD + 0.10 * S, 0.05 * S, 2, 2.5), matConcrete);
    bunkerDado.position.set(0, L.padTopY + 0.20 * S, 0);
    animGroup.add(bunkerDado);

    const bunkerRoof = markNamedPart(makeMesh('bunker_corrugated_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW + 0.24 * S, 0.18 * S, L.bunkerD + 0.24 * S, 0.04 * S, 2, 2.5)), matIron));
    bunkerRoof.position.set(0, L.padTopY + L.bunkerH + 0.05 * S, 0);
    animGroup.add(bunkerRoof);

    // Armored front door with recessed bulkhead frame & locking wheel
    const doorZ = L.bunkerD * 0.5 * 0.97 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('bunker_front_door', makeRecessedPanel(0.92 * S, 1.48 * S, 0.24 * S, 0.09 * S, 0.16 * S, 0.02 * S), matIron));
    doorFrame.position.set(-0.24 * S, L.padTopY + 0.74 * S, doorZ);
    animGroup.add(doorFrame);

    const doorWheel = makeMesh('bunker_door_wheel', new THREE.TorusGeometry(0.14 * S, 0.026 * S, 8, 14), matBrass);
    doorWheel.position.set(-0.04 * S, L.padTopY + 0.78 * S, doorZ + 0.06 * S);
    animGroup.add(doorWheel);

    const doorAwning = makeMesh('bunker_door_hood', makeRoundedBox(1.18 * S, 0.09 * S, 0.44 * S, 0.02 * S, 2, 2.5), matLattice);
    doorAwning.position.set(-0.24 * S, L.padTopY + 1.60 * S, doorZ + 0.18 * S);
    doorAwning.rotation.x = 0.24;
    animGroup.add(doorAwning);

    // Front & Back armored comms windows with CRT glow
    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.52 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.50 * S, 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const louverGeo = makeRoundedBox(0.56 * S, 0.045 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    const winY = L.padTopY + 1.28 * S;
    for (const [tag, wx, wz, ry] of [
        ['f', 0.62 * S, L.bunkerD * 0.5 * 0.96 + 0.03 * S, 0],
        ['b', 0, -(L.bunkerD * 0.5 * 0.96 + 0.03 * S), Math.PI]
    ]) {
        const wf = makeMesh(`bunker_win_frame_${tag}`, winFrameGeo, matIron);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`bunker_win_glow_${tag}`, winGlowGeo, matCrt, false);
        wg.position.set(wx, winY, wz + Math.cos(ry) * 0.01 * S);
        wg.rotation.y = ry;
        const lv = makeMesh(`bunker_win_louver_${tag}`, louverGeo, matIron);
        lv.position.set(wx, winY + 0.12 * S, wz + Math.cos(ry) * 0.08 * S);
        lv.rotation.y = ry;
        animGroup.add(wf, wg, lv);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    louverGeo.dispose();

    // 512px Weathered Radio Outpost Callsign Stencil Decal
    const matStencil = makeCanvasDecal('mat_rt_callsign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A30';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 76, 26, 42, 16);
        }
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 56px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OUTPOST-09', w * 0.5, h * 0.56, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('104.7 MHz // LIVE', w * 0.5, h * 0.82, w - 64);
    }, { width: 512, height: 224, roughness: 0.55, metalness: 0.12, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('bunker_callsign_plaque', bunkerBody, matStencil, [0.98 * S, 0.42 * S], {
        face: '+z', offsetUV: [0.56 * S, -0.34 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Back-wall junction box & exhaust vent for back_34 richness
    const rearBox = makeMesh('bunker_rear_junction', makeRoundedBox(0.74 * S, 0.62 * S, 0.24 * S, 0.03 * S, 2, 2.5), matIron);
    rearBox.position.set(-0.56 * S, L.padTopY + 0.86 * S, -(L.bunkerD * 0.5 + 0.08 * S));
    animGroup.add(rearBox);

    // 3. Tapered 4-Leg Steel Lattice Tower & X-Bracing
    const jointCollarGeo = makeRoundedBox(0.22 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (let ti = 0; ti < L.towerTiers; ti++) {
        const t0 = ti / L.towerTiers;
        const t1 = (ti + 1) / L.towerTiers;
        const y0 = L.latticeBaseY + ti * L.tierH + (ti === 0 ? 0.28 * S : 0);
        const y1 = L.latticeBaseY + (ti + 1) * L.tierH;
        const [x0, z0] = evalLegXY(t0);
        const [x1, z1] = evalLegXY(t1);
        const rLeg0 = (0.072 - 0.012 * t0) * S;
        const rLeg1 = (0.072 - 0.012 * t1) * S;

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `t${ti + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                makeStrutBetween(`lattice_leg_${tag}`, [sx * x0, y0, sz * z0], [sx * x1, y1, sz * z1], [rLeg0, rLeg1], matLattice, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
                const col = makeMesh(`lattice_joint_${tag}`, jointCollarGeo, matIron);
                col.position.set(sx * x1, y1, sz * z1);
                animGroup.add(col);
            }
        }

        // Top horizontal girders per tier
        const rBeam = 0.042 * S;
        makeStrutBetween(`lattice_girder_f_${ti + 1}`, [-x1, y1, z1], [x1, y1, z1], rBeam, matLattice, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`lattice_girder_b_${ti + 1}`, [-x1, y1, -z1], [x1, y1, -z1], rBeam, matLattice, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`lattice_girder_l_${ti + 1}`, [x1, y1, -z1], [x1, y1, z1], rBeam, matLattice, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`lattice_girder_r_${ti + 1}`, [-x1, y1, -z1], [-x1, y1, z1], rBeam, matLattice, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });

        // X-Bracing on all 4 faces (offset diagonal pairs to prevent coplanar Z-fighting)
        const rBrace = 0.026 * S;
        const dzOff = 0.014 * S;
        const yBraceBot = ti === 0 ? L.padTopY + L.bunkerH * 0.72 : y0;
        const tBraceBot = (yBraceBot - L.latticeBaseY) / L.latticeTotalH;
        const [xb, zb] = evalLegXY(tBraceBot);
        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`lattice_xb_${fTag}a_${ti + 1}`, [-xb, yBraceBot, sz * (zb - dzOff)], [x1, y1, sz * (z1 - dzOff)], rBrace, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
            makeStrutBetween(`lattice_xb_${fTag}b_${ti + 1}`, [xb, yBraceBot, sz * (zb + dzOff)], [-x1, y1, sz * (z1 + dzOff)], rBrace, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
        }
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`lattice_xb_${sTag}a_${ti + 1}`, [sx * (xb - dzOff), yBraceBot, -zb], [sx * (x1 - dzOff), y1, z1], rBrace, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
            makeStrutBetween(`lattice_xb_${sTag}b_${ti + 1}`, [sx * (xb + dzOff), yBraceBot, zb], [sx * (x1 + dzOff), y1, -z1], rBrace, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
        }
    }
    jointCollarGeo.dispose();

    // Central Waveguide Coax Column from Bunker Roof to Crown
    const coaxGeo = makeTaperedTube([
        [0, L.padTopY + L.bunkerH, 0],
        [0, L.latticeBaseY + L.latticeTotalH * 0.5, 0],
        [0, L.latticeTopY + 0.12 * S, 0]
    ], [0.11 * S, 0.095 * S, 0.085 * S], 10, 8);
    animGroup.add(markNamedPart(makeMesh('tower_coax_conduit', coaxGeo, matBrass)));
    coaxGeo.dispose();

    // Welded Side Access Ladder (-X face)
    const ladT0 = 0.05;
    const ladT1 = (L.deckY - L.latticeBaseY) / L.latticeTotalH;
    const [lx0] = evalLegXY(ladT0);
    const [lx1] = evalLegXY(ladT1);
    const ladX0 = -(lx0 + 0.10 * S);
    const ladX1 = -(lx1 + 0.10 * S);
    const ladY0 = L.padTopY + 0.08 * S;
    const ladY1 = L.deckY + 0.12 * S;
    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX0, ladY0, dz], [ladX1, ladY1, dz], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }
    const rungCount = Math.max(6, Math.round((ladY1 - ladY0) / (0.36 * S)));
    for (let ri = 0; ri < rungCount; ri++) {
        const u = (ri + 0.5) / rungCount;
        const rx = ladX0 + (ladX1 - ladX0) * u;
        const ry = ladY0 + (ladY1 - ladY0) * u;
        makeStrutBetween(`ladder_rung_${ri + 1}`, [rx, ry, -0.18 * S], [rx, ry, 0.18 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 5 });
    }

    // 4. Optional Hero Asymmetric Diesel Generator, Observation Catwalk Deck & Warning Sign
    if (L.hasGeneratorAndDeck) {
        // Left-side Salvaged Diesel Generator on Plinth
        const genX = 1.88 * S;
        const genZ = 0.34 * S;
        const genBody = markNamedPart(makeMesh('side_diesel_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.78 * S, 1.18 * S, 0.06 * S, 2, 2.5)), matLattice));
        genBody.position.set(genX, L.plinthH + 0.38 * S, genZ);
        animGroup.add(genBody);

        const genCap = makeMesh('side_generator_hood', makeRoundedBox(0.84 * S, 0.14 * S, 1.10 * S, 0.03 * S, 1, 2.5), matIron);
        genCap.position.set(genX, L.plinthH + 0.80 * S, genZ);
        animGroup.add(genCap);

        const exhaustGeo = makeTaperedTube([
            [genX + 0.24 * S, L.plinthH + 0.80 * S, genZ - 0.32 * S],
            [genX + 0.34 * S, L.plinthH + 1.32 * S, genZ - 0.32 * S],
            [genX + 0.48 * S, L.plinthH + 1.56 * S, genZ - 0.32 * S]
        ], [0.055 * S, 0.048 * S, 0.052 * S], 8, 8);
        animGroup.add(makeMesh('side_generator_exhaust', exhaustGeo, matIron));
        exhaustGeo.dispose();

        const powerCableGeo = makeTaperedTube([
            [genX - 0.42 * S, L.plinthH + 0.32 * S, genZ],
            [genX - 0.62 * S, L.plinthH + 0.14 * S, genZ],
            [L.bunkerW * 0.46, L.padTopY + 0.26 * S, genZ]
        ], 0.042 * S, 8, 6);
        animGroup.add(makeMesh('side_generator_cable', powerCableGeo, matIron));
        powerCableGeo.dispose();

        // Salvaged Fuel Drum clamped on Plinth
        const rDrum = 0.26 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum, 0.22 * S], [rDrum * 1.07, 0.25 * S], [rDrum, 0.28 * S],
            [rDrum, 0.56 * S], [rDrum * 1.07, 0.59 * S], [rDrum, 0.62 * S], [rDrum, 0.82 * S], [0, 0.82 * S]
        ], 12);
        const drum = makeMesh('plinth_fuel_drum', drumGeo, matBrass);
        placeOnPlinth(drum, plinth, { xRatio: 0.78, zRatio: 0.68, margin: 0.24 * S, embed: 0.02 * S });
        animGroup.add(drum);
        drumGeo.dispose();

        // Mid-Height Catwalk Observation Deck
        const deckMesh = markNamedPart(makeMesh('tower_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, 0.16 * S, L.deckD, 0.04 * S, 2, 2.5)), matIron));
        deckMesh.position.set(0, L.deckY, 0);
        animGroup.add(deckMesh);

        const deckRim = makeMesh('tower_catwalk_rim', makeRoundedBox(L.deckW + 0.08 * S, 0.10 * S, L.deckD + 0.08 * S, 0.03 * S, 1, 2.5), matBrass);
        deckRim.position.set(0, L.deckY + 0.05 * S, 0);
        animGroup.add(deckRim);

        // Knee braces from deck underside to tower legs
        const tKnee = Math.max(0.15, (L.deckY - 0.72 * S - L.latticeBaseY) / L.latticeTotalH);
        const [kx, kz] = evalLegXY(tKnee);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`deck_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * kx, L.deckY - 0.72 * S, sz * kz], [sx * (L.deckW * 0.44), L.deckY - 0.04 * S, sz * (L.deckD * 0.44)], 0.036 * S, matLattice, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
            }
        }

        // Guardrail posts & offset rails
        const rPostH = 0.78 * S;
        const postGeo = makeRoundedBox(0.065 * S, rPostH, 0.065 * S, 0.015 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p = makeMesh(`deck_rail_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matIron);
                p.position.set(sx * (L.deckW * 0.46), L.deckY + rPostH * 0.5 + 0.06 * S, sz * (L.deckD * 0.46));
                animGroup.add(p);
            }
        }
        postGeo.dispose();

        const rxSpan = L.deckW * 0.46;
        const rzSpan = L.deckD * 0.46;
        for (const [ryOff, rTag] of [[0.78 * S, 'top'], [0.42 * S, 'mid']]) {
            const ry = L.deckY + ryOff;
            makeStrutBetween(`deck_rail_f_${rTag}`, [-rxSpan, ry, rzSpan], [rxSpan, ry, rzSpan], 0.022 * S, matLattice, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`deck_rail_b_${rTag}`, [-rxSpan, ry, -rzSpan], [rxSpan, ry, -rzSpan], 0.022 * S, matLattice, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`deck_rail_l_${rTag}`, [rxSpan, ry + 0.012 * S, -rzSpan], [rxSpan, ry + 0.012 * S, rzSpan], 0.022 * S, matLattice, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`deck_rail_r_${rTag}`, [-rxSpan, ry + 0.012 * S, -rzSpan], [-rxSpan, ry + 0.012 * S, rzSpan], 0.022 * S, matLattice, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }

        // Twin Deck Spot-Floodlights
        const lampGeo = makeRoundedBox(0.28 * S, 0.22 * S, 0.22 * S, 0.04 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.20 * S, 0.14 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const flHost = makeGroup(`deck_floodlight_grp_${sx > 0 ? 'l' : 'r'}`);
            flHost.position.set(sx * (L.deckW * 0.40), L.deckY + 0.88 * S, L.deckD * 0.46);
            flHost.rotation.set(0.32, sx * 0.22, 0);
            const flBody = makeMesh(`deck_floodlight_${sx > 0 ? 'l' : 'r'}`, lampGeo, matIron);
            const flLens = makeMesh(`deck_flood_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matCrt, false);
            flLens.position.set(0, 0, 0.11 * S);
            flHost.add(flBody, flLens);
            animGroup.add(flHost);
        }
        lampGeo.dispose();
        lensGeo.dispose();

        // Hanging RF Danger Sign bridged with twin chains on front-left leg
        const signArmY = L.padTopY + 1.92 * S;
        const signX0 = L.bunkerW * 0.48;
        const signX1 = L.bunkerW * 0.48 + 0.72 * S;
        const signZ = L.bunkerD * 0.42;
        makeStrutBetween('rf_sign_bracket', [signX0, signArmY, signZ], [signX1, signArmY, signZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        const signBoard = markNamedPart(makeMesh('rf_warning_sign', makeRoundedBox(0.56 * S, 0.36 * S, 0.07 * S, 0.015 * S, 1, 2.5), matBrass));
        signBoard.position.set(signX0 + 0.38 * S, signArmY - 0.34 * S, signZ);
        animGroup.add(signBoard);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`rf_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX0 + 0.38 * S + dx, signArmY, signZ], [signX0 + 0.38 * S + dx, signArmY - 0.16 * S, signZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S, radialSeg: 5 });
        }
    }

    // 5. Crown Transmitter Hub, 3-Way Sector Panels & Rotating Parabolic Dish
    const crownHub = markNamedPart(makeMesh('tower_crown_hub', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.07 * S, 2, 2.5)), matBunker));
    crownHub.position.set(0, L.latticeTopY + L.crownH * 0.5 - 0.04 * S, 0);
    animGroup.add(crownHub);

    const crownCap = makeMesh('tower_crown_cap', makeRoundedBox(L.crownW + 0.14 * S, 0.12 * S, L.crownD + 0.14 * S, 0.03 * S, 1, 2.5), matIron);
    crownCap.position.set(0, L.crownTopY - 0.02 * S, 0);
    animGroup.add(crownCap);

    // 3-way directional microwave sector panels (ensures front, side, and back_34 richness)
    const secGeo = makeRoundedBox(0.32 * S, 0.78 * S, 0.14 * S, 0.03 * S, 2, 2.5);
    for (let si = 0; si < 3; si++) {
        const ang = (si * Math.PI * 2) / 3 + Math.PI / 6;
        const sr = L.crownW * 0.58;
        const sx = Math.sin(ang) * sr;
        const sz = Math.cos(ang) * sr;
        const secY = L.latticeTopY + L.crownH * 0.52;
        makeStrutBetween(`sector_arm_${si + 1}`, [0, secY, 0], [sx, secY, sz], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        const panel = makeMesh(`sector_antenna_${si + 1}`, secGeo, matBrass);
        panel.position.set(sx, secY, sz);
        panel.rotation.y = ang;
        animGroup.add(panel);
    }
    secGeo.dispose();

    // Rotating Parabolic Dish Assembly (zeroed pivot + offset tilt group)
    const dishPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.04 * S, 1, 2.5), matIron);
    dishPedestal.position.set(0.38 * S, L.crownTopY + 0.18 * S, 0.30 * S);
    animGroup.add(dishPedestal);

    const radarDishPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [0.38 * S, L.dishHubY, 0.30 * S], {
        role: 'radar_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });
    const dishTiltOffset = makeOffsetGroup(radarDishPivot, 'radar_dish_tilt_offset', [-0.26, 0.35, 0], [0, 0, 0]);

    const dishBackHub = makeMesh('radar_dish_hub', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.04 * S, 1, 2.5), matIron);
    dishTiltOffset.add(dishBackHub);

    // Watertight Lathe Parabolic Dish (rotated so bowl faces +Z)
    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.22, 0.01 * S],
        [L.rDish * 0.58, 0.08 * S],
        [L.rDish * 0.92, 0.22 * S],
        [L.rDish, 0.26 * S],
        [L.rDish * 0.96, 0.30 * S],
        [L.rDish * 0.56, 0.14 * S],
        [L.rDish * 0.18, 0.07 * S],
        [0, 0.06 * S]
    ], 16);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matBrass));
    dishMesh.position.set(0, 0, 0.08 * S);
    dishTiltOffset.add(dishMesh);
    dishGeo.dispose();

    const feedHorn = makeMesh('radar_feed_horn', new THREE.SphereGeometry(0.085 * S, 8, 6), matBeacon, false);
    feedHorn.position.set(0, 0, 0.62 * S);
    dishTiltOffset.add(feedHorn);

    for (let fi = 0; fi < 3; fi++) {
        const fa = (fi * Math.PI * 2) / 3;
        makeStrutBetween(`radar_feed_strut_${fi + 1}`, [Math.cos(fa) * L.rDish * 0.72, Math.sin(fa) * L.rDish * 0.72, 0.24 * S], [0, 0, 0.60 * S], 0.016 * S, matIron, { parent: dishTiltOffset, embed: 0.02 * S, radialSeg: 5 });
    }

    // 6. Central Broadcast Dipole Spire, Helical Coax Wrap & Aviation Beacon
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBase * 1.45, 0],
        [L.rMastBase * 1.45, 0.16 * S],
        [L.rMastBase, 0.22 * S],
        [L.rMastBase * 0.72, L.spireH * 0.55],
        [L.rMastTip, L.spireH],
        [0, L.spireH]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('tower_dipole_spire', mastGeo, matLattice));
    mastMesh.position.set(0, L.crownTopY - 0.04 * S, 0);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface((y, t) => (L.rMastBase * (1 - 0.68 * t) + 0.025 * S), L.crownTopY + 0.22 * S, L.crownTopY + L.spireH * 0.78, {
        turns: 2.5, samples: 26, thickness: 0.024 * S, width: 0.055 * S, embed: 0.008 * S
    });
    animGroup.add(makeMesh('spire_helical_cable', spiralGeo, matIron));
    spiralGeo.dispose();

    for (let di = 0; di < 3; di++) {
        const dt = 0.28 + di * 0.24;
        const dy = L.crownTopY + L.spireH * dt;
        const dHalfW = (0.76 - di * 0.18) * S;
        const rotY = di * 0.55;
        const cx = Math.cos(rotY) * dHalfW;
        const cz = Math.sin(rotY) * dHalfW;
        makeStrutBetween(`spire_dipole_bar_${di + 1}`, [-cx, dy, -cz], [cx, dy, cz], 0.020 * S, matBrass, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    const beaconBase = makeMesh('beacon_socket_collar', makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, 2.5), matIron);
    beaconBase.position.set(0, L.beaconY - 0.14 * S, 0);
    const beaconCore = markNamedPart(makeMesh('beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.68, 10, 8), matBeacon, false));
    beaconCore.position.set(0, L.beaconY, 0);
    const beaconDome = makeMesh('beacon_glass_dome', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlass, false);
    beaconDome.position.set(0, L.beaconY, 0);
    animGroup.add(beaconBase, beaconCore, beaconDome);

    // 7. Skinned Tattered Outpost Pennant Flag (Hero Asymmetry on Rear-Left Spar)
    makeStrutBetween('flag_cantilever_spar', [0, L.flagAnchorY, L.flagAnchorZ], [L.flagAnchorX + 0.06 * S, L.flagAnchorY, L.flagAnchorZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    const flagPivot = makeBonePivot('flag_pivot', animGroup, [L.flagAnchorX, L.flagAnchorY, L.flagAnchorZ], {
        role: 'cloth_flag',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-18, 18] }
    });
    const flagGeo = makeSubdividedSheet(0.86 * S, 0.42 * S, 0.012 * S, {
        segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateZ(-Math.PI * 0.5);
    flagGeo.translate(0, 0.21 * S, 0);
    const flagRig = bindAutoSkinByAxis('outpost_signal_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    if (flagRig && flagRig.mesh) {
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
    }
    flagGeo.dispose();

    // 8. Canonical Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-0.24 * S, L.padTopY, L.bunkerD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.beaconY + L.rBeacon + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (L.hasGeneratorAndDeck) {
        addSocket('mount_point_1', animGroup, [0, L.deckY + 0.10 * S, L.deckD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    }

    addCollider({
        name: 'col_tower_plinth_bunker',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.padTopY + L.bunkerH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.padTopY + L.bunkerH) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_lattice_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.latticeBaseY + (L.latticeTotalH + L.crownH + L.spireH) * 0.5, 0],
        halfExtents: [L.baseLegHalfX, (L.latticeTotalH + L.crownH + L.spireH) * 0.5, L.baseLegHalfZ],
        layer: 'architecture'
    });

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