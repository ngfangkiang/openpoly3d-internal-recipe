// Asset: modular_dungeon_pit_trap_tile | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m dungeon pit trap floor tile with dual hinged trapdoors, recessed masonry shaft, forged spikes, and rune trigger decal.

export const meta = {
    id: 'modular_dungeon_pit_trap_tile',
    name: 'Modular Dungeon Pit Trap Tile',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pit_trap_trigger', 'hinged_trapdoor', 'tiling_floor'],
    sceneTags: ['dungeon', 'pit', 'trap', 'floor', 'tile', 'modular', 'spikes', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_forge', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pitDepth: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 1.02, step: 0.08 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        hasCornerBollards: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Pit Trap',
            values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 0.78, hasSpikes: true, hasCornerBollards: true, openAmount: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Shallow Closed Hatch',
            values: { colorway: 'crypt_slate', accentColor: '', pitDepth: 0.62, hasSpikes: false, hasCornerBollards: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Deep Obsidian Spike Pit',
            values: { colorway: 'obsidian_forge', accentColor: '#FF5A2C', pitDepth: 1.02, hasSpikes: true, hasCornerBollards: true, openAmount: 0.9, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Armed Night',
            values: { colorway: 'crypt_slate', accentColor: '#00E5FF', pitDepth: 0.78, hasSpikes: true, hasCornerBollards: false, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Open Catacomb',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', pitDepth: 0.70, hasSpikes: false, hasCornerBollards: true, openAmount: 0.85, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_dungeon_arch_wall',
        'modular_dungeon_floor_tile',
        'dungeon_wall_lever_trigger',
        'dungeon_iron_portcullis_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_forge', 'mossy_catacomb'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pitDepth = clamp(options.pitDepth, 0.62, 1.02, 0.78);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const hasCornerBollards = options.hasCornerBollards !== undefined ? Boolean(options.hasCornerBollards) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pitDepth, hasSpikes, hasCornerBollards, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6C7582', trim: '#4D5563', wood: '#70492B', iron: '#363D47', brass: '#CFA04C', rune: '#00E5FF' },
        obsidian_forge: { stone: '#464A54', trim: '#2E323A', wood: '#573620', iron: '#2A2F38', brass: '#D9923B', rune: '#FF5A2C' },
        mossy_catacomb: { stone: '#617066', trim: '#445249', wood: '#5E432A', iron: '#333A40', brass: '#BFA054', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckH: 0.16,
        pitW: 1.12,
        pitD: 1.12,
        pitDepth,
        pitWallT: 0.14,
        pitFloorT: 0.10,
        rimW: 0.44,
        leafW: 0.535,
        leafD: 1.06,
        leafH: 0.044,
        hingeX: 0.545,
        hingeY: -0.024,
        maxSwingRad: 1.44,
        rSpikeBase: 0.036,
        spikeH: 0.24,
        rRing: 0.048,
        rRivet: 0.015,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_pit_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [-L.pitDepth, 0.0],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_pit_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [-L.pitDepth, 0.0],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWood = makeMat('mat_pit_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03
    });
    const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_pit_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalRune = makeCanvasDecal('mat_pit_trigger_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#2A3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx.moveTo(cx + Math.cos(a) * rOut * 0.28, cy + Math.sin(a) * rOut * 0.28);
            ctx.lineTo(cx + Math.cos(a) * rOut * 0.80, cy + Math.sin(a) * rOut * 0.80);
        }
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', cx, cy + w * 0.015, w * 0.36);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
        if (matByName.mat_pit_trim) matByName.mat_pit_trim.color.set(p.trim);
        if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
        if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
        if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
        if (matByName.mat_pit_rune) {
            matByName.mat_pit_rune.color.set(r);
            setDayEmissive(matByName.mat_pit_rune, r, 0.25);
            setNightEmissive(matByName.mat_pit_rune, r, 1.55);
        }
        if (matByName.mat_pit_trigger_decal) {
            setDayEmissive(matByName.mat_pit_trigger_decal, r, 0.18);
            setNightEmissive(matByName.mat_pit_trigger_decal, r, 1.25);
        }
    });

    const sideRimGeo = makeRoundedBox(L.rimW, L.deckH, L.tileD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rim = markNamedPart(makeMesh(`deck_rim_${tag}`, sideRimGeo, matStone));
        rim.position.set(sgn * (L.tileW * 0.5 - L.rimW * 0.5), -L.deckH * 0.5, 0);
        animGroup.add(rim);
    }
    sideRimGeo.dispose();

    const fbRimGeo = makeRoundedBox(L.pitW, L.deckH, L.rimW, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const frontRim = markNamedPart(makeMesh('deck_rim_front', fbRimGeo, matStone));
    frontRim.position.set(0, -L.deckH * 0.5, L.tileD * 0.5 - L.rimW * 0.5);
    const backRim = markNamedPart(makeMesh('deck_rim_back', fbRimGeo, matStone));
    backRim.position.set(0, -L.deckH * 0.5, -(L.tileD * 0.5 - L.rimW * 0.5));
    animGroup.add(frontRim, backRim);
    fbRimGeo.dispose();

    const shaftH = L.pitDepth - L.deckH;
    const shaftY = -L.deckH - shaftH * 0.5;
    const lrWallGeo = makeRoundedBox(L.pitWallT, shaftH, L.pitD + L.pitWallT * 2, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`pit_wall_${tag}`, lrWallGeo, matTrim));
        wall.position.set(sgn * (L.pitW * 0.5 + L.pitWallT * 0.5), shaftY, 0);
        animGroup.add(wall);
    }
    lrWallGeo.dispose();

    const fbWallGeo = makeRoundedBox(L.pitW, shaftH, L.pitWallT, 0.008, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const wall = markNamedPart(makeMesh(`pit_wall_${tag}`, fbWallGeo, matTrim));
        wall.position.set(0, shaftY, sgn * (L.pitD * 0.5 + L.pitWallT * 0.5));
        animGroup.add(wall);
    }
    fbWallGeo.dispose();

    const pitFloor = markNamedPart(makeMesh(
        'pit_floor_slab',
        makeRoundedBox(L.pitW + L.pitWallT * 2, L.pitFloorT, L.pitD + L.pitWallT * 2, 0.010, 1, 2.6),
        matTrim
    ));
    pitFloor.position.set(0, -L.pitDepth - L.pitFloorT * 0.5, 0);
    animGroup.add(pitFloor);

    const pitGrate = makeMesh(
        'pit_floor_iron_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pitW - 0.08, 0.024, L.pitD - 0.08, 0.006, 1, 2.5)),
        matIron
    );
    pitGrate.position.set(0, -L.pitDepth + 0.008, 0);
    animGroup.add(pitGrate);

    const collarThick = 0.044;
    const collarH = 0.026;
    const collarLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarThick, collarH, L.pitD + collarThick * 2, 0.006, 1, 2.6));
    const collarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitW, collarH, collarThick, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const cLR = makeMesh(`pit_collar_${sgn > 0 ? 'l' : 'r'}`, collarLRGeo, matIron);
        cLR.position.set(sgn * (L.pitW * 0.5 + collarThick * 0.5), 0.004, 0);
        const cFB = makeMesh(`pit_collar_${sgn > 0 ? 'f' : 'b'}`, collarFBGeo, matIron);
        cFB.position.set(0, 0.004, sgn * (L.pitD * 0.5 + collarThick * 0.5));
        animGroup.add(cLR, cFB);
    }
    collarLRGeo.dispose();
    collarFBGeo.dispose();

    const ledgeGeo = makeRoundedBox(L.pitW - 0.04, 0.045, 0.032, 0.006, 1, 2.5);
    const ledgeY = -L.deckH - shaftH * 0.45;
    for (const sgn of [-1, 1]) {
        const ledge = makeMesh(`pit_inner_ledge_${sgn > 0 ? 'f' : 'b'}`, ledgeGeo, matStone);
        ledge.position.set(0, ledgeY, sgn * (L.pitD * 0.5 - 0.010));
        animGroup.add(ledge);
    }
    ledgeGeo.dispose();

    const flagCoords = [
        [-0.78, -0.44, 0.28, 0.46, true],
        [-0.78, 0.10, 0.28, 0.52, false],
        [-0.78, 0.58, 0.28, 0.34, true],
        [0.78, -0.52, 0.28, 0.38, false],
        [0.78, -0.02, 0.28, 0.50, true],
        [0.78, 0.48, 0.28, 0.40, false],
        [-0.28, 0.78, 0.46, 0.28, true],
        [0.28, 0.78, 0.46, 0.28, false],
        [-0.26, -0.78, 0.48, 0.28, false],
        [0.28, -0.78, 0.44, 0.28, true]
    ];
    for (let i = 0; i < flagCoords.length; i++) {
        const [fx, fz, fw, fd, useTrim] = flagCoords[i];
        const fh = 0.014 + rand() * 0.006;
        const flagGeo = makeRoundedBox(fw, fh, fd, 0.005, 1, 2.4);
        const flag = makeMesh(`deck_flagstone_${i + 1}`, flagGeo, useTrim ? matTrim : matStone);
        flag.position.set(fx, fh * 0.5 - 0.003, fz);
        flag.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
        animGroup.add(flag);
    }

    const triggerPad = markNamedPart(makeMesh(
        'trigger_medallion_pad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.018, 0.24, 0.006, 1, 2.6)),
        matBrass
    ));
    triggerPad.position.set(0, 0.006, 0.78);
    animGroup.add(triggerPad);
    mountSurfaceDecal('trigger_rune_decal', triggerPad, matDecalRune, [0.20, 0.20], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const knuckleGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.11, lodSeg(10, 6));
    knuckleGeo.rotateX(Math.PI * 0.5);
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.016, lodSeg(8, 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsZ = sgn > 0 ? [0, 82] : [-82, 0];
        const swingRad = sgn * openAmount * L.maxSwingRad;

        for (const kz of [-0.34, 0.34]) {
            const knuckle = makeMesh(`hinge_knuckle_${tag}_${kz > 0 ? 'f' : 'b'}`, knuckleGeo, matIron);
            knuckle.position.set(sgn * L.hingeX, L.hingeY + 0.022, kz);
            animGroup.add(knuckle);
        }

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, L.hingeY, 0], {
            role: 'trapdoor_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: limitsZ },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, 0, swingRad] });

        const leafCenterX = -sgn * (L.leafW * 0.5);
        const leafCore = markNamedPart(makeMesh(
            `trapdoor_leaf_${tag}`,
            makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.008, 2, 2.5),
            matWood
        ));
        leafCore.position.set(leafCenterX, 0, 0);
        doorOff.add(leafCore);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.90, L.leafH + 0.016, 0.072, 0.006, 1, 2.7));
        for (const [si, sz] of [[1, -0.34], [2, 0.34]]) {
            const strap = makeMesh(`trapdoor_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(leafCenterX, 0.002, sz);
            doorOff.add(strap);

            for (const rxFrac of [0.22, 0.78]) {
                const rivet = makeMesh(`trapdoor_rivet_${tag}_${si}_${rxFrac > 0.5 ? 'in' : 'out'}`, rivetGeo, matBrass);
                rivet.position.set(-sgn * (L.leafW * rxFrac), L.leafH * 0.5 + 0.008, sz);
                doorOff.add(rivet);
            }
        }
        strapGeo.dispose();

        const plankGeo = makeRoundedBox(L.leafW * 0.84, 0.014, 0.24, 0.005, 1, 2.4);
        for (const [pi, pz] of [[1, -0.36], [2, 0.0], [3, 0.36]]) {
            const plank = makeMesh(`trapdoor_camo_slate_${tag}_${pi}`, plankGeo, pi === 2 ? matTrim : matStone);
            plank.position.set(leafCenterX, L.leafH * 0.5 + 0.004, pz);
            doorOff.add(plank);
        }
        plankGeo.dispose();

        const underBrace = makeMesh(
            `trapdoor_under_brace_${tag}`,
            makeRoundedBox(0.064, 0.036, L.leafD * 0.88, 0.006, 1, 2.5),
            matIron
        );
        underBrace.position.set(leafCenterX, -L.leafH * 0.5 - 0.012, 0);
        doorOff.add(underBrace);
    }
    knuckleGeo.dispose();
    rivetGeo.dispose();

    if (hasSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSpikeBase, 0],
            [L.rSpikeBase * 0.72, L.spikeH * 0.28],
            [L.rSpikeBase * 0.34, L.spikeH * 0.72],
            [0, L.spikeH]
        ], lodSeg(8, 6)));
        const baseCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rSpikeBase * 1.65, 0],
            [L.rSpikeBase * 1.45, 0.026],
            [L.rSpikeBase * 0.95, 0.034],
            [0, 0.034]
        ], lodSeg(8, 6));

        const gridOffsets = [-0.30, 0.0, 0.30];
        let sIdx = 0;
        for (const sx of gridOffsets) {
            for (const sz of gridOffsets) {
                sIdx += 1;
                const jx = sx + (rand() - 0.5) * 0.035;
                const jz = sz + (rand() - 0.5) * 0.035;
                const collar = makeMesh(`pit_spike_collar_${sIdx}`, baseCollarGeo, matIron);
                collar.position.set(jx, -L.pitDepth + 0.004, jz);
                const spike = makeMesh(`pit_spike_${sIdx}`, spikeGeo, matIron);
                spike.position.set(jx, -L.pitDepth + 0.014, jz);
                spike.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
                animGroup.add(collar, spike);
            }
        }
        spikeGeo.dispose();
        baseCollarGeo.dispose();
    }

    if (hasCornerBollards) {
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.078, 0.18, 0.012, 1, 2.5));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.024, 0.14, 0.008, 1, 2.6));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011, 6, lodSeg(12, 8));
        const pipGeo = makeRoundedBox(0.055, 0.016, 0.055, 0.004, 1, 2.4);

        const corners = [[-0.81, -0.81, 'rb'], [0.81, -0.81, 'lb'], [-0.81, 0.81, 'rf'], [0.81, 0.81, 'lf']];
        for (const [cx, cz, cTag] of corners) {
            const bollard = markNamedPart(makeMesh(`corner_bollard_${cTag}`, bollardGeo, matTrim));
            bollard.position.set(cx, 0.032, cz);
            const cap = makeMesh(`corner_cap_${cTag}`, capGeo, matIron);
            cap.position.set(cx, 0.076, cz);
            const pip = makeMesh(`corner_rune_pip_${cTag}`, pipGeo, matRune, false);
            pip.position.set(cx, 0.090, cz);
            const ring = makeMesh(`corner_tie_ring_${cTag}`, ringGeo, matBrass);
            ring.position.set(cx * 0.88, 0.036, cz * 0.88);
            ring.rotation.set(Math.PI * 0.35, Math.atan2(cx, cz), 0);
            animGroup.add(bollard, cap, pip, ring);
        }
        bollardGeo.dispose();
        capGeo.dispose();
        ringGeo.dispose();
        pipGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, -L.pitDepth + 0.02, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, 0.018, 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({ name: 'col_rim_l', type: 'box', parentNode: animGroup, center: [0.78, -L.deckH * 0.5, 0], halfExtents: [L.rimW * 0.5, L.deckH * 0.5, L.tileD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_rim_r', type: 'box', parentNode: animGroup, center: [-0.78, -L.deckH * 0.5, 0], halfExtents: [L.rimW * 0.5, L.deckH * 0.5, L.tileD * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_rim_f', type: 'box', parentNode: animGroup, center: [0, -L.deckH * 0.5, 0.78], halfExtents: [L.pitW * 0.5, L.deckH * 0.5, L.rimW * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_rim_b', type: 'box', parentNode: animGroup, center: [0, -L.deckH * 0.5, -0.78], halfExtents: [L.pitW * 0.5, L.deckH * 0.5, L.rimW * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pit_floor', type: 'box', parentNode: animGroup, center: [0, -L.pitDepth - L.pitFloorT * 0.5, 0], halfExtents: [L.pitW * 0.5 + L.pitWallT, L.pitFloorT * 0.5, L.pitD * 0.5 + L.pitWallT], layer: 'architecture' });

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