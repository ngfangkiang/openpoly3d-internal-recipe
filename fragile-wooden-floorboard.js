// Asset: fragile_wooden_floorboard | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, top-center y=0) | Rig: hinge_mechanism
// Features: recessed pit curb, split jagged floorboards on dual drop hinges, iron bracing & night runes
export const meta = {
    id: 'fragile_wooden_floorboard',
    name: 'Fragile Wooden Floorboard',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'breakable_floor_trap', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'wood', 'fragile', 'trap', 'modular', 'breakable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rotted_oak', options: ['rotted_oak', 'crypt_ash', 'swamp_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        plankCount: { type: 'integer', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasIronBracing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Rotted Oak Trap Floor', values: { colorway: 'rotted_oak', accentColor: '', frameDepth: 0.28, plankCount: 5, hasIronBracing: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Shallow Bare Planks', values: { colorway: 'rotted_oak', accentColor: '', frameDepth: 0.22, plankCount: 4, hasIronBracing: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Deep Collapsed Crypt', values: { colorway: 'crypt_ash', accentColor: '', frameDepth: 0.36, plankCount: 6, hasIronBracing: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Glowing Pit Crack Night', values: { colorway: 'crypt_ash', accentColor: '#FF9E2C', frameDepth: 0.30, plankCount: 5, hasIronBracing: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Swamp Cedar Snapped', values: { colorway: 'swamp_cedar', accentColor: '#3FB950', frameDepth: 0.32, plankCount: 6, hasIronBracing: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'spiked_pit_trap', 'iron_bound_trapdoor', 'cracked_stone_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rotted_oak', 'crypt_ash', 'swamp_cedar'], 'rotted_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameDepth = clamp(options.frameDepth, 0.22, 0.36, 0.28);
    const plankCount = clampInt(options.plankCount, 4, 6, 5);
    const hasIronBracing = options.hasIronBracing !== undefined ? Boolean(options.hasIronBracing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameDepth, plankCount, hasIronBracing, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rotted_oak: { stone: '#6D7480', pit: '#353A44', wood: '#96653A', split: '#C29463', darkWood: '#5D3C21', iron: '#3A414A', rune: '#FF9E2C', chalk: '#E8DEC8' },
        crypt_ash: { stone: '#5E6674', pit: '#2A2F38', wood: '#72655A', split: '#A09386', darkWood: '#463E38', iron: '#323842', rune: '#00E5FF', chalk: '#D6DEE8' },
        swamp_cedar: { stone: '#5C6B61', pit: '#2A332E', wood: '#7D5E3C', split: '#AD8D62', darkWood: '#483924', iron: '#353E3B', rune: '#3FB950', chalk: '#DCE8D2' }
    };
    const pal = PALETTES[colorway] || PALETTES.rotted_oak;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileSpan: 2.0,
        halfSpan: 1.0,
        borderW: 0.22,
        frameD: frameDepth,
        innerSpan: 2.0 - 0.44,
        innerHalf: 1.0 - 0.22,
        plankH: 0.048,
        plankGap: 0.016,
        plankCount,
        ledgeH: 0.042,
        ledgeW: 0.055,
        pitFloorH: 0.036,
        maxDropRad: 1.02,
        rNail: 0.013,
        rRivet: 0.015,
        rEmber: 0.042
    });

    const matStone = makeMat('mat_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [-L.frameD, 0], weathering: roleProfile.weatheringPreset
    });
    const matPit = makeMat('mat_floor_pit', 'stone_mineral', {
        color: pal.pit, roughness: 0.92, metalness: 0.0,
        aoYRange: [-L.frameD, 0]
    });
    const matWood = makeMat('mat_floor_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matSplit = makeMat('mat_floor_split', 'wood_natural', {
        color: pal.split, roughness: 0.78, metalness: 0.02
    });
    const matDarkWood = makeMat('mat_floor_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.80, metalness: 0.02
    });
    const matIron = makeMat('mat_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRune = makeMat('mat_floor_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matChalkDecal = makeCanvasDecal('mat_floor_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.chalk;
        ctx.fillStyle = pal.chalk;
        ctx.globalAlpha = 0.78;
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 3; i++) {
            const cx = w * (0.24 + i * 0.26);
            ctx.beginPath();
            ctx.moveTo(cx - 26, h * 0.68);
            ctx.lineTo(cx, h * 0.30);
            ctx.lineTo(cx + 26, h * 0.68);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(w * 0.12, h * 0.84);
        ctx.lineTo(w * 0.88, h * 0.84);
        ctx.stroke();
    }, { width: 256, height: 128, transparent: true, alphaTest: 0.15, roughness: 0.90, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rotted_oak;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_floor_stone) matByName.mat_floor_stone.color.set(p.stone);
        if (matByName.mat_floor_pit) matByName.mat_floor_pit.color.set(p.pit);
        if (matByName.mat_floor_wood) matByName.mat_floor_wood.color.set(p.wood);
        if (matByName.mat_floor_split) matByName.mat_floor_split.color.set(p.split);
        if (matByName.mat_floor_dark_wood) matByName.mat_floor_dark_wood.color.set(p.darkWood);
        if (matByName.mat_floor_iron) matByName.mat_floor_iron.color.set(p.iron);
        if (matByName.mat_floor_rune) {
            matByName.mat_floor_rune.color.set(r);
            setDayEmissive(matByName.mat_floor_rune, r, 0.25);
            setNightEmissive(matByName.mat_floor_rune, r, 1.50);
        }
    });

    const curbFBGeo = makeRoundedBox(L.tileSpan, L.frameD, L.borderW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const curbFront = markNamedPart(makeMesh('floor_curb_front', curbFBGeo, matStone));
    curbFront.position.set(0, -L.frameD * 0.5, L.halfSpan - L.borderW * 0.5);
    const curbBack = markNamedPart(makeMesh('floor_curb_back', curbFBGeo, matStone));
    curbBack.position.set(0, -L.frameD * 0.5, -(L.halfSpan - L.borderW * 0.5));
    animGroup.add(curbFront, curbBack);
    curbFBGeo.dispose();

    const curbLRGeo = makeRoundedBox(L.borderW, L.frameD, L.innerSpan, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const curbLeft = markNamedPart(makeMesh('floor_curb_left', curbLRGeo, matStone));
    curbLeft.position.set(-(L.halfSpan - L.borderW * 0.5), -L.frameD * 0.5, 0);
    const curbRight = markNamedPart(makeMesh('floor_curb_right', curbLRGeo, matStone));
    curbRight.position.set(L.halfSpan - L.borderW * 0.5, -L.frameD * 0.5, 0);
    animGroup.add(curbLeft, curbRight);
    curbLRGeo.dispose();

    mountSurfaceDecal('floor_warning_chalk', curbFront, matChalkDecal, [0.64, 0.14], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const pitFloor = markNamedPart(makeMesh('pit_cavity_floor', makeRoundedBox(L.innerSpan + 0.02, L.pitFloorH, L.innerSpan + 0.02, 0.006, 1, 2.4), matPit));
    pitFloor.position.set(0, -L.frameD + L.pitFloorH * 0.5, 0);
    pitFloor.userData.aoOccluder = false;
    animGroup.add(pitFloor);

    const ledgeLRGeo = makeRoundedBox(L.ledgeW, L.ledgeH, L.innerSpan - 0.016, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const ledge = makeMesh(`pit_support_ledge_${tag}`, ledgeLRGeo, matPit);
        ledge.position.set(sgn * (L.innerHalf - L.ledgeW * 0.5 + 0.008), -(L.plankH + L.ledgeH * 0.5 + 0.010), 0);
        animGroup.add(ledge);
    }
    ledgeLRGeo.dispose();

    const joistStubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048, -0.055], [0.048, -0.055], [0.048, 0.032], [0.012, 0.052], [-0.022, 0.024], [-0.048, 0.044]
    ], 0.34, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const stub = markNamedPart(makeMesh(`broken_joist_stub_${tag}`, joistStubGeo, matDarkWood));
        stub.position.set(0, -(L.plankH + 0.072), sgn * (L.innerHalf - 0.14));
        animGroup.add(stub);
    }
    joistStubGeo.dispose();

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEmber, 0));
    const emberCoords = [[-0.14, -0.34], [0.16, 0.32]];
    for (let i = 0; i < emberCoords.length; i++) {
        const ember = makeMesh(`pit_crack_rune_${i + 1}`, emberGeo, matRune, false);
        ember.position.set(emberCoords[i][0], -L.frameD + L.pitFloorH + L.rEmber * 0.55, emberCoords[i][1]);
        ember.rotation.set(0.25 * (i + 1), 0.7 * i, 0.18);
        animGroup.add(ember);
    }
    emberGeo.dispose();

    const leftPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.innerHalf, -L.plankH * 0.5, 0], {
        role: 'trap_plank_left', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-60, 0] }, defaultOpenRatio: openAmount
    }));
    const rightPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.innerHalf, -L.plankH * 0.5, 0], {
        role: 'trap_plank_right', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [0, 60] }, defaultOpenRatio: openAmount
    }));

    const leftOff = makeOffsetGroup(leftPivot, 'plank_l_drop_offset', { rot: [0, 0, -openAmount * L.maxDropRad] });
    const rightOff = makeOffsetGroup(rightPivot, 'plank_r_drop_offset', { rot: [0, 0, openAmount * L.maxDropRad] });

    const usableZ = L.innerSpan - 0.028;
    const stepZ = usableZ / L.plankCount;
    const plankW = stepZ - L.plankGap;
    const halfPlankW = plankW * 0.5;
    const nailGeo = new THREE.CylinderGeometry(L.rNail, L.rNail * 0.85, 0.016, 6);
    const shardGeo = makeFaceted(makeBeveledExtrude([[-0.012, -0.055], [0.014, -0.048], [0.008, 0.062], [-0.010, 0.038]], 0.018, 0.003, { axis: 'z', cornerRadius: 0.003 }));

    for (let i = 0; i < L.plankCount; i++) {
        const zCenter = -usableZ * 0.5 + stepZ * (i + 0.5);
        const crackBias = (rand() - 0.5) * 0.11;
        const crackGap = 0.028 + rand() * 0.018;
        const leftLen = clamp(L.innerHalf + crackBias - crackGap * 0.5, 0.54, 0.88, L.innerHalf - 0.02);
        const rightLen = clamp(L.innerHalf - crackBias - crackGap * 0.5, 0.54, 0.88, L.innerHalf - 0.02);
        const jagA = (rand() - 0.5) * 0.065;
        const jagB = (rand() - 0.5) * 0.065;
        const tiltL = (rand() - 0.5) * 0.045;
        const tiltR = (rand() - 0.5) * 0.045;
        const sagL = -0.012 - rand() * 0.018;
        const sagR = 0.012 + rand() * 0.018;

        const leftPts = [
            [0.006, -halfPlankW],
            [leftLen - 0.02 + jagA, -halfPlankW],
            [leftLen + 0.024, -halfPlankW * 0.28],
            [leftLen - 0.032, halfPlankW * 0.24],
            [leftLen - 0.01 + jagB, halfPlankW],
            [0.006, halfPlankW]
        ];
        const leftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leftPts, L.plankH, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
        const leftPlank = markNamedPart(makeMesh(`floor_plank_l_${i + 1}`, leftGeo, i % 2 === 0 ? matWood : matSplit));
        leftPlank.rotation.set(Math.PI * 0.5 + tiltL, 0, sagL);
        leftPlank.position.set(0, 0, zCenter);
        leftOff.add(leftPlank);
        leftGeo.dispose();

        const rightPts = [
            [-0.006, -halfPlankW],
            [-(rightLen - 0.01 - jagA), -halfPlankW],
            [-(rightLen - 0.028), -halfPlankW * 0.24],
            [-(rightLen + 0.022), halfPlankW * 0.28],
            [-(rightLen - 0.02 - jagB), halfPlankW],
            [-0.006, halfPlankW]
        ];
        const rightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rightPts, L.plankH, 0.006, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
        const rightPlank = markNamedPart(makeMesh(`floor_plank_r_${i + 1}`, rightGeo, i % 2 === 1 ? matWood : matSplit));
        rightPlank.rotation.set(Math.PI * 0.5 + tiltR, 0, sagR);
        rightPlank.position.set(0, 0, zCenter);
        rightOff.add(rightPlank);
        rightGeo.dispose();

        const nailL = makeMesh(`plank_nail_l_${i + 1}`, nailGeo, matIron);
        nailL.position.set(0.068, L.plankH * 0.5 + 0.003, zCenter);
        const nailR = makeMesh(`plank_nail_r_${i + 1}`, nailGeo, matIron);
        nailR.position.set(-0.068, L.plankH * 0.5 + 0.003, zCenter);
        leftOff.add(nailL);
        rightOff.add(nailR);

        if (i % 2 === 0 || i === L.plankCount - 1) {
            const shard = makeMesh(`crack_splinter_${i + 1}`, shardGeo, matSplit);
            const onLeft = i % 2 === 0;
            shard.position.set(onLeft ? leftLen - 0.035 : -(rightLen - 0.035), -0.008, zCenter + (onLeft ? 0.02 : -0.02));
            shard.rotation.set(0.25, onLeft ? 0.35 : -0.35, onLeft ? -0.42 : 0.42);
            (onLeft ? leftOff : rightOff).add(shard);
        }
    }
    nailGeo.dispose();
    shardGeo.dispose();

    const cleatGeo = makeRoundedBox(0.088, 0.034, usableZ - 0.08, 0.006, 1, 2.4);
    const cleatL = markNamedPart(makeMesh('plank_under_cleat_l', cleatGeo, matDarkWood));
    cleatL.position.set(0.28, -(L.plankH * 0.5 + 0.012), 0);
    const cleatR = markNamedPart(makeMesh('plank_under_cleat_r', cleatGeo, matDarkWood));
    cleatR.position.set(-0.28, -(L.plankH * 0.5 + 0.012), 0);
    leftOff.add(cleatL);
    rightOff.add(cleatR);
    cleatGeo.dispose();

    if (hasIronBracing) {
        const bracketBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.016, 0.062, 0.004, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014, 6);
        const corners = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
        for (let ci = 0; ci < corners.length; ci++) {
            const sx = corners[ci][0];
            const sz = corners[ci][1];
            const bx = sx * (L.halfSpan - 0.135);
            const bz = sz * (L.halfSpan - 0.085);
            const plate = makeMesh(`corner_iron_plate_${ci + 1}`, bracketBarGeo, matIron);
            plate.position.set(bx, 0.003, bz);
            animGroup.add(plate);

            const r1 = makeMesh(`corner_rivet_${ci + 1}_a`, rivetGeo, matIron);
            r1.position.set(bx - sx * 0.065, 0.011, bz);
            const r2 = makeMesh(`corner_rivet_${ci + 1}_b`, rivetGeo, matIron);
            r2.position.set(bx + sx * 0.055, 0.011, bz);
            animGroup.add(r1, r2);
        }
        bracketBarGeo.dispose();

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.014, 0.066, 0.004, 1, 2.6));
        for (const [si, sz] of [[1, -0.46], [2, 0.46]]) {
            const strapL = makeMesh(`hinge_strap_l_${si}`, strapGeo, matIron);
            strapL.position.set(0.115, L.plankH * 0.5 + 0.004, sz);
            leftOff.add(strapL);

            const strapR = makeMesh(`hinge_strap_r_${si}`, strapGeo, matIron);
            strapR.position.set(-0.115, L.plankH * 0.5 + 0.004, sz);
            rightOff.add(strapR);

            const knuckleL = makeMesh(`hinge_knuckle_l_${si}`, rivetGeo, matIron);
            knuckleL.rotation.x = Math.PI * 0.5;
            knuckleL.position.set(-L.innerHalf, -L.plankH * 0.5 + 0.018, sz);
            const knuckleR = makeMesh(`hinge_knuckle_r_${si}`, rivetGeo, matIron);
            knuckleR.rotation.x = Math.PI * 0.5;
            knuckleR.position.set(L.innerHalf, -L.plankH * 0.5 + 0.018, sz);
            animGroup.add(knuckleL, knuckleR);
        }
        strapGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, -L.frameD + L.pitFloorH, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_floor_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}