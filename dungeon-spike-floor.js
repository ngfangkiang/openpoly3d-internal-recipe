// Asset: dungeon_spike_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m modular dungeon spike floor tile with prismatic retractable spike carriage, recessed pressure plate, and localized night runes.
// Rig: hinge_mechanism (spike_bed_pivot prismatic +Y slide) | Pivot: top-center (y=0) | Align: locked

export const meta = {
    id: 'dungeon_spike_floor',
    name: 'Dungeon Spike Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'retractable_spike_trap', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'trap', 'spike', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_forge', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        spikeGrid: { type: 'select', group: 'structure', default: '3x3', options: ['3x3', '4x4'] },
        hasCornerBraces: { type: 'boolean', group: 'structure', default: true },
        deployAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Spike Trap', values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.28, spikeGrid: '3x3', hasCornerBraces: true, deployAmount: 0.75, nightMode: false } },
        compact_min: { label: 'Armed Flush Tile', values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.22, spikeGrid: '3x3', hasCornerBraces: false, deployAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy 4x4 Forge Trap', values: { colorway: 'obsidian_forge', accentColor: '', slabThickness: 0.36, spikeGrid: '4x4', hasCornerBraces: true, deployAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Ember Rune Night', values: { colorway: 'obsidian_forge', accentColor: '#FF4D2E', slabThickness: 0.30, spikeGrid: '4x4', hasCornerBraces: true, deployAmount: 0.85, nightMode: true } },
        alt_silhouette: { label: 'Mossy 4x4 Ruin Trap', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabThickness: 0.26, spikeGrid: '4x4', hasCornerBraces: false, deployAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_blade_pendulum', 'dungeon_pressure_plate', 'dungeon_iron_grate_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_forge', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.22, 0.36, 0.28);
    const spikeGrid = pick(options.spikeGrid, ['3x3', '4x4'], '3x3');
    const hasCornerBraces = options.hasCornerBraces !== undefined ? Boolean(options.hasCornerBraces) : true;
    const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, spikeGrid, hasCornerBraces, deployAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6D7684', trim: '#4B525F', plate: '#5A626F', iron: '#343A44', steel: '#BCC8D4', brass: '#D4A24C', rune: '#FF9E2C' },
        obsidian_forge: { stone: '#464B56', trim: '#2E323A', plate: '#3A3F49', iron: '#262B33', steel: '#C4D0DC', brass: '#D89B3C', rune: '#FF4D2E' },
        mossy_ruin: { stone: '#627266', trim: '#435047', plate: '#536257', iron: '#30373D', steel: '#B2C0C8', brass: '#C69A4A', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);
    const gridN = spikeGrid === '4x4' ? 4 : 3;

    const L = strictLayout({
        tileSize: 2.0,
        slabThickness,
        recessFrameH: 0.044,
        recessBorder: 0.21,
        recessDepth: 0.032,
        plateSize: 1.50,
        plateThick: 0.024,
        plateTopY: -0.005,
        gridN,
        gridSpan: gridN === 4 ? 1.12 : 1.04,
        spikeH: Number((slabThickness * 0.90).toFixed(4)),
        spikeStroke: Number((slabThickness * 0.84).toFixed(4)),
        rSpikeBase: gridN === 4 ? 0.044 : 0.056,
        rCollarOuter: gridN === 4 ? 0.078 : 0.096,
        rCollarInner: gridN === 4 ? 0.050 : 0.062,
        rBore: gridN === 4 ? 0.046 : 0.058,
        rRivet: 0.022,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_floor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matPlate = makeMat('mat_pressure_plate', 'stone_mineral', {
        color: pal.plate, roughness: 0.82, metalness: 0.06,
        aoYRange: [-L.slabThickness, 0.02], weathering: 'subtle'
    });
    const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPitDark = makeMat('mat_bore_dark', 'secondary_trim', {
        color: '#191C22', roughness: 0.92, metalness: 0.02
    });
    const matRune = makeMat('mat_trap_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.06,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlateMat = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(28, 32, 38, 0.55)';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.35)';
        ctx.strokeRect(42, 42, w - 84, h - 84);
        ctx.strokeStyle = 'rgba(22, 26, 32, 0.38)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.5); ctx.lineTo(w - 24, h * 0.5);
        ctx.moveTo(w * 0.5, 24); ctx.lineTo(w * 0.5, h - 24);
        ctx.stroke();
        for (const cx of [58, w - 58]) {
            for (const cy of [58, h - 58]) {
                ctx.beginPath();
                ctx.arc(cx, cy, 14, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(212, 162, 76, 0.45)';
                ctx.lineWidth = 4;
                ctx.stroke();
            }
        }
    }, { size: 512, roughness: 0.78, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_trim) matByName.mat_floor_trim.color.set(p.trim);
        if (matByName.mat_pressure_plate) matByName.mat_pressure_plate.color.set(p.plate);
        if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
        if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
        if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
        if (matByName.mat_trap_rune) {
            matByName.mat_trap_rune.color.set(r);
            setDayEmissive(matByName.mat_trap_rune, r, 0.28);
            setNightEmissive(matByName.mat_trap_rune, r, 1.55);
        }
    });

    // 1. Structural 2.000m x 2.000m flat-mating base slab
    const baseBodyH = L.slabThickness - 0.036;
    const baseSlabGeo = makeRoundedBox(L.tileSize, baseBodyH, L.tileSize, 0.008, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z']
    });
    const baseSlab = markNamedPart(makeMesh('floor_base_slab', baseSlabGeo, matStone));
    baseSlab.position.set(0, -0.036 - baseBodyH * 0.5, 0);
    animGroup.add(baseSlab);
    baseSlabGeo.dispose();

    // 2. Recessed upper deck frame (top flush at y=0, inset 4mm inside ±1.0m)
    const recessFrameGeo = makeRecessedPanel(1.992, L.recessFrameH, 1.992, L.recessBorder, L.recessDepth, 0.008, { upAxis: '+y' });
    const recessFrame = markNamedPart(makeMesh('floor_recess_frame', recessFrameGeo, matTrim));
    recessFrame.position.set(0, -L.recessFrameH * 0.5, 0);
    animGroup.add(recessFrame);
    recessFrameGeo.dispose();

    // 3. Beveled perimeter flagstones (strictly inside |x|,|z| <= 0.994m)
    const flagGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.022, 0.175, 0.010, 2, 2.5));
    const flagGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.175, 0.022, 0.48, 0.010, 2, 2.5));
    const edgeOffsets = [-0.52, 0.0, 0.52];
    let flagIdx = 0;
    for (const sgn of [-1, 1]) {
        for (const off of edgeOffsets) {
            flagIdx++;
            const fX = makeMesh(`border_flagstone_z_${flagIdx}`, flagGeoX, flagIdx % 2 === 0 ? matStone : matTrim);
            fX.position.set(off, -0.002 + (rand() - 0.5) * 0.003, sgn * 0.896);
            fX.rotation.set((rand() - 0.5) * 0.02, 0, (rand() - 0.5) * 0.02);
            animGroup.add(fX);

            const fZ = makeMesh(`border_flagstone_x_${flagIdx}`, flagGeoZ, flagIdx % 2 === 1 ? matStone : matTrim);
            fZ.position.set(sgn * 0.896, -0.002 + (rand() - 0.5) * 0.003, off);
            fZ.rotation.set((rand() - 0.5) * 0.02, 0, (rand() - 0.5) * 0.02);
            animGroup.add(fZ);
        }
    }
    flagGeoX.dispose();
    flagGeoZ.dispose();

    // 4. Central pressure plate + surface decal
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateSize, L.plateThick, L.plateSize, 0.012, 2, 2.5));
    const pressurePlate = markNamedPart(makeMesh('trap_pressure_plate', plateGeo, matPlate));
    pressurePlate.position.set(0, L.plateTopY - L.plateThick * 0.5, 0);
    animGroup.add(pressurePlate);
    plateGeo.dispose();

    mountSurfaceDecal('trap_plate_decal', pressurePlate, decalPlateMat, [L.plateSize * 0.94, L.plateSize * 0.94], {
        face: '+y', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Recessed perimeter iron trench rails & localized rune warning strips
    const railLen = L.plateSize + 0.04;
    const trenchBarGeoX = makeRoundedBox(railLen, 0.016, 0.024, 0.005, 1, 2.5);
    const trenchBarGeoZ = makeRoundedBox(0.024, 0.016, railLen, 0.005, 1, 2.5);
    const runeStripGeoX = makeRoundedBox(L.plateSize * 0.56, 0.008, 0.012, 0.003, 1, 2.4);
    const runeStripGeoZ = makeRoundedBox(0.012, 0.008, L.plateSize * 0.56, 0.003, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'p' : 'n';
        const barZ = makeMesh(`trench_rail_z_${tag}`, trenchBarGeoX, matIron);
        barZ.position.set(0, -0.022, sgn * 0.768);
        animGroup.add(barZ);

        const barX = makeMesh(`trench_rail_x_${tag}`, trenchBarGeoZ, matIron);
        barX.position.set(sgn * 0.768, -0.022, 0);
        animGroup.add(barX);

        const rZ = makeMesh(`rune_strip_z_${tag}`, runeStripGeoX, matRune, false);
        rZ.position.set(0, -0.012, sgn * 0.768);
        animGroup.add(rZ);

        const rX = makeMesh(`rune_strip_x_${tag}`, runeStripGeoZ, matRune, false);
        rX.position.set(sgn * 0.768, -0.012, 0);
        animGroup.add(rX);
    }
    trenchBarGeoX.dispose();
    trenchBarGeoZ.dispose();
    runeStripGeoX.dispose();
    runeStripGeoZ.dispose();

    // 6. Underside mechanical housing & cross-ribs
    const underBoxGeo = makeRoundedBox(1.52, 0.036, 1.52, 0.012, 1, 2.5);
    const underHousing = markNamedPart(makeMesh('under_mechanism_housing', underBoxGeo, matIron));
    underHousing.position.set(0, -L.slabThickness + 0.022, 0);
    animGroup.add(underHousing);
    underBoxGeo.dispose();

    // 7. Spike aperture collars + dark bores + prismatic sliding spike carriage
    const collarRingPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        collarRingPts.push([Math.cos(a) * L.rCollarOuter, Math.sin(a) * L.rCollarOuter]);
    }
    const collarHolePts = [];
    for (let i = 7; i >= 0; i--) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        collarHolePts.push([Math.cos(a) * L.rCollarInner, Math.sin(a) * L.rCollarInner]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarRingPts, 0.022, 0.005, {
        axis: 'y', cornerRadius: 0.008, holes: [collarHolePts]
    }));
    const boreGeo = makeLatheProfile([
        [0, -0.018], [L.rBore, -0.018], [L.rBore, 0.002], [0, 0.002]
    ], 8);

    // Prismatic slide pivot for spike bed (zeroed rest pose; deployAmount sunk into offset group)
    const spikeBedPivot = markNamedPart(mountPivotAtLocal('spike_bed_pivot', animGroup, [0, -0.004 - L.spikeH, 0], {
        role: 'spike_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.spikeStroke] },
        defaultOpenRatio: deployAmount
    }));
    const spikeDeployOff = makeOffsetGroup(spikeBedPivot, 'spike_deploy_offset', [0, 0, 0], [0, deployAmount * L.spikeStroke, 0]);

    const carriageGeo = makeRoundedBox(L.gridSpan + 0.16, 0.024, L.gridSpan + 0.16, 0.008, 1, 2.4);
    const carriagePlate = markNamedPart(makeMesh('spike_carriage_plate', carriageGeo, matIron));
    carriagePlate.position.set(0, 0.012, 0);
    spikeDeployOff.add(carriagePlate);
    carriageGeo.dispose();

    const spikeProfile = [
        [0, 0.0],
        [L.rSpikeBase * 1.15, 0.0],
        [L.rSpikeBase * 1.15, L.spikeH * 0.12],
        [L.rSpikeBase * 0.88, L.spikeH * 0.18],
        [L.rSpikeBase * 0.68, L.spikeH * 0.42],
        [L.rSpikeBase * 0.36, L.spikeH * 0.74],
        [0.003, L.spikeH * 0.98],
        [0, L.spikeH]
    ];
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeProfile, 4)));
    const ferruleGeo = makeLatheProfile([
        [0, 0.0], [L.rSpikeBase * 1.24, 0.0], [L.rSpikeBase * 1.20, L.spikeH * 0.15], [0, L.spikeH * 0.15]
    ], 8);

    const step = L.gridN > 1 ? L.gridSpan / (L.gridN - 1) : 0;
    let cellIdx = 0;
    for (let ix = 0; ix < L.gridN; ix++) {
        for (let iz = 0; iz < L.gridN; iz++) {
            cellIdx++;
            const px = -L.gridSpan * 0.5 + ix * step;
            const pz = -L.gridSpan * 0.5 + iz * step;

            const collar = makeMesh(`spike_collar_${cellIdx}`, collarGeo, matIron);
            collar.position.set(px, L.plateTopY + 0.004, pz);
            animGroup.add(collar);

            const bore = makeMesh(`spike_bore_${cellIdx}`, boreGeo, matPitDark, false);
            bore.position.set(px, L.plateTopY - 0.001, pz);
            animGroup.add(bore);

            const spike = makeMesh(`spike_blade_${cellIdx}`, spikeGeo, matSteel);
            spike.position.set(px, 0.0, pz);
            spike.rotation.y = Math.PI * 0.25 + (rand() - 0.5) * 0.08;
            spikeDeployOff.add(spike);

            const ferrule = makeMesh(`spike_ferrule_${cellIdx}`, ferruleGeo, matIron);
            ferrule.position.set(px, 0.0, pz);
            spikeDeployOff.add(ferrule);
        }
    }
    collarGeo.dispose();
    boreGeo.dispose();
    spikeGeo.dispose();
    ferruleGeo.dispose();

    // 8. Optional forged iron corner L-braces, chunky brass rivets & corner rune studs
    if (hasCornerBraces) {
        const bracePts = [
            [0.0, 0.0], [0.24, 0.0], [0.24, 0.095], [0.095, 0.095], [0.095, 0.24], [0.0, 0.24]
        ];
        const braceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracePts, 0.028, 0.006, { axis: 'y', cornerRadius: 0.012 }));
        const rivetGeo = makeLatheProfile([
            [0, 0.0], [L.rRivet, 0.0], [L.rRivet * 0.85, 0.012], [L.rRivet * 0.4, 0.018], [0, 0.020]
        ], 8);
        const cornerStudGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));

        const corners = [
            { tag: 'fl', x: 0.986, z: 0.986, rotY: Math.PI },
            { tag: 'fr', x: -0.986, z: 0.986, rotY: Math.PI * 0.5 },
            { tag: 'bl', x: 0.986, z: -0.986, rotY: -Math.PI * 0.5 },
            { tag: 'br', x: -0.986, z: -0.986, rotY: 0 }
        ];
        for (const c of corners) {
            const sx = Math.sign(c.x);
            const sz = Math.sign(c.z);
            const brace = markNamedPart(makeMesh(`corner_brace_${c.tag}`, braceGeo, matIron));
            brace.position.set(c.x, 0.006, c.z);
            brace.rotation.y = c.rotY;
            animGroup.add(brace);

            const rivA = makeMesh(`corner_rivet_a_${c.tag}`, rivetGeo, matBrass);
            rivA.position.set(c.x - sx * 0.17, 0.018, c.z - sz * 0.052);
            const rivB = makeMesh(`corner_rivet_b_${c.tag}`, rivetGeo, matBrass);
            rivB.position.set(c.x - sx * 0.052, 0.018, c.z - sz * 0.17);
            animGroup.add(rivA, rivB);

            const stud = makeMesh(`corner_rune_stud_${c.tag}`, cornerStudGeo, matRune, false);
            stud.position.set(c.x - sx * 0.062, 0.022, c.z - sz * 0.062);
            animGroup.add(stud);
        }
        braceGeo.dispose();
        rivetGeo.dispose();
        cornerStudGeo.dispose();
    }

    // 9. Standard 2m modular snap sockets & gameplay sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', spikeDeployOff, [0, L.spikeH, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    // 10. Analytical physics colliders
    addCollider({
        name: 'col_floor_slab',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabThickness * 0.5, 0],
        halfExtents: [L.tileSize * 0.5, L.slabThickness * 0.5, L.tileSize * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(spikeDeployOff, {
        name: 'col_spike_hazard',
        type: 'box',
        parentNode: spikeDeployOff,
        layer: 'mechanism'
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