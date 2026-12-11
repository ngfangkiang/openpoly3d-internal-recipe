// Asset: odd_shaped_opal | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center
// Asymmetric boulder opal in matte ironstone matrix with iridescent fire veins & optional brass setting.

export const meta = {
    id: 'odd_shaped_opal',
    name: 'Odd Shaped Opal',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'precious_gemstone'],
    sceneTags: ['opal', 'gem', 'crystal', 'mineral', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'australian_milk', options: ['australian_milk', 'black_lightning', 'fire_mexican'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        opalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasBrassSetting: { type: 'boolean', group: 'structure', default: true },
        hasSatelliteShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Australian Milk Opal',
            values: { variety: 'australian_milk', accentColor: '', opalHeight: 1.0, hasBrassSetting: true, hasSatelliteShards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Pocket Opal',
            values: { variety: 'fire_mexican', accentColor: '', opalHeight: 0.80, hasBrassSetting: false, hasSatelliteShards: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Black Opal',
            values: { variety: 'black_lightning', accentColor: '', opalHeight: 1.25, hasBrassSetting: true, hasSatelliteShards: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminescent Abyssal Opal',
            values: { variety: 'black_lightning', accentColor: '#00E5FF', opalHeight: 1.05, hasBrassSetting: true, hasSatelliteShards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unset Fire Specimen',
            values: { variety: 'fire_mexican', accentColor: '#FF9E2C', opalHeight: 1.15, hasBrassSetting: false, hasSatelliteShards: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['raw_amethyst_cluster', 'antique_jeweler_loupe', 'gilded_relic_coffer', 'prismatic_crystal_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeFaceted,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['australian_milk', 'black_lightning', 'fire_mexican'], 'australian_milk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const opalHeight = clamp(options.opalHeight, 0.78, 1.28, 1.0);
    const hasBrassSetting = options.hasBrassSetting !== undefined ? Boolean(options.hasBrassSetting) : true;
    const hasSatelliteShards = options.hasSatelliteShards !== undefined ? Boolean(options.hasSatelliteShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, opalHeight, hasBrassSetting, hasSatelliteShards, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: variety === 'black_lightning' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        australian_milk: {
            body: '#DCEEF5', fireA: '#00E5FF', fireB: '#FF5CA8',
            matrix: '#4E4952', ochre: '#947456', brass: '#D4A24C'
        },
        black_lightning: {
            body: '#232B3A', fireA: '#00F0C8', fireB: '#9B5CFF',
            matrix: '#34363E', ochre: '#6A625B', brass: '#C7A96B'
        },
        fire_mexican: {
            body: '#E86A38', fireA: '#FFCC33', fireB: '#FF3B6B',
            matrix: '#5A443E', ochre: '#A67A53', brass: '#D99B43'
        }
    };
    const pal = PALETTES[variety] || PALETTES.australian_milk;
    const fireAHex = resolveHex(accentColor, pal.fireA);

    const L = strictLayout({
        S,
        opalHeight,
        rMatrix: 0.168 * S,
        matrixH: 0.118 * S,
        rOpal: 0.132 * S,
        opalH: 0.275 * S * opalHeight,
        corePivotY: 0.105 * S,
        rBezel: 0.148 * S,
        rSeal: 0.036 * S,
        totalH: (0.118 + 0.275 * opalHeight) * S
    });

    const matMatrix = makeMat('mat_opal_matrix', 'stone_mineral', {
        color: pal.matrix, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm'
    });
    const matOchre = makeMat('mat_opal_ochre_seam', 'secondary_trim', {
        color: pal.ochre, roughness: 0.78, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_opal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOpalBody = makeMat('mat_opal_body', 'primary_surface', {
        color: pal.body, roughness: 0.14, metalness: 0.12,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matFireA = makeMat('mat_opal_fire_a', 'emissive_core', {
        color: fireAHex, roughness: 0.10, metalness: 0.18,
        emissive: fireAHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: fireAHex, dayEmissiveIntensity: 0.42,
        nightEmissive: fireAHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matFireB = makeMat('mat_opal_fire_b', 'emissive_core', {
        color: pal.fireB, roughness: 0.12, metalness: 0.16,
        emissive: pal.fireB, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: pal.fireB, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.fireB, nightEmissiveIntensity: 1.25
    });

    const matSealDecal = makeCanvasDecal('mat_opal_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#382B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = fireAHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.06);
        ctx.lineTo(cx + rad * 0.14, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.32, cy + rad * 0.32);
        ctx.lineTo(cx - rad * 0.40, cy - rad * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        roughness: 0.32, metalness: 0.35,
        dayEmissive: fireAHex, dayEmissiveIntensity: 0.15,
        nightEmissive: fireAHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.australian_milk;
        const fA = rHex(applied.accentColor, p.fireA);
        if (matByName.mat_opal_matrix) matByName.mat_opal_matrix.color.set(p.matrix);
        if (matByName.mat_opal_ochre_seam) matByName.mat_opal_ochre_seam.color.set(p.ochre);
        if (matByName.mat_opal_brass) matByName.mat_opal_brass.color.set(p.brass);
        if (matByName.mat_opal_body) matByName.mat_opal_body.color.set(p.body);
        if (matByName.mat_opal_fire_a) {
            matByName.mat_opal_fire_a.color.set(fA);
            setDayEmissive(matByName.mat_opal_fire_a, fA, 0.42);
            setNightEmissive(matByName.mat_opal_fire_a, fA, 1.55);
        }
        if (matByName.mat_opal_fire_b) {
            matByName.mat_opal_fire_b.color.set(p.fireB);
            setDayEmissive(matByName.mat_opal_fire_b, p.fireB, 0.28);
            setNightEmissive(matByName.mat_opal_fire_b, p.fireB, 1.25);
        }
    });

    // 1. Ironstone Matrix Host Rock (Grounded at y = 0)
    const matrixGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rMatrix, {
        wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.8, scaleX: 1.14, scaleY: 0.56, scaleZ: 1.02, seed: 11
    })));
    const matrixMesh = markNamedPart(makeMesh('opal_matrix_base', matrixGeo, matMatrix));
    matrixMesh.position.set(0, L.matrixH * 0.44, 0);
    animGroup.add(matrixMesh);
    matrixGeo.dispose();

    const plinthLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMatrix * 0.94, 0], [L.rMatrix * 1.02, 0.024 * S],
        [L.rMatrix * 0.88, 0.044 * S], [0, 0.036 * S]
    ], 11));
    const plinthLip = makeMesh('opal_matrix_plinth_lip', plinthLipGeo, matMatrix);
    plinthLip.rotation.y = 0.22;
    animGroup.add(plinthLip);
    plinthLipGeo.dispose();

    const spurSpecs = [
        { pos: [-0.115, 0.088, -0.068], scl: [0.68, 1.24, 0.72], rot: [0.22, 0.45, 0.34], seed: 21 },
        { pos: [0.122, 0.078, -0.052], scl: [0.64, 1.05, 0.78], rot: [0.18, -0.35, -0.28], seed: 22 },
        { pos: [-0.018, 0.098, -0.118], scl: [0.82, 1.32, 0.58], rot: [0.32, 0.12, 0.08], seed: 23 },
        { pos: [0.098, 0.064, 0.082], scl: [0.56, 0.82, 0.62], rot: [-0.24, 0.62, -0.22], seed: 24 }
    ];
    spurSpecs.forEach((sp, idx) => {
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
            wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.1,
            scaleX: sp.scl[0], scaleY: sp.scl[1], scaleZ: sp.scl[2], seed: sp.seed
        })));
        const spur = makeMesh(`opal_matrix_spur_${idx + 1}`, spurGeo, matMatrix);
        spur.position.set(sp.pos[0] * S, sp.pos[1] * S, sp.pos[2] * S);
        spur.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(spur);
        spurGeo.dispose();
    });

    for (const [si, sx, sy, sz, rx, ry, rz] of [
        [1, -0.078, 0.064, 0.096, -0.22, 0.48, 0.18],
        [2, 0.062, 0.072, -0.105, 0.26, -0.52, -0.14]
    ]) {
        const seamGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
            wSeg: 9, hSeg: 7, amp: 0.18, freq: 3.4, scaleX: 1.45, scaleY: 0.48, scaleZ: 0.72, seed: 30 + si
        })));
        const seam = makeMesh(`opal_ochre_seam_${si}`, seamGeo, matOchre);
        seam.position.set(sx * S, sy * S, sz * S);
        seam.rotation.set(rx, ry, rz);
        animGroup.add(seam);
        seamGeo.dispose();
    }

    // 2. Core Pivot & Asymmetric Odd-Shaped Baroque Opal Body
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-15, 15] }
    });

    const hScale = opalHeight;
    const opalGeo = makeImplicitBlob([
        { op: 'add', pos: [0.004 * S, 0.072 * S * hScale, 0.008 * S], rx: 0.118 * S, ry: 0.096 * S * hScale, rz: 0.098 * S },
        { op: 'add', pos: [-0.044 * S, 0.158 * S * hScale, -0.012 * S], rx: 0.084 * S, ry: 0.104 * S * hScale, rz: 0.078 * S },
        { op: 'add', pos: [0.056 * S, 0.118 * S * hScale, 0.022 * S], rx: 0.076 * S, ry: 0.068 * S * hScale, rz: 0.066 * S },
        { op: 'add', pos: [-0.014 * S, 0.218 * S * hScale, 0.004 * S], rx: 0.052 * S, ry: 0.058 * S * hScale, rz: 0.050 * S }
    ], {
        resolution: 22, blend: 0.048 * S, noiseAmp: 0.010 * S, noiseFreq: 6.2, creaseAO: 0.14, seed: 42
    });
    const opalBody = markNamedPart(makeMesh('opal_core_body', opalGeo, matOpalBody));
    corePivot.add(opalBody);
    opalGeo.dispose();

    const crownLobeGeo = makeSmoothBlob(0.054 * S, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 0.92, scaleY: 1.22 * hScale, scaleZ: 0.86, seed: 55
    });
    const crownLobe = makeMesh('opal_lobe_crown', crownLobeGeo, matOpalBody);
    crownLobe.position.set(0.036 * S, 0.172 * S * hScale, -0.024 * S);
    crownLobe.rotation.set(-0.18, 0.35, -0.28);
    corePivot.add(crownLobe);
    crownLobeGeo.dispose();

    // 3. Play-of-Color Iridescent Fire Veins & Prisms (Localized <= 10% Emissive)
    const fireVeinSpecs = [
        { pos: [0.028, 0.092, 0.088], scl: [1.35, 0.72, 0.42], rot: [-0.14, 0.28, 0.42], mat: matFireA, r: 0.034 },
        { pos: [-0.052, 0.152, 0.056], scl: [1.18, 0.82, 0.40], rot: [-0.28, -0.44, -0.35], mat: matFireB, r: 0.030 },
        { pos: [0.082, 0.118, 0.042], scl: [0.68, 1.15, 0.48], rot: [0.10, 1.05, -0.22], mat: matFireA, r: 0.028 },
        { pos: [-0.078, 0.096, -0.048], scl: [0.76, 1.10, 0.44], rot: [0.22, -2.15, 0.32], mat: matFireB, r: 0.029 },
        { pos: [0.018, 0.168, -0.068], scl: [1.24, 0.76, 0.42], rot: [0.34, 2.95, -0.26], mat: matFireA, r: 0.031 },
        { pos: [-0.018, 0.236, 0.022], scl: [1.10, 0.62, 0.82], rot: [-0.42, 0.18, 0.24], mat: matFireB, r: 0.024 }
    ];
    fireVeinSpecs.forEach((fv, idx) => {
        const fvGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(fv.r * S, {
            wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.5,
            scaleX: fv.scl[0], scaleY: fv.scl[1], scaleZ: fv.scl[2], seed: 70 + idx
        })));
        const fvMesh = makeMesh(`opal_fire_vein_${idx + 1}`, fvGeo, fv.mat);
        fvMesh.position.set(fv.pos[0] * S, fv.pos[1] * S * hScale, fv.pos[2] * S);
        fvMesh.rotation.set(fv.rot[0], fv.rot[1], fv.rot[2]);
        corePivot.add(fvMesh);
        fvGeo.dispose();
    });

    for (const [pi, px, py, pz, rx, rz, matP] of [
        [1, -0.068, 0.184, 0.018, -0.15, 0.52, matFireA],
        [2, 0.062, 0.148, -0.046, 0.24, -0.48, matFireB]
    ]) {
        const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, 0.014 * S], [0.018 * S, 0.068 * S], [0, 0.092 * S]
        ], 5)));
        const prism = makeMesh(`opal_inner_prism_${pi}`, prismGeo, matP);
        prism.position.set(px * S, py * S * hScale, pz * S);
        prism.rotation.set(rx, pi * 0.9, rz);
        corePivot.add(prism);
        prismGeo.dispose();
    }

    // 4. Optional Satellite Crystal Shards & Matrix Pebbles (Structure Knob 1)
    if (hasSatelliteShards) {
        const shardSpecs = [
            { pos: [0.132, 0.072, 0.045], h: 0.095, r: 0.026, rot: [0.18, 0.4, -0.58], mat: matOpalBody },
            { pos: [-0.134, 0.076, 0.038], h: 0.088, r: 0.024, rot: [0.12, -0.5, 0.62], mat: matFireA },
            { pos: [0.052, 0.074, -0.122], h: 0.108, r: 0.028, rot: [-0.52, 0.25, -0.22], mat: matOpalBody },
            { pos: [-0.078, 0.068, -0.104], h: 0.082, r: 0.022, rot: [-0.46, -0.35, 0.36], mat: matFireB },
            { pos: [-0.092, 0.054, 0.114], h: 0.068, r: 0.020, rot: [0.48, 0.32, 0.42], mat: matOpalBody }
        ];
        shardSpecs.forEach((sh, idx) => {
            const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [sh.r * S, 0.012 * S], [sh.r * 0.82 * S, sh.h * 0.72 * S], [0, sh.h * S]
            ], 6)));
            const shMesh = makeMesh(`opal_satellite_shard_${idx + 1}`, shGeo, sh.mat);
            shMesh.position.set(sh.pos[0] * S, sh.pos[1] * S, sh.pos[2] * S);
            shMesh.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
            animGroup.add(shMesh);
            shGeo.dispose();
        });

        for (const [bi, bx, bz, br] of [
            [1, 0.148, -0.028, 0.028],
            [2, -0.142, 0.068, 0.024],
            [3, 0.022, 0.148, 0.026]
        ]) {
            const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br * S, {
                wSeg: 8, hSeg: 6, amp: 0.20, freq: 3.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 90 + bi
            })));
            const peb = makeMesh(`opal_matrix_pebble_${bi}`, pebGeo, matOchre);
            peb.position.set(bx * S, br * 0.48 * S, bz * S);
            peb.rotation.y = (rand() - 0.5) * 1.4;
            animGroup.add(peb);
            pebGeo.dispose();
        }
    }

    // 5. Optional Artisan Brass Claw Setting & Hallmarked Medallion (Structure Knob 2)
    if (hasBrassSetting) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBezel * 0.82, L.matrixH * 0.76], [L.rBezel * 1.04, L.matrixH * 0.78],
            [L.rBezel * 1.08, L.matrixH * 0.96], [L.rBezel * 0.96, L.matrixH * 1.08],
            [L.rBezel * 0.80, L.matrixH * 1.04]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('opal_brass_bezel', bezelGeo, matBrass)));
        bezelGeo.dispose();

        const prongAngles = [0.68, 2.38, 3.88, 5.52];
        const prongHeights = [0.225, 0.255, 0.245, 0.210];
        prongAngles.forEach((ang, idx) => {
            const c = Math.cos(ang), s = Math.sin(ang);
            const pH = prongHeights[idx] * S * hScale;
            const rStart = L.rBezel * 0.98;
            const rMid = L.rOpal * 1.04;
            const rTip = L.rOpal * 0.74;
            const pts = [
                [c * rStart, L.matrixH * 0.84, s * rStart],
                [c * (rMid + 0.010 * S), L.matrixH + pH * 0.42, s * (rMid + 0.010 * S)],
                [c * (rMid - 0.006 * S), L.matrixH + pH * 0.82, s * (rMid - 0.006 * S)],
                [c * rTip, L.matrixH + pH * 0.98, s * rTip]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                pts, [0.014 * S, 0.012 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'strap' }
            ));
            animGroup.add(makeMesh(`opal_brass_prong_${idx + 1}`, prongGeo, matBrass));
            prongGeo.dispose();
        });

        const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = prongAngles[i];
            const riv = makeMesh(`opal_brass_rivet_${i + 1}`, rivetGeo, matBrass);
            riv.position.set(Math.cos(a) * L.rBezel * 1.05, L.matrixH * 0.92, Math.sin(a) * L.rBezel * 1.05);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const octPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            octPts.push([Math.cos(a) * L.rSeal, Math.sin(a) * L.rSeal]);
        }
        const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        const sealPlate = markNamedPart(makeMesh('opal_seal_plate', sealGeo, matBrass));
        sealPlate.position.set(0, L.matrixH * 0.90, L.rBezel * 1.02);
        animGroup.add(sealPlate);
        sealGeo.dispose();

        mountSurfaceDecal('opal_seal_decal', sealPlate, matSealDecal, [L.rSeal * 1.62, L.rSeal * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_opal_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}