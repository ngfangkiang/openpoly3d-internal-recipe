// Asset: throwable_red_clay_brick | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// 4-Stage Throwable Masonry Projectile: Chipped Striking Header -> Frogged/Cored Clay Body & Spiral Grip Wrap -> Rebar Clamp & Beacon -> Canted Cloth Tail
// Archetype: #7 projectile_ammo | Rig: projectile_flight | Pivot: center (locked, +Z flight)

export const meta = {
    id: 'throwable_red_clay_brick',
    name: 'Throwable Red Clay Brick',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'throwable_blunt', 'impact_stun', 'spin_stabilized'],
    sceneTags: ['projectile', 'throwable', 'brick', 'clay', 'masonry', 'urban', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        clayTone: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'kiln_charred', 'ochre_aged'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        brickLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.56, step: 0.04 },
        coreHoleCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 3, step: 1 },
        hasRebarClamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Core Brick',
            values: { clayTone: 'terracotta', accentColor: '', brickLength: 0.46, coreHoleCount: 3, hasRebarClamp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frogged Brick',
            values: { clayTone: 'terracotta', accentColor: '', brickLength: 0.40, coreHoleCount: 0, hasRebarClamp: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Masonry Block',
            values: { clayTone: 'kiln_charred', accentColor: '', brickLength: 0.56, coreHoleCount: 3, hasRebarClamp: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Beacon Brick',
            values: { clayTone: 'kiln_charred', accentColor: '#FF9E2C', brickLength: 0.48, coreHoleCount: 2, hasRebarClamp: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ochre Clamped Frog',
            values: { clayTone: 'ochre_aged', accentColor: '#00E5FF', brickLength: 0.44, coreHoleCount: 0, hasRebarClamp: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['throwable_molotov_bottle', 'throwable_pipe_bomb', 'construction_rebar_javelin', 'demolition_rubble_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const clayTone = pick(options.clayTone, ['terracotta', 'kiln_charred', 'ochre_aged'], 'terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const brickLength = clamp(options.brickLength, 0.40, 0.56, 0.46);
    const coreHoleCount = clampInt(options.coreHoleCount, 0, 3, 3);
    const hasRebarClamp = options.hasRebarClamp !== undefined ? Boolean(options.hasRebarClamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ clayTone, accentColor, brickLength, coreHoleCount, hasRebarClamp, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'uncommon'
    });

    const PALETTES = {
        terracotta: { clay: '#B84A32', clayDark: '#8F3522', mortar: '#CFC8BC', wrap: '#4A4E57', metal: '#5C6470', glow: '#FF9E2C' },
        kiln_charred: { clay: '#8C3829', clayDark: '#5E241B', mortar: '#BEB8AE', wrap: '#3B3532', metal: '#6E7782', glow: '#FF6B2C' },
        ochre_aged: { clay: '#C8723E', clayDark: '#964E27', mortar: '#D8D1C2', wrap: '#49584C', metal: '#786B59', glow: '#00E5FF' }
    };
    const pal = PALETTES[clayTone] || PALETTES.terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: brickLength * S,
        halfL: brickLength * 0.5 * S,
        bodyLen: brickLength * 0.72 * S,
        headerLen: brickLength * 0.17 * S,
        w: 0.215 * S,
        h: 0.132 * S,
        rHole: 0.024 * S,
        rWrap: 0.011 * S,
        rRebar: 0.009 * S,
        rBolt: 0.008 * S,
        coreHoleCount,
        hasRebarClamp
    });

    const matClay = makeMat('mat_brick_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoAxis: 'uniform'
    });
    const matClayDark = makeMat('mat_brick_clay_core', 'stone_mineral', {
        color: pal.clayDark, roughness: 0.90, metalness: 0.01,
        microKind: 'stone', aoAxis: 'uniform'
    });
    const matMortar = makeMat('mat_brick_mortar', 'secondary_trim', {
        color: pal.mortar, roughness: 0.92, metalness: 0.0,
        microKind: 'stone', aoAxis: 'uniform'
    });
    const matWrap = makeMat('mat_brick_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.74, metalness: 0.03,
        microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_brick_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56,
        hdrMetalness: 0.88, microKind: 'metal', aoAxis: 'uniform'
    });
    const matBeacon = makeMat('mat_brick_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true, aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.clayTone] || PALETTES.terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_clay) matByName.mat_brick_clay.color.set(p.clay);
        if (matByName.mat_brick_clay_core) matByName.mat_brick_clay_core.color.set(p.clayDark);
        if (matByName.mat_brick_mortar) matByName.mat_brick_mortar.color.set(p.mortar);
        if (matByName.mat_brick_wrap) matByName.mat_brick_wrap.color.set(p.wrap);
        if (matByName.mat_brick_metal) matByName.mat_brick_metal.color.set(p.metal);
        if (matByName.mat_brick_beacon) {
            matByName.mat_brick_beacon.color.set(g);
            setDayEmissive(matByName.mat_brick_beacon, g, 0.32);
            setNightEmissive(matByName.mat_brick_beacon, g, 1.50);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Primary Clay Massing (Main Stretcher + Stepped Front/Rear Headers + Chipped Impact Wedges)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w, L.h, L.bodyLen, 0.015 * S, 2, 2.35), 0.10);
    const bodyMesh = markNamedPart(makeMesh('brick_core_body', bodyGeo, matClay));
    spinPivot.add(bodyMesh);
    bodyGeo.dispose();

    const frontHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.84, L.h * 0.85, L.headerLen, 0.013 * S, 2, 2.25), 0.14);
    const frontHeader = markNamedPart(makeMesh('brick_front_header', frontHeaderGeo, matClay));
    frontHeader.position.set(0, 0, L.bodyLen * 0.5 + L.headerLen * 0.30);
    spinPivot.add(frontHeader);
    frontHeaderGeo.dispose();

    const rearHeaderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.88, L.h * 0.88, L.headerLen * 0.92, 0.013 * S, 2, 2.25), 0.12);
    const rearHeader = markNamedPart(makeMesh('brick_rear_header', rearHeaderGeo, matClay));
    rearHeader.position.set(0, 0, -(L.bodyLen * 0.5 + L.headerLen * 0.26));
    spinPivot.add(rearHeader);
    rearHeaderGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude([
        [-0.032 * S, -0.022 * S], [0.036 * S, -0.018 * S], [0.024 * S, 0.028 * S], [-0.022 * S, 0.020 * S]
    ], 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.003 * S })), 0.16);
    const chipSpecs = [
        { name: 'brick_chip_wedge_1', pos: [L.w * 0.30, L.h * 0.24, L.halfL - 0.018 * S], rot: [0.18, 0.28, -0.22], sc: [1.0, 0.95, 1.05] },
        { name: 'brick_chip_wedge_2', pos: [-L.w * 0.28, -L.h * 0.24, L.halfL - 0.022 * S], rot: [-0.22, -0.25, 0.30], sc: [0.92, 0.88, 0.96] },
        { name: 'brick_chip_wedge_3', pos: [-L.w * 0.34, L.h * 0.22, -L.halfL + 0.036 * S], rot: [0.14, -0.32, 0.18], sc: [0.85, 0.85, 0.90] }
    ];
    for (const cs of chipSpecs) {
        const chip = makeMesh(cs.name, chipGeo, matClayDark);
        chip.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        chip.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        chip.scale.set(cs.sc[0], cs.sc[1], cs.sc[2]);
        spinPivot.add(chip);
    }
    chipGeo.dispose();

    // Recessed Side Stretcher Grooves (+X / -X) with strictly proud recess floor (zero Z-fighting)
    const flankD = 0.020 * S;
    const flankRecess = 0.007 * S;
    const flankGeoL = makeRecessedPanel(flankD, L.h * 0.56, L.bodyLen * 0.72, 0.014 * S, flankRecess, 0.003 * S, { face: '+x' });
    const flankL = markNamedPart(makeMesh('brick_flank_groove_l', flankGeoL, matClayDark));
    flankL.position.set(L.w * 0.5 + 0.003 * S, 0, 0);
    spinPivot.add(flankL);
    flankGeoL.dispose();

    const flankGeoR = makeRecessedPanel(flankD, L.h * 0.56, L.bodyLen * 0.72, 0.014 * S, flankRecess, 0.003 * S, { face: '-x' });
    const flankR = markNamedPart(makeMesh('brick_flank_groove_r', flankGeoR, matClayDark));
    flankR.position.set(-(L.w * 0.5 + 0.003 * S), 0, 0);
    spinPivot.add(flankR);
    flankGeoR.dispose();

    // Stage 2: Authentic Masonry Top/Bottom Core Perforations OR Recessed Mortar Frogs
    if (L.coreHoleCount === 0) {
        const frogH = 0.020 * S;
        const frogRecess = 0.007 * S;
        const topFrogGeo = makeRecessedPanel(L.w * 0.62, frogH, L.bodyLen * 0.68, 0.016 * S, frogRecess, 0.003 * S, { face: '+y' });
        const topFrog = markNamedPart(makeMesh('brick_top_frog', topFrogGeo, matClayDark));
        topFrog.position.set(0, L.h * 0.5 + 0.003 * S, 0);
        spinPivot.add(topFrog);
        topFrogGeo.dispose();

        const botFrogGeo = makeRecessedPanel(L.w * 0.62, frogH, L.bodyLen * 0.68, 0.016 * S, frogRecess, 0.003 * S, { face: '-y' });
        const botFrog = markNamedPart(makeMesh('brick_bot_frog', botFrogGeo, matClayDark));
        botFrog.position.set(0, -(L.h * 0.5 + 0.003 * S), 0);
        spinPivot.add(botFrog);
        botFrogGeo.dispose();
    } else {
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHole * 0.62, -0.012 * S], [L.rHole * 1.34, -0.012 * S], [L.rHole * 1.38, 0.008 * S],
            [L.rHole * 1.12, 0.013 * S], [L.rHole * 0.72, 0.011 * S], [L.rHole * 0.62, -0.004 * S]
        ], 14), 0.12);
        const boreGeo = makeLatheProfile([
            [0, -0.002 * S], [L.rHole * 0.68, -0.002 * S], [L.rHole * 0.68, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const zSpan = L.bodyLen * 0.54;
        for (let i = 0; i < L.coreHoleCount; i++) {
            const hz = L.coreHoleCount === 1 ? 0 : -zSpan * 0.5 + (i / (L.coreHoleCount - 1)) * zSpan;
            for (const sgn of [1, -1]) {
                const tag = sgn > 0 ? 'top' : 'bot';
                const rim = markNamedPart(makeMesh(`brick_core_rim_${tag}_${i + 1}`, rimGeo, matClay));
                rim.position.set(0, sgn * (L.h * 0.5 + 0.002 * S), hz);
                if (sgn < 0) rim.rotation.x = Math.PI;
                spinPivot.add(rim);

                const bore = makeMesh(`brick_core_bore_${tag}_${i + 1}`, boreGeo, matClayDark);
                bore.position.set(0, sgn * (L.h * 0.5 + 0.004 * S), hz);
                if (sgn < 0) bore.rotation.x = Math.PI;
                spinPivot.add(bore);
            }
        }
        rimGeo.dispose();
        boreGeo.dispose();
    }

    // Dried Asymmetric Mortar Clumps clinging to edges & faces
    const mortarSpecs = [
        { pos: [L.w * 0.44, L.h * 0.36, 0.08 * S], r: 0.026 * S, sc: [1.1, 0.65, 1.45] },
        { pos: [-L.w * 0.43, -L.h * 0.34, -0.09 * S], r: 0.028 * S, sc: [1.05, 0.70, 1.35] },
        { pos: [L.w * 0.32, -L.h * 0.46, 0.12 * S], r: 0.022 * S, sc: [1.30, 0.55, 1.10] },
        { pos: [-L.w * 0.28, L.h * 0.45, -0.11 * S], r: 0.024 * S, sc: [1.25, 0.58, 1.20] },
        { pos: [L.w * 0.16, L.h * 0.34, -L.halfL + 0.048 * S], r: 0.020 * S, sc: [1.15, 0.72, 0.90] }
    ];
    for (let i = 0; i < mortarSpecs.length; i++) {
        const ms = mortarSpecs[i];
        const mGeo = makeFaceted(makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.6, seed: 31 + i * 17 }));
        const mMesh = makeMesh(`brick_mortar_chunk_${i + 1}`, mGeo, matMortar);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mMesh.scale.set(ms.sc[0], ms.sc[1], ms.sc[2]);
        mMesh.rotation.set((rand() - 0.5) * 0.2, (rand() - 0.5) * 0.2, (rand() - 0.5) * 0.2);
        spinPivot.add(mMesh);
        mGeo.dispose();
    }

    // Stage 3: Tactical Spiral Cloth Grip Wrap, Binding Collars & Optional Forged Rebar Clamp
    const wrapPts = [];
    const wrapSteps = 32;
    const rxWrap = L.w * 0.5 + 0.015 * S;
    const ryWrap = L.h * 0.5 + 0.015 * S;
    for (let k = 0; k <= wrapSteps; k++) {
        const t = k / wrapSteps;
        const ang = t * Math.PI * 6;
        const c = Math.cos(ang);
        const sn = Math.sin(ang);
        const sq = 0.78;
        const x = Math.sign(c) * Math.pow(Math.abs(c), sq) * rxWrap;
        const y = Math.sign(sn) * Math.pow(Math.abs(sn), sq) * ryWrap;
        const z = -0.075 * S + t * 0.150 * S;
        wrapPts.push([x, y, z]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, L.rWrap, 36, 6, { profile: 'strap', aspect: 1.45 });
    spinPivot.add(markNamedPart(makeMesh('brick_grip_wrap_spiral', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.036 * S, L.h + 0.034 * S, 0.024 * S, 0.012 * S, 2, 2.3), 0.08);
    for (const [ci, cz] of [['f', 0.078 * S], ['r', -0.078 * S]]) {
        const cb = markNamedPart(makeMesh(`brick_grip_collar_${ci}`, collarBandGeo, matWrap));
        cb.position.set(0, 0, cz);
        spinPivot.add(cb);
    }
    collarBandGeo.dispose();

    const knotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.3, scaleY: 0.78, scaleZ: 1.15, seed: 88 });
    const knotMesh = markNamedPart(makeMesh('brick_tape_knot', knotGeo, matWrap));
    knotMesh.position.set(-L.w * 0.18, L.h * 0.5 + 0.014 * S, -0.078 * S);
    spinPivot.add(knotMesh);
    knotGeo.dispose();

    if (L.hasRebarClamp) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.044 * S, L.h + 0.042 * S, 0.018 * S, 0.007 * S, 2, 2.4), 0.14);
        for (const [si, sz] of [[1, 0.042 * S], [2, -0.042 * S]]) {
            const st = markNamedPart(makeMesh(`brick_rebar_strap_${si}`, strapGeo, matMetal));
            st.position.set(0, 0, sz);
            spinPivot.add(st);
        }
        strapGeo.dispose();

        const barGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rRebar, -0.095 * S], [L.rRebar * 1.15, -0.05 * S],
            [L.rRebar * 0.95, 0], [L.rRebar * 1.15, 0.05 * S], [L.rRebar, 0.095 * S], [0, 0.095 * S]
        ], 10);
        barGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const bar = markNamedPart(makeMesh(`brick_rebar_rail_${sgn > 0 ? 'l' : 'r'}`, barGeo, matMetal));
            bar.position.set(sgn * (L.w * 0.5 + 0.020 * S), 0, 0);
            spinPivot.add(bar);
        }
        barGeo.dispose();

        const boltGeo = makeFaceted(makeLatheProfile([
            [0, -0.010 * S], [L.rBolt, -0.010 * S], [L.rBolt, 0.012 * S], [0, 0.012 * S]
        ], 6));
        for (const [bi, bx, bz] of [
            [1, L.w * 0.5 + 0.022 * S, 0.042 * S],
            [2, L.w * 0.5 + 0.022 * S, -0.042 * S],
            [3, -(L.w * 0.5 + 0.022 * S), 0.042 * S],
            [4, -(L.w * 0.5 + 0.022 * S), -0.042 * S]
        ]) {
            const bolt = makeMesh(`brick_clamp_bolt_${bi}`, boltGeo, matMetal);
            bolt.rotation.z = bx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(bx, 0, bz);
            spinPivot.add(bolt);
        }
        boltGeo.dispose();
    }

    // Stage 4: Trailing Canted Cloth Tape Tails (-Z) & Clip-On Luminous Marker Tag (core_pivot)
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.092 * S, 0.008 * S], [0.112 * S, 0.036 * S],
        [0.068 * S, 0.044 * S], [0.042 * S, 0.028 * S], [0.008 * S, 0.024 * S]
    ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S }), 0.08);
    const tailConfigs = [
        { name: 'brick_tail_ribbon_1', pos: [-0.024 * S, 0.014 * S, -L.halfL + 0.022 * S], rot: [0.08, Math.PI, 0.14] },
        { name: 'brick_tail_ribbon_2', pos: [0.022 * S, -0.018 * S, -L.halfL + 0.022 * S], rot: [-0.09, Math.PI, -0.18] }
    ];
    for (const tc of tailConfigs) {
        const tail = markNamedPart(makeMesh(tc.name, tailGeo, matWrap));
        tail.rotation.order = 'ZYX';
        tail.rotation.set(tc.rot[0], tc.rot[1], tc.rot[2]);
        tail.position.set(tc.pos[0], tc.pos[1], tc.pos[2]);
        spinPivot.add(tail);
    }
    tailGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', spinPivot, [L.w * 0.22, L.h * 0.5 + 0.018 * S, 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-25, 25] }
    }));
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.064 * S, 0.006 * S, 2, 2.3), 0.12);
    corePivot.add(markNamedPart(makeMesh('brick_beacon_housing', housingGeo, matMetal)));
    housingGeo.dispose();

    const lensGeo = makeRoundedBox(0.038 * S, 0.012 * S, 0.042 * S, 0.004 * S, 2, 2.2);
    const lensMesh = markNamedPart(makeMesh('brick_beacon_lens', lensGeo, matBeacon, false));
    lensMesh.position.set(0, 0.010 * S, 0);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8);
    for (const [ri, rz] of [['f', 0.022 * S], ['r', -0.022 * S]]) {
        const rv = makeMesh(`brick_beacon_rivet_${ri}`, rivetGeo, matMetal);
        rv.position.set(0, 0.008 * S, rz);
        corePivot.add(rv);
    }
    rivetGeo.dispose();

    // High-Resolution Surface Decals: Front Impact Chalk Chevron & Rear Kiln Maker's Stamp
    const matChalkDecal = makeCanvasDecal('mat_brick_chalk_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 22;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.84, h * 0.68);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.22, h * 0.78, w * 0.56, h * 0.12);
    }, { width: 256, height: 128, roughness: 0.84, metalness: 0.0 });
    mountSurfaceDecal('brick_hazard_stripe', frontHeader, matChalkDecal, [L.w * 0.56, L.headerLen * 0.58], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    const matStampDecal = makeCanvasDecal('mat_brick_kiln_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#5E241B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#5E241B';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KILN #7', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('brick_maker_stamp', rearHeader, matStampDecal, [L.w * 0.58, L.headerLen * 0.54], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Mandatory Hardware Interface Sockets & Capsule Collider
    addSocket('nose_hit', animGroup, [0, 0, L.bodyLen * 0.5 + L.headerLen * 0.80], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, -(L.bodyLen * 0.5 + L.headerLen * 0.76)], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_projectile_brick', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}