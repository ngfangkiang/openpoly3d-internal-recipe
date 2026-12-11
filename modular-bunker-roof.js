// Asset: modular_bunker_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked fortified bunker roof slab with recessed blast hatch, parapet variants, and armored vent/comms rig.
export const meta = {
    id: 'modular_bunker_roof',
    name: 'Modular Bunker Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'fortified_roof', 'tiling_slab'],
    sceneTags: ['bunker', 'roof', 'modular', 'concrete', 'military', 'fortification', 'hatch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_concrete', options: ['bunker_concrete', 'desert_fort', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        parapetStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['low_curb', 'crenellated', 'sandbag_berm'] },
        hasVentAndComms: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortified Bunker Roof', values: { colorway: 'bunker_concrete', accentColor: '', slabThickness: 0.38, parapetStyle: 'crenellated', hasVentAndComms: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Deck', values: { colorway: 'bunker_concrete', accentColor: '', slabThickness: 0.28, parapetStyle: 'low_curb', hasVentAndComms: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Open Command Roof', values: { colorway: 'tactical_slate', accentColor: '', slabThickness: 0.48, parapetStyle: 'crenellated', hasVentAndComms: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Night Watch Perimeter', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', slabThickness: 0.38, parapetStyle: 'low_curb', hasVentAndComms: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Desert Sandbag Bastion', values: { colorway: 'desert_fort', accentColor: '#00E5FF', slabThickness: 0.44, parapetStyle: 'sandbag_berm', hasVentAndComms: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['modular_bunker_wall', 'modular_bunker_blast_door', 'modular_bunker_corner_pillar', 'tactical_sandbag_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_concrete', 'desert_fort', 'tactical_slate'], 'bunker_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.28, 0.48, 0.38);
    const parapetStyle = pick(options.parapetStyle, ['low_curb', 'crenellated', 'sandbag_berm'], 'crenellated');
    const hasVentAndComms = options.hasVentAndComms !== undefined ? Boolean(options.hasVentAndComms) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, parapetStyle, hasVentAndComms, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bunker_concrete: { concrete: '#7A828C', trim: '#565E68', steel: '#3A424D', brass: '#D4A24C', sandbag: '#A89474', beacon: '#FF9E2C' },
        desert_fort: { concrete: '#C2AE8E', trim: '#8F7B5E', steel: '#4A4640', brass: '#D6A44A', sandbag: '#B8A07A', beacon: '#00E5FF' },
        tactical_slate: { concrete: '#545D6B', trim: '#3B424D', steel: '#2C333D', brass: '#C99846', sandbag: '#6F7568', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lowerSlabH = slabThickness * 0.62;
    const upperSlabH = slabThickness - lowerSlabH;
    const parapetExtraH = parapetStyle === 'crenellated' ? 0.36 : (parapetStyle === 'sandbag_berm' ? 0.32 : 0.14);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        lowerSlabH,
        upperSlabH,
        upperW: 1.92,
        upperD: 1.92,
        curbH: 0.12,
        curbT: 0.12,
        merlonH: 0.26,
        totalConcreteH: slabThickness + parapetExtraH,
        hatchX: -0.18,
        hatchZ: 0.08,
        hatchW: 0.82,
        hatchD: 0.82,
        coamingH: 0.22,
        lidThick: 0.068,
        ventX: 0.56,
        ventZ: -0.44,
        mastX: 0.72,
        mastZ: -0.68,
        rHandwheel: 0.145,
        rMastBase: 0.055,
        rPipe: 0.028
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.totalConcreteH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.totalConcreteH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSandbag = makeMat('mat_bunker_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDeckStencil = makeCanvasDecal('mat_decal_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B84B';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#242930';
        ctx.fillRect(28, 28, w - 56, 56);
        ctx.fillStyle = '#E5B84B';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, 56, w - 72);
        ctx.fillStyle = '#E8EDF2';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('R-02', w * 0.5, 148, w - 72);
        ctx.fillStyle = '#E5B84B';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(36 + i * 32, h - 54, 18, 22);
        }
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04 });

    const matHatchWarning = makeCanvasDecal('mat_decal_hatch_warning', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#22272E';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E5B84B';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 8);
            ctx.lineTo(i * 44 + 22, 8);
            ctx.lineTo(i * 44 + 8, 34);
            ctx.lineTo(i * 44 - 14, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLAST HATCH', w * 0.5, h * 0.68, w - 36);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_concrete;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_sandbag) matByName.mat_bunker_sandbag.color.set(p.sandbag);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.30);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Concrete Slab + Stepped Upper Armor Deck
    const slabLower = markNamedPart(makeMesh(
        'roof_slab_lower',
        makeRoundedBox(L.tileW, L.lowerSlabH, L.tileD, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    slabLower.position.set(0, L.lowerSlabH * 0.5, 0);
    animGroup.add(slabLower);

    const slabUpper = markNamedPart(makeMesh(
        'roof_slab_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperSlabH + 0.012, L.upperD, 0.024, 2, 2.5)),
        matConcrete
    ));
    slabUpper.position.set(0, L.lowerSlabH + (L.upperSlabH - 0.012) * 0.5, 0);
    animGroup.add(slabUpper);

    // 2. Corner Steel Crane Lifting Lugs & Side Drainage Scuppers (strictly inside |x|,|z| <= 0.992)
    const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.04, 0.14, 0.008, 1, 2.6));
    const lugLoopGeo = new THREE.TorusGeometry(0.036, 0.012, 6, 12, Math.PI);
    const cornerCoords = [[-0.87, -0.87, 'br'], [0.87, -0.87, 'bl'], [-0.87, 0.87, 'fr'], [0.87, 0.87, 'fl']];
    for (const [cx, cz, tag] of cornerCoords) {
        const plate = makeMesh(`lift_lug_plate_${tag}`, lugPlateGeo, matSteel);
        plate.position.set(cx, L.slabH + 0.014, cz);
        const loop = makeMesh(`lift_lug_ring_${tag}`, lugLoopGeo, matBrass);
        loop.position.set(cx, L.slabH + 0.028, cz);
        loop.rotation.y = Math.atan2(cx, cz);
        animGroup.add(plate, loop);
    }
    lugPlateGeo.dispose();
    lugLoopGeo.dispose();

    const scupperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.075, 0.045, 0.008, 1, 2.6));
    const scupperPositions = [
        [0, L.lowerSlabH + L.upperSlabH * 0.45, 0.962, 0, 'f'],
        [0, L.lowerSlabH + L.upperSlabH * 0.45, -0.962, Math.PI, 'b'],
        [0.962, L.lowerSlabH + L.upperSlabH * 0.45, 0, Math.PI * 0.5, 'l'],
        [-0.962, L.lowerSlabH + L.upperSlabH * 0.45, 0, -Math.PI * 0.5, 'r']
    ];
    for (const [sx, sy, sz, ry, tag] of scupperPositions) {
        const scupper = makeMesh(`roof_scupper_${tag}`, scupperGeo, matSteel);
        scupper.position.set(sx, sy, sz);
        scupper.rotation.y = ry;
        animGroup.add(scupper);
    }
    scupperGeo.dispose();

    // 3. Perimeter Curb & Parapet Variants (all inset <= 0.96m)
    const curbSpan = 1.56;
    const curbXGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbSpan, L.curbH + 0.015, L.curbT, 0.014, 1, 2.5));
    const curbZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbT, L.curbH + 0.015, curbSpan, 0.014, 1, 2.5));
    const curbY = L.slabH + (L.curbH - 0.015) * 0.5;
    for (const [tag, px, pz, geo] of [
        ['f', 0, 0.88, curbXGeo], ['b', 0, -0.88, curbXGeo],
        ['l', 0.88, 0, curbZGeo], ['r', -0.88, 0, curbZGeo]
    ]) {
        const curb = makeMesh(`parapet_curb_${tag}`, geo, matTrim);
        curb.position.set(px, curbY, pz);
        animGroup.add(curb);
    }
    curbXGeo.dispose();
    curbZGeo.dispose();

    if (parapetStyle === 'crenellated') {
        const merlonPts = [[-0.24, 0], [0.24, 0], [0.19, L.merlonH], [-0.19, L.merlonH]];
        const merlonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(merlonPts, 0.14, 0.012, { axis: 'z', cornerRadius: 0.014 }));
        const merlonY = L.slabH + L.curbH - 0.012;
        const merlonSpecs = [
            [-0.44, 0.87, 0, 'f1'], [0.44, 0.87, 0, 'f2'],
            [-0.44, -0.87, Math.PI, 'b1'], [0.44, -0.87, Math.PI, 'b2'],
            [0.87, -0.44, Math.PI * 0.5, 'l1'], [0.87, 0.44, Math.PI * 0.5, 'l2'],
            [-0.87, -0.44, -Math.PI * 0.5, 'r1'], [-0.87, 0.44, -Math.PI * 0.5, 'r2']
        ];
        for (const [mx, mz, ry, tag] of merlonSpecs) {
            const m = makeMesh(`parapet_merlon_${tag}`, merlonGeo, matTrim);
            m.position.set(mx, merlonY, mz);
            m.rotation.y = ry;
            animGroup.add(m);
        }
        merlonGeo.dispose();
    } else if (parapetStyle === 'sandbag_berm') {
        const bagGeo = makeRoundedBox(0.38, 0.13, 0.21, 0.052, 2, 2.2);
        const baseY = L.slabH + L.curbH + 0.048;
        const bagPlacements = [
            [-0.54, baseY, 0.84, 0], [-0.12, baseY, 0.84, 0], [0.30, baseY, 0.84, 0], [0.68, baseY, 0.82, 0.18],
            [-0.33, baseY + 0.11, 0.83, 0], [0.10, baseY + 0.11, 0.83, 0], [0.50, baseY + 0.11, 0.82, 0.08],
            [0.84, baseY, 0.46, Math.PI * 0.5], [0.84, baseY, 0.04, Math.PI * 0.5], [0.84, baseY, -0.38, Math.PI * 0.5],
            [0.83, baseY + 0.11, 0.25, Math.PI * 0.5], [0.83, baseY + 0.11, -0.17, Math.PI * 0.5]
        ];
        for (let i = 0; i < bagPlacements.length; i++) {
            const [bx, by, bz, ry] = bagPlacements[i];
            const bag = makeMesh(`sandbag_berm_${i + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.set((rand() - 0.5) * 0.06, ry + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
            animGroup.add(bag);
        }
        bagGeo.dispose();
    }

    // 4. Recessed Armored Blast Hatch Coaming + Interior Ladder Rungs
    const coamingY = L.slabH + L.coamingH * 0.5 - 0.02;
    const coamingTopY = L.slabH + L.coamingH - 0.02;
    const hatchCoaming = markNamedPart(makeMesh(
        'hatch_coaming_well',
        makeRecessedPanel(L.hatchW, L.coamingH, L.hatchD, 0.08, 0.19, 0.012, { upAxis: '+y' }),
        matTrim
    ));
    hatchCoaming.position.set(L.hatchX, coamingY, L.hatchZ);
    hatchCoaming.userData.aoOccluder = false;
    animGroup.add(hatchCoaming);

    const steelRim = markNamedPart(makeMesh(
        'hatch_coaming_rim',
        makeRecessedPanel(L.hatchW + 0.024, 0.045, L.hatchD + 0.024, 0.075, 0.040, 0.008, { upAxis: '+y', omitBack: true }),
        matSteel
    ));
    steelRim.position.set(L.hatchX, coamingTopY - 0.012, L.hatchZ);
    animGroup.add(steelRim);

    const rungGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8);
    rungGeo.rotateZ(Math.PI * 0.5);
    for (const [idx, ryOff] of [[1, 0.06], [2, 0.14]]) {
        const rung = makeMesh(`hatch_ladder_rung_${idx}`, rungGeo, matBrass);
        rung.position.set(L.hatchX, coamingTopY - ryOff, L.hatchZ + L.hatchD * 0.5 - 0.13);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 5. Articulated Hinged Blast Hatch Lid (hinge_mechanism)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hatchX, coamingTopY + 0.012, L.hatchZ - L.hatchD * 0.5 + 0.03], {
        role: 'hatch_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

    const lidPanel = markNamedPart(makeMesh(
        'blast_hatch_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.01, L.lidThick, L.hatchD + 0.01, 0.016, 2, 2.5)),
        matSteel
    ));
    lidPanel.position.set(0, L.lidThick * 0.5, L.hatchD * 0.5 - 0.03);
    lidOff.add(lidPanel);

    const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.026, L.hatchD - 0.12, 0.008, 1, 2.6));
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const rib = makeMesh(`hatch_rib_${tag}`, lidRibGeo, matSteel);
        rib.position.set(sgn * 0.28, L.lidThick + 0.010, L.hatchD * 0.5 - 0.03);
        lidOff.add(rib);
    }
    lidRibGeo.dispose();

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.11, 8);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const [sgn, tag] of [[-1, 'r'], [1, 'l']]) {
        const knuckle = makeMesh(`hatch_hinge_knuckle_${tag}`, hingeKnuckleGeo, matBrass);
        knuckle.position.set(sgn * 0.24, 0.004, 0);
        lidOff.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    // Chunky Handwheel Lock Mechanism on Hatch Center
    const wheelCenterZ = L.hatchD * 0.5 - 0.06;
    const wheelY = L.lidThick + 0.048;
    const wheelBoss = makeMesh('hatch_wheel_boss', makeLatheProfile([[0, 0], [0.044, 0], [0.040, 0.042], [0.026, 0.058], [0, 0.058]], 10), matBrass);
    wheelBoss.position.set(0, L.lidThick - 0.004, wheelCenterZ);
    lidOff.add(wheelBoss);

    const wheelRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.018, 8, 18);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('hatch_handwheel_rim', wheelRimGeo, matBrass));
    wheelRim.position.set(0, wheelY, wheelCenterZ);
    lidOff.add(wheelRim);
    wheelRimGeo.dispose();

    const spokeGeo = new THREE.CylinderGeometry(0.011, 0.011, L.rHandwheel * 1.92, 6);
    spokeGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const spoke = makeMesh(`hatch_wheel_spoke_${i + 1}`, spokeGeo, matSteel);
        spoke.position.set(0, wheelY, wheelCenterZ);
        spoke.rotation.y = i * Math.PI * 0.5;
        lidOff.add(spoke);
    }
    spokeGeo.dispose();

    // Front Latch Clasp on Coaming
    const frontClasp = makeMesh('hatch_front_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.065, 0.055, 0.010, 1, 2.6)), matBrass);
    frontClasp.position.set(L.hatchX, coamingTopY - 0.025, L.hatchZ + L.hatchD * 0.5 + 0.02);
    animGroup.add(frontClasp);

    // 6. Surface Decals (Unobstructed Deck Stencil + Hatch Front Warning Plate)
    mountSurfaceDecal('decal_deck_sector', slabUpper, matDeckStencil, [0.46, 0.46], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0.54, -0.44], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_hatch_warning', lidPanel, matHatchWarning, [0.46, 0.115], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.28], conformToSurface: 'auto', parent: lidOff
    });

    // 7. Armored Air-Intake Vent Hood, Conduit Pipe & Tactical Comms Beacon
    if (hasVentAndComms) {
        const ventProfile = [[-0.24, 0], [0.24, 0], [0.24, 0.16], [0.06, 0.30], [-0.24, 0.30]];
        const ventHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ventProfile, 0.42, 0.016, { axis: 'x', cornerRadius: 0.016 }));
        const ventHood = markNamedPart(makeMesh('vent_armored_hood', ventHoodGeo, matSteel));
        ventHood.position.set(L.ventX, L.slabH - 0.015, L.ventZ);
        animGroup.add(ventHood);
        ventHoodGeo.dispose();

        const louverGeo = makeRoundedBox(0.32, 0.026, 0.042, 0.006, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const lv = makeMesh(`vent_louver_${i + 1}`, louverGeo, matTrim);
            lv.position.set(L.ventX, L.slabH + 0.06 + i * 0.065, L.ventZ + 0.22 - i * 0.04);
            lv.rotation.x = 0.32;
            animGroup.add(lv);
        }
        louverGeo.dispose();

        const conduitPts = [
            [L.ventX - 0.18, L.slabH + L.rPipe, L.ventZ + 0.04],
            [L.ventX - 0.36, L.slabH + L.rPipe, L.ventZ + 0.04],
            [L.hatchX + L.hatchW * 0.5 + 0.08, L.slabH + L.rPipe, L.hatchZ - 0.14],
            [L.hatchX + L.hatchW * 0.5 - 0.02, L.slabH + L.rPipe, L.hatchZ - 0.14]
        ];
        const conduit = markNamedPart(makeMesh('roof_conduit_pipe', makeTaperedTube(conduitPts, L.rPipe, 14, 8), matSteel));
        animGroup.add(conduit);

        const clampGeo = makeRoundedBox(0.06, 0.062, 0.085, 0.008, 1, 2.5);
        const clamp1 = makeMesh('conduit_clamp_1', clampGeo, matBrass);
        clamp1.position.set(L.ventX - 0.28, L.slabH + 0.026, L.ventZ + 0.04);
        animGroup.add(clamp1);
        clampGeo.dispose();

        const mastPoleGeo = makeLatheProfile([
            [0, 0], [L.rMastBase, 0], [L.rMastBase, 0.05], [0.028, 0.08],
            [0.022, 0.52], [0.036, 0.55], [0.036, 0.60], [0, 0.60]
        ], 10);
        const mastPole = markNamedPart(makeMesh('comms_mast_pole', mastPoleGeo, matSteel));
        mastPole.position.set(L.mastX, L.slabH - 0.012, L.mastZ);
        animGroup.add(mastPole);
        mastPoleGeo.dispose();

        const beaconCore = markNamedPart(makeMesh('comms_beacon_core', new THREE.OctahedronGeometry(0.032, 1), matBeacon, false));
        beaconCore.position.set(L.mastX, L.slabH + 0.635, L.mastZ);
        animGroup.add(beaconCore);

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.046, 0], [0.048, 0.045], [0.038, 0.082], [0.018, 0.098], [0, 0.102]
        ], 12);
        const beaconDome = makeMesh('comms_beacon_dome', beaconDomeGeo, matGlass, false);
        beaconDome.position.set(L.mastX, L.slabH + 0.585, L.mastZ);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();
    }

    // 8. Modular Snap & Mechanism Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [L.hatchX, L.slabH + 0.02, L.hatchZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + 0.01, L.hatchD * 0.5 - 0.03], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([slabLower, slabUpper], { name: 'col_roof_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lidOff, { name: 'col_hatch_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}