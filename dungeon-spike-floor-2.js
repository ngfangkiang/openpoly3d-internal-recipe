// Asset: dungeon_spike_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m top-center modular dungeon spike trap floor with prismatic slide rig.
// Controls: colorway, accentColor, slabThickness, spikeGrid, hasCornerRunes, openAmount, nightMode.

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
    sceneTags: ['dungeon', 'floor', 'modular', 'trap', 'spikes', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_forge', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.40, min: 0.32, max: 0.48, step: 0.04 },
        spikeGrid: { type: 'select', group: 'structure', default: '3x3', options: ['3x3', '4x4'] },
        hasCornerRunes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sprung Crypt Trap', values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.40, spikeGrid: '3x3', hasCornerRunes: true, openAmount: 0.8, nightMode: false } },
        compact_min: { label: 'Retracted Bare Tile', values: { colorway: 'crypt_slate', accentColor: '', slabThickness: 0.32, spikeGrid: '3x3', hasCornerRunes: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Obsidian 4x4 Full Spike', values: { colorway: 'obsidian_forge', accentColor: '', slabThickness: 0.48, spikeGrid: '4x4', hasCornerRunes: true, openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Arcane Night Trap', values: { colorway: 'crypt_slate', accentColor: '#FF3B6B', slabThickness: 0.44, spikeGrid: '3x3', hasCornerRunes: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Mossy 4x4 Ruin Trap', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabThickness: 0.36, spikeGrid: '4x4', hasCornerRunes: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_wall_portcullis', 'dungeon_pressure_plate', 'dungeon_corner_pillar', 'dungeon_dart_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_forge', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.32, 0.48, 0.40);
    const spikeGrid = pick(options.spikeGrid, ['3x3', '4x4'], '3x3');
    const hasCornerRunes = options.hasCornerRunes !== undefined ? Boolean(options.hasCornerRunes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, spikeGrid, hasCornerRunes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4C5462', iron: '#353C46', steel: '#B8C4D0', brass: '#C99B49', rune: '#FF9E2C' },
        obsidian_forge: { stone: '#3E424B', trim: '#2B2E36', iron: '#282C34', steel: '#C2CDD8', brass: '#D4A24C', rune: '#FF4D2E' },
        mossy_ruin: { stone: '#5E6E63', trim: '#445249', iron: '#343B40', steel: '#AEB9C2', brass: '#B69452', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);
    const gridN = spikeGrid === '4x4' ? 4 : 3;

    const L = strictLayout({
        tileSize: 2.0,
        slabH: slabThickness,
        curbW: 0.20,
        curbH: 0.044,
        pitSpan: 1.60,
        pitFloorY: -0.024,
        gridN,
        spikeH: slabThickness - 0.02,
        maxSpikeRise: slabThickness - 0.07,
        spikePivotY: -slabThickness + 0.04,
        rCollar: gridN === 4 ? 0.072 : 0.088,
        rSpikeBase: gridN === 4 ? 0.040 : 0.050,
        rRivet: 0.018,
        rRune: 0.052,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabH, 0.02]
    });
    const matTrim = makeMat('mat_floor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabH, 0.02]
    });
    const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_trap_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRune = makeMat('mat_trap_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('decal_trap_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14);
        ctx.lineTo(w * 0.84, cy);
        ctx.lineTo(cx, h * 0.86);
        ctx.lineTo(w * 0.16, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.40,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_trim) matByName.mat_floor_trim.color.set(p.trim);
        if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
        if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
        if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
        if (matByName.mat_trap_rune) {
            matByName.mat_trap_rune.color.set(r);
            setDayEmissive(matByName.mat_trap_rune, r, 0.28);
            setNightEmissive(matByName.mat_trap_rune, r, 1.55);
        }
        if (matByName.decal_trap_sigil) {
            setDayEmissive(matByName.decal_trap_sigil, r, 0.18);
            setNightEmissive(matByName.decal_trap_sigil, r, 1.25);
        }
    });

    // 1. Primary 2.000m x 2.000m seamless floor slab (top at y = -L.curbH)
    const baseH = L.slabH - L.curbH;
    const baseGeo = makeRoundedBox(L.tileSize, baseH, L.tileSize, 0.008, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    const baseSlab = markNamedPart(makeMesh('floor_base_slab', baseGeo, matStone));
    baseSlab.position.set(0, -L.curbH - baseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseGeo.dispose();

    // 2. Perimeter stone curbs flush at x = +-1.000, z = +-1.000, top at y = 0.000
    const curbNSGeo = makeRoundedBox(L.tileSize, L.curbH, L.curbW, 0.008, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    for (const [tag, sgn] of [['n', -1], ['s', 1]]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbNSGeo, matStone));
        curb.position.set(0, -L.curbH * 0.5, sgn * (L.tileSize * 0.5 - L.curbW * 0.5));
        animGroup.add(curb);
    }
    curbNSGeo.dispose();

    const curbEWGeo = makeRoundedBox(L.curbW, L.curbH, L.pitSpan, 0.008, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    for (const [tag, sgn] of [['w', -1], ['e', 1]]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbEWGeo, matStone));
        curb.position.set(sgn * (L.tileSize * 0.5 - L.curbW * 0.5), -L.curbH * 0.5, 0);
        animGroup.add(curb);
    }
    curbEWGeo.dispose();

    // 3. Recessed sunken iron pit deck & structural grate ribs
    const pitDeckGeo = makeRoundedBox(L.pitSpan - 0.012, 0.022, L.pitSpan - 0.012, 0.006, 1, L.smooth);
    const pitDeck = markNamedPart(makeMesh('trap_pit_floor', pitDeckGeo, matIron));
    pitDeck.position.set(0, L.pitFloorY - 0.011, 0);
    animGroup.add(pitDeck);
    pitDeckGeo.dispose();

    const frameBarNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitSpan + 0.06, 0.028, 0.056, 0.008, 1, 2.6));
    for (const [tag, sgn] of [['n', -1], ['s', 1]]) {
        const bar = markNamedPart(makeMesh(`iron_frame_${tag}`, frameBarNSGeo, matIron));
        bar.position.set(0, -0.008, sgn * (L.pitSpan * 0.5 + 0.002));
        animGroup.add(bar);
    }
    frameBarNSGeo.dispose();

    const frameBarEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.028, L.pitSpan - 0.056, 0.008, 1, 2.6));
    for (const [tag, sgn] of [['w', -1], ['e', 1]]) {
        const bar = markNamedPart(makeMesh(`iron_frame_${tag}`, frameBarEWGeo, matIron));
        bar.position.set(sgn * (L.pitSpan * 0.5 + 0.002), -0.008, 0);
        animGroup.add(bar);
    }
    frameBarEWGeo.dispose();

    const ribOffsets = L.gridN === 4 ? [-0.40, 0.0, 0.40] : [-0.26, 0.26];
    const ribXGeo = makeRoundedBox(L.pitSpan - 0.06, 0.014, 0.028, 0.004, 1, 2.4);
    const ribZGeo = makeRoundedBox(0.028, 0.014, L.pitSpan - 0.06, 0.004, 1, 2.4);
    for (let i = 0; i < ribOffsets.length; i++) {
        const rX = makeMesh(`pit_rib_x_${i + 1}`, ribXGeo, matTrim);
        rX.position.set(0, L.pitFloorY + 0.005, ribOffsets[i]);
        animGroup.add(rX);

        const rZ = makeMesh(`pit_rib_z_${i + 1}`, ribZGeo, matTrim);
        rZ.position.set(ribOffsets[i], L.pitFloorY + 0.012, 0);
        animGroup.add(rZ);
    }
    ribXGeo.dispose();
    ribZGeo.dispose();

    // 4. Anti-tiling hand-chiseled curb flagstones & chunky frame rivets (strictly inboard of +-0.96m)
    const flagDefs = [
        { pos: [-0.44, 0.003, 0.90], size: [0.46, 0.016, 0.12] },
        { pos: [0.42, 0.004, 0.90], size: [0.42, 0.016, 0.12] },
        { pos: [-0.40, 0.003, -0.90], size: [0.44, 0.016, 0.12] },
        { pos: [0.44, 0.004, -0.90], size: [0.48, 0.016, 0.12] },
        { pos: [-0.90, 0.003, -0.34], size: [0.12, 0.016, 0.46] },
        { pos: [0.90, 0.004, 0.36], size: [0.12, 0.016, 0.44] }
    ];
    for (let i = 0; i < flagDefs.length; i++) {
        const fd = flagDefs[i];
        const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fd.size[0], fd.size[1], fd.size[2], 0.005, 1, 2.4));
        const flag = makeMesh(`curb_flagstone_${i + 1}`, fGeo, matTrim);
        flag.position.set(fd.pos[0], fd.pos[1], fd.pos[2]);
        flag.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(flag);
        fGeo.dispose();
    }

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.008], [L.rRivet * 0.65, 0.015], [0, 0.017]
    ], 8);
    const rivetCoords = [
        [-0.78, 0.004, -0.78], [0.78, 0.004, -0.78], [-0.78, 0.004, 0.78], [0.78, 0.004, 0.78],
        [0, 0.004, -0.802], [0, 0.004, 0.802], [-0.802, 0.004, 0], [0.802, 0.004, 0]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`iron_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 5. Optional corner arcane pressure-plate runes & armored corner brackets
    if (hasCornerRunes) {
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.18, 0.010, 1, 2.5));
        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rRune * 1.24, 0], [L.rRune * 1.24, 0.012], [L.rRune * 1.04, 0.018], [0, 0.018]
        ], 10);
        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rRune * 0.42, 0));
        const corners = [[-0.87, -0.87], [0.87, -0.87], [-0.87, 0.87], [0.87, 0.87]];
        for (let i = 0; i < corners.length; i++) {
            const [cx, cz] = corners[i];
            const guard = markNamedPart(makeMesh(`corner_guard_${i + 1}`, guardGeo, matIron));
            guard.position.set(cx, 0.004, cz);
            animGroup.add(guard);

            const bezel = makeMesh(`corner_rune_bezel_${i + 1}`, bezelGeo, matBrass);
            bezel.position.set(cx, 0.015, cz);
            animGroup.add(bezel);

            mountSurfaceDecal(`corner_rune_decal_${i + 1}`, bezel, decalRuneMat, [L.rRune * 1.9, L.rRune * 1.9], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });

            const core = makeMesh(`corner_rune_core_${i + 1}`, coreGeo, matRune, false);
            core.position.set(cx, 0.036, cz);
            core.scale.set(1, 0.45, 1);
            animGroup.add(core);
        }
        guardGeo.dispose();
        bezelGeo.dispose();
        coreGeo.dispose();
    }

    // 6. Spike socket collars (stationary in pit) + Prismatic slide spike carriage
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar, 0.016], [L.rCollar * 0.80, 0.030], [0, 0.030]
    ], 8));
    const boreGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.62, 0], [L.rCollar * 0.62, 0.006], [0, 0.006]
    ], 8);

    const spikePivot = markNamedPart(mountPivotAtLocal('spike_plate_pivot', animGroup, [0, L.spikePivotY, 0], {
        role: 'trap_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [0, L.maxSpikeRise] }, slideAxis: [0, 1, 0], defaultOpenRatio: openAmount
    }));
    const spikeOff = makeOffsetGroup(spikePivot, 'spike_slide_offset', { rot: [0, 0, 0], pos: [0, openAmount * L.maxSpikeRise, 0] });

    const carriageGeo = makeRoundedBox(L.pitSpan - 0.14, 0.024, L.pitSpan - 0.14, 0.006, 1, 2.4);
    const carriagePlate = markNamedPart(makeMesh('spike_carriage_plate', carriageGeo, matIron));
    carriagePlate.position.set(0, -0.012, 0);
    spikeOff.add(carriagePlate);
    carriageGeo.dispose();

    const spikeBladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpikeBase * 1.18, 0],
        [L.rSpikeBase * 1.18, 0.028],
        [L.rSpikeBase * 0.92, 0.055],
        [L.rSpikeBase * 0.72, L.spikeH * 0.56],
        [L.rSpikeBase * 0.34, L.spikeH * 0.84],
        [0, L.spikeH]
    ], 4)));

    const spanUse = 1.12;
    const step = spanUse / (L.gridN - 1);
    let idx = 0;
    for (let ix = 0; ix < L.gridN; ix++) {
        for (let iz = 0; iz < L.gridN; iz++) {
            idx++;
            const sx = -spanUse * 0.5 + ix * step;
            const sz = -spanUse * 0.5 + iz * step;

            const collar = makeMesh(`spike_collar_${idx}`, collarGeo, matIron);
            collar.position.set(sx, L.pitFloorY - 0.002, sz);
            animGroup.add(collar);

            const bore = makeMesh(`spike_bore_${idx}`, boreGeo, matTrim);
            bore.position.set(sx, L.pitFloorY + 0.026, sz);
            animGroup.add(bore);

            const spike = makeMesh(`spike_blade_${idx}`, spikeBladeGeo, matSteel);
            spike.position.set(sx, 0, sz);
            spike.rotation.y = Math.PI * 0.25 + ((ix + iz) % 2) * (Math.PI * 0.125);
            spikeOff.add(spike);
        }
    }
    collarGeo.dispose();
    boreGeo.dispose();
    spikeBladeGeo.dispose();

    // 7. Standard 2m modular snap sockets & colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addCollider({
        name: 'col_floor_slab', type: 'box', parentNode: animGroup,
        center: [0, -L.slabH * 0.5, 0], halfExtents: [1.0, L.slabH * 0.5, 1.0], layer: 'architecture'
    });
    addAutoCollider(spikeOff, { name: 'col_spike_hazard', type: 'box', parentNode: spikeOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}