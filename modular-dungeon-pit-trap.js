// Asset: modular_dungeon_pit_trap | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: top-center (y = 0 floor plane)
// Grid-locked 2.000m x 2.000m dungeon floor module with double-leaf downward trapdoors and spiked pit.

export const meta = {
    id: 'modular_dungeon_pit_trap',
    name: 'Modular Dungeon Pit Trap',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_trapdoor', 'pit_hazard', 'tiling_floor'],
    sceneTags: ['dungeon', 'trap', 'pit', 'modular', 'floor', 'spikes', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_forge', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitDepth: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        hazardType: { type: 'select', group: 'structure', default: 'iron_spikes', options: ['iron_spikes', 'runic_spikes', 'empty_chasm'] },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Spike Pit', values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 1.15, hazardType: 'iron_spikes', openAmount: 0.6, nightMode: false } },
        compact_min: { label: 'Disguised Closed Pit', values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 0.85, hazardType: 'empty_chasm', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Deep Runic Forge Pit', values: { colorway: 'obsidian_forge', accentColor: '#FF5A1F', pitDepth: 1.45, hazardType: 'runic_spikes', openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Ember Rune Night Trap', values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', pitDepth: 1.15, hazardType: 'runic_spikes', openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Mossy Catacomb Trap', values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', pitDepth: 1.30, hazardType: 'iron_spikes', openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'modular_dungeon_corridor_floor', 'dungeon_lever_trigger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerJoint, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_forge', 'mossy_catacomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitDepth = clamp(options.pitDepth, 0.85, 1.45, 1.15);
    const hazardType = pick(options.hazardType, ['iron_spikes', 'runic_spikes', 'empty_chasm'], 'iron_spikes');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pitDepth, hazardType, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B525E', darkStone: '#383E48', wood: '#6B4628', iron: '#343B46', brass: '#D4A24C', rune: '#00E5FF' },
        obsidian_forge: { stone: '#464952', trim: '#31343C', darkStone: '#23262C', wood: '#573620', iron: '#2C313A', brass: '#C98A3A', rune: '#FF9E2C' },
        mossy_catacomb: { stone: '#627065', trim: '#47544A', darkStone: '#343F37', wood: '#5A3E28', iron: '#31383F', brass: '#C49A48', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        pitW: 1.28,
        pitD: 1.28,
        rimW: 0.36,
        deckThick: 0.18,
        pitDepth,
        floorThick: 0.10,
        shaftOuterHalf: 0.982,
        doorLeafW: 0.624,
        doorLeafD: 1.236,
        doorThick: 0.056,
        hingeX: 0.634,
        hingeY: -0.032,
        maxOpenDeg: 85,
        spikeH: clamp(pitDepth * 0.38, 0.28, 0.50, 0.42),
        rSpikeBase: 0.058,
        rRivet: 0.016,
        hasSpikes: hazardType !== 'empty_chasm',
        hasRunes: hazardType === 'runic_spikes'
    });

    const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset, aoYRange: [-L.pitDepth, 0.02]
    });
    const matTrim = makeMat('mat_trap_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        weathering: roleProfile.weatheringPreset, aoYRange: [-L.pitDepth, 0.02]
    });
    const matPitWall = makeMat('mat_trap_pit_wall', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        aoYRange: [-L.pitDepth, 0.0]
    });
    const matWood = makeMat('mat_trap_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_trap_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.40,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalWarn = makeCanvasDecal('decal_pit_warning', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C9973E';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3A2E24';
        ctx.fillRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.5 + 34, 96);
        ctx.lineTo(w * 0.5 - 34, 96);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B221B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, 78, 40);
        ctx.fillStyle = '#E6B85C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('PIT TRAP', w * 0.5, h - 42, w - 64);
    }, { width: 256, height: 160, roughness: 0.72, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
        if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
        if (matByName.mat_trap_pit_wall) matByName.mat_trap_pit_wall.color.set(p.darkStone);
        if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
        if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
        if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
        if (matByName.mat_trap_rune) {
            matByName.mat_trap_rune.color.set(r);
            setDayEmissive(matByName.mat_trap_rune, r, 0.40);
            setNightEmissive(matByName.mat_trap_rune, r, 1.65);
        }
    });

    // 1. Primary 2.000m x 2.000m Top Floor Perimeter Deck (flat mating edges at x = ±1.0, z = ±1.0)
    const deckY = -L.deckThick * 0.5;
    const fbDeckGeo = makeRoundedBox(L.tileW, L.deckThick, L.rimW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const frontDeck = markNamedPart(makeMesh('deck_rim_front', fbDeckGeo, matStone));
    frontDeck.position.set(0, deckY, L.tileD * 0.5 - L.rimW * 0.5);
    const backDeck = markNamedPart(makeMesh('deck_rim_back', fbDeckGeo, matStone));
    backDeck.position.set(0, deckY, -(L.tileD * 0.5 - L.rimW * 0.5));
    animGroup.add(frontDeck, backDeck);
    fbDeckGeo.dispose();

    const lrDeckGeo = makeRoundedBox(L.rimW, L.deckThick, L.pitD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const leftDeck = markNamedPart(makeMesh('deck_rim_left', lrDeckGeo, matStone));
    leftDeck.position.set(L.tileW * 0.5 - L.rimW * 0.5, deckY, 0);
    const rightDeck = markNamedPart(makeMesh('deck_rim_right', lrDeckGeo, matStone));
    rightDeck.position.set(-(L.tileW * 0.5 - L.rimW * 0.5), deckY, 0);
    animGroup.add(leftDeck, rightDeck);
    lrDeckGeo.dispose();

    // 2. Subterranean Hollow Pit Shaft (strictly inset within ±0.982m for zero inter-tile Z-fighting)
    const shaftH = L.pitDepth - L.deckThick;
    const shaftY = -L.deckThick - shaftH * 0.5;
    const shaftWallThick = L.shaftOuterHalf - L.pitW * 0.5;
    const shaftFbGeo = makeRoundedBox(L.shaftOuterHalf * 2, shaftH, shaftWallThick, 0.010, { segments: 1, smoothness: 2.4 });
    const shaftFront = markNamedPart(makeMesh('pit_shaft_front', shaftFbGeo, matPitWall));
    shaftFront.position.set(0, shaftY, L.pitD * 0.5 + shaftWallThick * 0.5);
    const shaftBack = markNamedPart(makeMesh('pit_shaft_back', shaftFbGeo, matPitWall));
    shaftBack.position.set(0, shaftY, -(L.pitD * 0.5 + shaftWallThick * 0.5));
    animGroup.add(shaftFront, shaftBack);
    shaftFbGeo.dispose();

    const shaftLrGeo = makeRoundedBox(shaftWallThick, shaftH, L.pitD, 0.010, { segments: 1, smoothness: 2.4 });
    const shaftLeft = markNamedPart(makeMesh('pit_shaft_left', shaftLrGeo, matPitWall));
    shaftLeft.position.set(L.pitW * 0.5 + shaftWallThick * 0.5, shaftY, 0);
    const shaftRight = markNamedPart(makeMesh('pit_shaft_right', shaftLrGeo, matPitWall));
    shaftRight.position.set(-(L.pitW * 0.5 + shaftWallThick * 0.5), shaftY, 0);
    animGroup.add(shaftLeft, shaftRight);
    shaftLrGeo.dispose();

    const pitFloorY = -L.pitDepth + L.floorThick * 0.5;
    const pitFloor = markNamedPart(makeMesh('pit_floor_slab', makeRoundedBox(L.pitW + 0.08, L.floorThick, L.pitD + 0.08, 0.010, 1, 2.5), matPitWall));
    pitFloor.position.set(0, pitFloorY, 0);
    animGroup.add(pitFloor);

    // Inner pit corner masonry ribs & horizontal masonry band
    const ribGeo = makeRoundedBox(0.085, shaftH - 0.04, 0.085, 0.012, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`pit_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matTrim);
            rib.position.set(sx * (L.pitW * 0.5 - 0.025), shaftY, sz * (L.pitD * 0.5 - 0.025));
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 3. Secondary Coping Bezel, Flagstones, Corner Iron Plates & Counterweight Lever Box
    const bezelFbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW + 0.16, 0.030, 0.082, 0.008, 1, 2.5));
    for (const sz of [-1, 1]) {
        const bezel = makeMesh(`pit_bezel_${sz > 0 ? 'f' : 'b'}`, bezelFbGeo, matTrim);
        bezel.position.set(0, 0.003, sz * (L.pitD * 0.5 + 0.041));
        animGroup.add(bezel);
    }
    bezelFbGeo.dispose();

    const bezelLrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.030, L.pitD, 0.008, 1, 2.5));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`pit_bezel_${sx > 0 ? 'l' : 'r'}`, bezelLrGeo, matTrim);
        bezel.position.set(sx * (L.pitW * 0.5 + 0.041), 0.003, 0);
        animGroup.add(bezel);
    }
    bezelLrGeo.dispose();

    // Chiseled flagstone tiles inboard of the 2.000m seam
    const flagSpecs = [
        [-0.78, -0.78, 0.28, 0.28], [0.78, -0.78, 0.28, 0.28],
        [-0.78, 0.78, 0.28, 0.28], [0.78, 0.78, 0.28, 0.28],
        [-0.82, -0.26, 0.24, 0.38], [-0.82, 0.26, 0.24, 0.38],
        [0.82, -0.26, 0.24, 0.38], [0.82, 0.26, 0.24, 0.38],
        [-0.36, -0.82, 0.38, 0.22], [0.36, -0.82, 0.38, 0.22],
        [-0.36, 0.82, 0.38, 0.22], [0.36, 0.82, 0.38, 0.22]
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const [fx, fz, fw, fd] = flagSpecs[i];
        const flag = makeMesh(`deck_flagstone_${i + 1}`, makeRoundedBox(fw, 0.018, fd, 0.006, 1, 2.4), i % 2 === 0 ? matTrim : matStone);
        flag.position.set(fx, 0.002 + (rand() - 0.5) * 0.003, fz);
        flag.rotation.set((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.02);
        animGroup.add(flag);
    }

    // 4 forged corner iron anchor plates + dome rivets
    const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.018, 0.14, 0.005, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`corner_iron_plate_${tag}`, cornerPlateGeo, matIron);
            plate.position.set(sx * 0.69, 0.014, sz * 0.69);
            animGroup.add(plate);
            const rivet = makeMesh(`corner_rivet_${tag}`, rivetGeo, matBrass);
            rivet.position.set(sx * 0.71, 0.025, sz * 0.71);
            animGroup.add(rivet);
        }
    }
    cornerPlateGeo.dispose();

    // Front & back trip-latch plates + asymmetric brass counterweight housing on right rim (-X)
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.022, 0.12, 0.006, 1, 2.6));
    for (const sz of [-1, 1]) {
        const latch = makeMesh(`trip_latch_${sz > 0 ? 'f' : 'b'}`, latchGeo, matIron);
        latch.position.set(0, 0.010, sz * 0.78);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    const mechBox = markNamedPart(makeMesh('counterweight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.072, 0.24, 0.012, 2, 2.6)), matIron));
    mechBox.position.set(-0.84, 0.028, 0.0);
    const mechCap = makeMesh('counterweight_brass_cap', makeRoundedBox(0.11, 0.026, 0.16, 0.008, 1, 2.5), matBrass);
    mechCap.position.set(-0.84, 0.068, 0.0);
    const mechRod = makeStrutBetween('counterweight_rod', [-0.77, 0.022, 0.0], [-0.635, -0.015, 0.0], 0.014, matBrass, { embed: 0.015, parent: animGroup });
    animGroup.add(mechBox, mechCap, mechRod);

    // Mount warning plaque decal on front stone apron (+Y face)
    mountSurfaceDecal('pit_warning_plaque', frontDeck, decalWarn, [0.28, 0.17], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0.34, 0.0], conformToSurface: 'auto', parent: animGroup
    });

    // 4. Articulated Double-Leaf Hinged Trapdoors (door_l_pivot at +X, door_r_pivot at -X)
    const openRad = openAmount * (L.maxOpenDeg * Math.PI / 180);
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.hingeY, 0], {
        role: 'trapdoor_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, L.maxOpenDeg] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, openRad] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.hingeX, L.hingeY, 0], {
        role: 'trapdoor_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-L.maxOpenDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, -openRad] });

    const plankW = L.doorLeafW / 3 - 0.004;
    const plankGeo = makeRoundedBox(plankW, L.doorThick, L.doorLeafD, 0.008, 1, 2.5);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorLeafW * 0.90, L.doorThick + 0.018, 0.072, 0.006, 1, 2.6));
    const ribUnderGeo = makeRoundedBox(L.doorLeafW * 0.84, 0.036, 0.068, 0.006, 1, 2.5);
    const knuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.11, 10);
    knuckleGeo.rotateX(Math.PI * 0.5);
    const pullRingGeo = new THREE.TorusGeometry(0.044, 0.010, 6, 12);
    pullRingGeo.rotateX(Math.PI * 0.5);

    for (const [sgn, tag, host] of [[1, 'l', doorLOff], [-1, 'r', doorROff]]) {
        const dirIn = -sgn;
        for (let p = 0; p < 3; p++) {
            const px = dirIn * (plankW * 0.5 + 0.004 + p * (plankW + 0.003));
            const plank = markNamedPart(makeMesh(`trapdoor_${tag}_plank_${p + 1}`, plankGeo, matWood));
            plank.position.set(px, 0, 0);
            host.add(plank);
        }
        const midX = dirIn * (L.doorLeafW * 0.5);
        for (const [si, sz] of [[1, -0.38], [2, 0.38]]) {
            const strap = makeMesh(`trapdoor_${tag}_strap_${si}`, strapGeo, matIron);
            strap.position.set(midX, 0.002, sz);
            host.add(strap);

            const underRib = makeMesh(`trapdoor_${tag}_under_rib_${si}`, ribUnderGeo, matIron);
            underRib.position.set(midX, -(L.doorThick * 0.5 + 0.014), sz);
            host.add(underRib);

            const hingePin = makeMesh(`trapdoor_${tag}_hinge_${si}`, knuckleGeo, matBrass);
            hingePin.position.set(0, 0.012, sz);
            host.add(hingePin);

            const riv = makeMesh(`trapdoor_${tag}_rivet_${si}`, rivetGeo, matBrass);
            riv.position.set(dirIn * (L.doorLeafW * 0.78), L.doorThick * 0.5 + 0.012, sz);
            host.add(riv);
        }
        const pullRing = makeMesh(`trapdoor_${tag}_pull_ring`, pullRingGeo, matBrass);
        pullRing.position.set(dirIn * (L.doorLeafW * 0.84), L.doorThick * 0.5 + 0.012, 0);
        host.add(pullRing);
    }
    plankGeo.dispose();
    strapGeo.dispose();
    ribUnderGeo.dispose();
    knuckleGeo.dispose();
    pullRingGeo.dispose();
    rivetGeo.dispose();

    // 5. Pit Hazard Interior: Iron Spikes, Runic Spikes (core_pivot), or Empty Chasm Grate
    const floorTopY = -L.pitDepth + L.floorThick;
    if (L.hasSpikes) {
        const spikePlate = markNamedPart(makeMesh('pit_spike_baseplate', makeRoundedBox(0.96, 0.036, 0.96, 0.008, 1, 2.5), matIron));
        spikePlate.position.set(0, floorTopY + 0.012, 0);
        animGroup.add(spikePlate);

        const spikeGeo = makeLatheProfile([
            [0, 0], [L.rSpikeBase, 0], [L.rSpikeBase * 0.92, 0.032],
            [L.rSpikeBase * 0.58, 0.052], [L.rSpikeBase * 0.28, L.spikeH * 0.65],
            [0.006, L.spikeH * 0.96], [0, L.spikeH]
        ], 8);
        const gridCoords = [-0.34, 0, 0.34];
        let sIdx = 0;
        for (const gx of gridCoords) {
            for (const gz of gridCoords) {
                sIdx++;
                const spike = makeMesh(`pit_spike_${sIdx}`, spikeGeo, matIron);
                spike.position.set(gx, floorTopY + 0.022, gz);
                spike.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
                animGroup.add(spike);
            }
        }
        spikeGeo.dispose();
    } else {
        const grateFrame = markNamedPart(makeMesh('pit_drain_frame', makeRoundedBox(0.84, 0.032, 0.84, 0.008, 1, 2.5), matIron));
        grateFrame.position.set(0, floorTopY + 0.010, 0);
        animGroup.add(grateFrame);
        const barGeo = makeRoundedBox(0.76, 0.024, 0.038, 0.006, 1, 2.5);
        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`pit_drain_bar_${b + 3}`, barGeo, matBrass);
            bar.position.set(0, floorTopY + 0.026, b * 0.14);
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    if (L.hasRunes) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, floorTopY + 0.04, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, spinAxis: 'y' }
        }));
        registerJoint(corePivot, { role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'] });
        const runeStripGeo = makeRoundedBox(1.06, 0.018, 0.036, 0.005, 1, 2.4);
        for (const sz of [-1, 1]) {
            const rs = makeMesh(`pit_rune_strip_${sz > 0 ? 'f' : 'b'}`, runeStripGeo, matRune, false);
            rs.position.set(0, 0, sz * 0.52);
            corePivot.add(rs);
        }
        runeStripGeo.dispose();

        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cry = makeMesh(`pit_rune_crystal_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, crystalGeo, matRune, false);
                cry.position.set(sx * 0.56, 0.24, sz * 0.56);
                cry.scale.set(0.85, 1.55, 0.85);
                corePivot.add(cry);
            }
        }
        crystalGeo.dispose();
    }

    // 6. Standard Sockets (4-way modular 2m snap + hinge_mechanism sockets)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('interior_socket', animGroup, [0, floorTopY + 0.04, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', doorLOff, [-L.doorLeafW * 0.5, L.doorThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // 7. Analytical Colliders (5 hollow-center perimeter + pit floor colliders)
    addCollider({ name: 'col_deck_front', type: 'box', parentNode: animGroup, center: [0, deckY, 0.82], halfExtents: [1.0, L.deckThick * 0.5, 0.18], layer: 'architecture' });
    addCollider({ name: 'col_deck_back', type: 'box', parentNode: animGroup, center: [0, deckY, -0.82], halfExtents: [1.0, L.deckThick * 0.5, 0.18], layer: 'architecture' });
    addCollider({ name: 'col_deck_left', type: 'box', parentNode: animGroup, center: [0.82, deckY, 0], halfExtents: [0.18, L.deckThick * 0.5, 0.64], layer: 'architecture' });
    addCollider({ name: 'col_deck_right', type: 'box', parentNode: animGroup, center: [-0.82, deckY, 0], halfExtents: [0.18, L.deckThick * 0.5, 0.64], layer: 'architecture' });
    addCollider({ name: 'col_pit_floor', type: 'box', parentNode: animGroup, center: [0, pitFloorY, 0], halfExtents: [0.68, L.floorThick * 0.5, 0.68], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}