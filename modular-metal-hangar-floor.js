// Asset: modular_metal_hangar_floor | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m industrial hangar floor tile with recessed conduit bay, hinged service hatch & deck guidance LEDs.
export const meta = {
    id: 'modular_metal_hangar_floor',
    name: 'Modular Metal Hangar Floor',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_floor'],
    sceneTags: ['hangar', 'floor', 'modular', 'industrial', 'metal', 'warehouse', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_gunmetal', options: ['hangar_gunmetal', 'naval_deck', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasHazardRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Gunmetal Hangar Deck', values: { colorway: 'hangar_gunmetal', accentColor: '', deckThickness: 0.24, hasHazardRail: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Slim Flush Deck', values: { colorway: 'hangar_gunmetal', accentColor: '', deckThickness: 0.18, hasHazardRail: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Open Service Bay', values: { colorway: 'naval_deck', accentColor: '', deckThickness: 0.32, hasHazardRail: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Runway Guidance', values: { colorway: 'hangar_gunmetal', accentColor: '#FF9E2C', deckThickness: 0.26, hasHazardRail: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Orbital Clean Deck', values: { colorway: 'orbital_white', accentColor: '#00E5FF', deckThickness: 0.22, hasHazardRail: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_hangar_bulkhead_wall', 'industrial_cargo_pallet_rack', 'hangar_overhead_gantry_light', 'aircraft_tow_tractor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_gunmetal', 'naval_deck', 'orbital_white'], 'hangar_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckThickness = clamp(options.deckThickness, 0.18, 0.32, 0.24);
    const hasHazardRail = options.hasHazardRail !== undefined ? Boolean(options.hasHazardRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckThickness, hasHazardRail, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hangar_gunmetal: { deck: '#48505C', plate: '#6B7685', bay: '#2C323B', brass: '#D4A24C', hazard: '#E5A92B', rubber: '#262A30', pipeB: '#3A7CA5', led: '#FF9E2C' },
        naval_deck: { deck: '#3E4B59', plate: '#5C6D7E', bay: '#242D37', brass: '#C99846', hazard: '#E89B25', rubber: '#232830', pipeB: '#3D8E6B', led: '#00E5FF' },
        orbital_white: { deck: '#C8D0D8', plate: '#9AA6B4', bay: '#3A424E', brass: '#D4A24C', hazard: '#F0A830', rubber: '#2D323A', pipeB: '#2F6FD6', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_gunmetal;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckThick: deckThickness,
        bayW: 0.96,
        bayD: 0.84,
        bayWallFloor: 0.044,
        hatchThick: 0.032,
        plateH: 0.016,
        curbH: 0.068,
        curbW: 0.11,
        curbLen: 1.06,
        rBolt: 0.018,
        rRing: 0.038,
        rPipe: 0.022,
        rHinge: 0.020
    });

    const matDeck = makeMat('mat_hangar_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.84, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [-L.deckThick, 0]
    });
    const matPlate = makeMat('mat_hangar_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBay = makeMat('mat_hangar_bay', 'secondary_trim', {
        color: pal.bay, roughness: 0.74, metalness: 0.16,
        aoYRange: [-L.deckThick, 0]
    });
    const matBrass = makeMat('mat_hangar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_hangar_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.04
    });
    const matRubber = makeMat('mat_hangar_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matPipeBlue = makeMat('mat_hangar_pipe_blue', 'metal_hardware', {
        color: pal.pipeB, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLed = makeMat('mat_hangar_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHatch = makeCanvasDecal('decal_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(229, 169, 43, 0.92)';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = 'rgba(229, 169, 43, 0.94)';
        for (let i = 0; i < 6; i++) {
            const x0 = 36 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 32);
            ctx.lineTo(x0 + 36, 32);
            ctx.lineTo(x0 + 18, 66);
            ctx.lineTo(x0 - 18, 66);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04', w * 0.5, h * 0.44, w - 90);
        ctx.fillStyle = '#E5A92B';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SERVICE HATCH // 12T', w * 0.5, h * 0.72, w - 80);
    }, { size: 512, roughness: 0.62, metalness: 0.08 });

    const decalHazard = makeCanvasDecal('decal_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#252930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A92B';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h, h);
            ctx.lineTo(x - h, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_gunmetal;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_hangar_deck) matByName.mat_hangar_deck.color.set(p.deck);
        if (matByName.mat_hangar_plate) matByName.mat_hangar_plate.color.set(p.plate);
        if (matByName.mat_hangar_bay) matByName.mat_hangar_bay.color.set(p.bay);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_pipe_blue) matByName.mat_hangar_pipe_blue.color.set(p.pipeB);
        if (matByName.mat_hangar_led) {
            matByName.mat_hangar_led.color.set(lHex);
            setDayEmissive(matByName.mat_hangar_led, lHex, 0.30);
            setNightEmissive(matByName.mat_hangar_led, lHex, 1.65);
        }
    });

    const sideW = (L.tileW - L.bayW) * 0.5;
    const endD = (L.tileD - L.bayD) * 0.5;

    const sideSlabGeo = makeRoundedBox(sideW, L.deckThick, L.tileD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slab = markNamedPart(makeMesh(`deck_slab_${tag}`, sideSlabGeo, matDeck));
        slab.position.set(sgn * (L.tileW * 0.5 - sideW * 0.5), -L.deckThick * 0.5, 0);
        animGroup.add(slab);
    }
    sideSlabGeo.dispose();

    const endSlabGeo = makeRoundedBox(L.bayW, L.deckThick, endD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const slab = markNamedPart(makeMesh(`deck_slab_${tag}`, endSlabGeo, matDeck));
        slab.position.set(0, -L.deckThick * 0.5, sgn * (L.tileD * 0.5 - endD * 0.5));
        animGroup.add(slab);
    }
    endSlabGeo.dispose();

    const bayRecessDepth = L.deckThick - L.bayWallFloor;
    const bayTubGeo = makeRecessedPanel(L.bayW, L.deckThick - 0.008, L.bayD, 0.048, bayRecessDepth - 0.008, 0.008, { upAxis: '+y' });
    const bayTub = markNamedPart(makeMesh('service_bay_tub', bayTubGeo, matBay));
    bayTub.position.set(0, -(L.deckThick - 0.008) * 0.5 - 0.008, 0);
    bayTub.userData.aoOccluder = false;
    animGroup.add(bayTub);
    bayTubGeo.dispose();

    const bayFloorY = -L.deckThick + L.bayWallFloor;
    const pipeHalfX = L.bayW * 0.5 - 0.032;
    const pipeConfigs = [
        { name: 'bay_conduit_hydraulic', z: -0.22, y: bayFloorY + 0.032, r: L.rPipe, mat: matBrass },
        { name: 'bay_conduit_coolant', z: 0.04, y: bayFloorY + 0.034, r: L.rPipe * 1.1, mat: matPipeBlue },
        { name: 'bay_conduit_power', z: 0.24, y: bayFloorY + 0.028, r: L.rPipe * 0.92, mat: matRubber }
    ];
    for (const cfg of pipeConfigs) {
        const pGeo = makeTaperedTube([[-pipeHalfX, cfg.y, cfg.z], [0, cfg.y, cfg.z], [pipeHalfX, cfg.y, cfg.z]], cfg.r, 8, 8, { capEnds: true });
        animGroup.add(makeMesh(cfg.name, pGeo, cfg.mat));
        pGeo.dispose();
    }

    const manifold = markNamedPart(makeMesh('bay_junction_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.072, 0.22, 0.012, 1, 2.5)), matPlate));
    manifold.position.set(-0.14, bayFloorY + 0.032, -0.08);
    animGroup.add(manifold);

    const gaugeCap = makeMesh('bay_manifold_gauge', makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.024], [0.036, 0.028], [0, 0.028]], 12), matBrass);
    gaugeCap.position.set(-0.14, bayFloorY + 0.064, -0.08);
    animGroup.add(gaugeCap);

    const bayLedGeo = makeRoundedBox(0.46, 0.016, 0.018, 0.004, 1, 2.4);
    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const bLed = makeMesh(`bay_diag_led_${tag}`, bayLedGeo, matLed, false);
        bLed.position.set(0, -0.046, sgn * (L.bayD * 0.5 - 0.056));
        animGroup.add(bLed);
    }
    bayLedGeo.dispose();

    const hatchW = L.bayW - 0.11;
    const hatchD = L.bayD - 0.11;
    const hingeZ = -L.bayD * 0.5 + 0.055;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, 0.0, hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const hatchLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, L.hatchThick, hatchD, 0.010, 2, 2.5));
    const hatchLeaf = markNamedPart(makeMesh('service_hatch_leaf', hatchLeafGeo, matPlate));
    hatchLeaf.position.set(0, -L.hatchThick * 0.5 + 0.006, hatchD * 0.5);
    lidOff.add(hatchLeaf);
    hatchLeafGeo.dispose();

    const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.11, 8);
    hingeBarrelGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barrel = makeMesh(`hatch_hinge_${tag}`, hingeBarrelGeo, matBrass);
        barrel.position.set(sgn * 0.28, 0.002, 0.0);
        lidOff.add(barrel);
    }
    hingeBarrelGeo.dispose();

    const hatchRibGeo = makeRoundedBox(hatchW * 0.78, 0.012, 0.042, 0.004, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`hatch_rib_${i + 1}`, hatchRibGeo, matBay);
        rib.position.set(0, 0.007, 0.14 + i * 0.22);
        lidOff.add(rib);
    }
    hatchRibGeo.dispose();

    const latchHousing = makeMesh('hatch_latch_housing', makeRoundedBox(0.18, 0.018, 0.095, 0.006, 1, 2.5), matBay);
    latchHousing.position.set(0, 0.006, hatchD - 0.075);
    const latchBar = makeMesh('hatch_latch_handle', makeRoundedBox(0.12, 0.014, 0.022, 0.005, 1, 2.5), matBrass);
    latchBar.position.set(0, 0.016, hatchD - 0.075);
    lidOff.add(latchHousing, latchBar);

    mountSurfaceDecal('hatch_stencil_decal', hatchLeaf, decalHatch, [hatchW * 0.72, hatchD * 0.64], {
        face: '+y', surfaceOffset: 0.0085, parent: lidOff
    });

    const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, L.plateH, 0.44, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);
    const cupGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.018], [0.054, 0.018], [0.054, 0.006], [0, 0.006]], 12);
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009, 6, 12);
    ringGeo.rotateX(Math.PI * 0.5);

    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'rl', sx: 1, sz: -1 },
        { tag: 'rr', sx: -1, sz: -1 }
    ];
    for (const c of corners) {
        const px = c.sx * 0.72;
        const pz = c.sz * 0.68;
        const plate = markNamedPart(makeMesh(`corner_tread_${c.tag}`, cornerPlateGeo, matPlate));
        plate.position.set(px, 0.001, pz);
        animGroup.add(plate);

        for (const [bi, bx, bz] of [[1, px + c.sx * 0.14, pz + c.sz * 0.15], [2, px - c.sx * 0.14, pz - c.sz * 0.15]]) {
            const bolt = makeMesh(`deck_bolt_${c.tag}_${bi}`, boltGeo, matBrass);
            bolt.position.set(bx, 0.009, bz);
            animGroup.add(bolt);
        }

        const cup = makeMesh(`tiedown_cup_${c.tag}`, cupGeo, matBay);
        cup.position.set(c.sx * 0.72, -0.004, c.sz * 0.28);
        const ring = makeMesh(`tiedown_ring_${c.tag}`, ringGeo, matBrass);
        ring.position.set(c.sx * 0.72, 0.008, c.sz * 0.28);
        animGroup.add(cup, ring);
    }
    cornerPlateGeo.dispose();
    boltGeo.dispose();
    cupGeo.dispose();
    ringGeo.dispose();

    const grateHousingGeo = makeRecessedPanel(0.22, 0.026, 0.52, 0.022, 0.018, 0.005, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.16, 0.010, 0.034, 0.003, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.64;
        const housing = markNamedPart(makeMesh(`side_grate_${tag}`, grateHousingGeo, matBay));
        housing.position.set(gx, -0.005, 0);
        animGroup.add(housing);
        for (let i = -1; i <= 1; i++) {
            const bar = makeMesh(`side_grate_bar_${tag}_${i + 2}`, grateBarGeo, matPlate);
            bar.position.set(gx, 0.003, i * 0.14);
            animGroup.add(bar);
        }
    }
    grateHousingGeo.dispose();
    grateBarGeo.dispose();

    const approachPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.016, 0.34, 0.008, 1, 2.5));
    const ledBezelGeo = makeRoundedBox(0.66, 0.014, 0.064, 0.005, 1, 2.5);
    const ledLensGeo = makeRoundedBox(0.60, 0.012, 0.032, 0.004, 1, 2.4);
    for (const [tag, sgn] of [['front', 1], ['rear', -1]]) {
        const ap = markNamedPart(makeMesh(`approach_plate_${tag}`, approachPlateGeo, matPlate));
        ap.position.set(0, 0.001, sgn * 0.72);
        animGroup.add(ap);

        mountSurfaceDecal(`hazard_stripe_${tag}`, ap, decalHazard, [0.76, 0.12], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, sgn * -0.06]
        });

        const bezel = makeMesh(`led_bezel_${tag}`, ledBezelGeo, matBay);
        bezel.position.set(0, 0.004, sgn * 0.51);
        const lens = makeMesh(`led_lens_${tag}`, ledLensGeo, matLed, false);
        lens.position.set(0, 0.008, sgn * 0.51);
        animGroup.add(bezel, lens);
    }
    approachPlateGeo.dispose();
    ledBezelGeo.dispose();
    ledLensGeo.dispose();

    if (hasHazardRail) {
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbLen, 0.014, 2, 2.5, 0.82));
        const bollardGeo = makeLatheProfile([[0, 0], [0.048, 0], [0.044, 0.042], [0.034, 0.054], [0, 0.054]], 10);
        const collarGeo = new THREE.CylinderGeometry(0.050, 0.050, 0.014, 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const curb = markNamedPart(makeMesh(`hazard_bumper_${tag}`, curbGeo, matHazard));
            curb.position.set(sgn * 0.88, L.curbH * 0.5 - 0.008, 0);
            animGroup.add(curb);

            for (const [zTag, zSgn] of [['f', 1], ['r', -1]]) {
                const bx = sgn * 0.88;
                const bz = zSgn * 0.84;
                const bollard = makeMesh(`deck_bollard_${tag}_${zTag}`, bollardGeo, matPlate);
                bollard.position.set(bx, -0.006, bz);
                const collar = makeMesh(`deck_bollard_collar_${tag}_${zTag}`, collarGeo, matBrass);
                collar.position.set(bx, 0.004, bz);
                animGroup.add(bollard, collar);
            }
        }
        curbGeo.dispose();
        bollardGeo.dispose();
        collarGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('interior_socket', animGroup, [0.14, bayFloorY + 0.01, 0.0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, 0.012, hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_hangar_floor_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}