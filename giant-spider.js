// Asset: giant_spider | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Arachnid creature_mount with 8 articulated mechanical legs, bulbous abdomen, 8-eye cluster, and venom chelicerae.
export const meta = {
    id: 'giant_spider',
    name: 'Giant Spider',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['spider', 'arachnid', 'giant', 'monster', 'insect', 'creature', 'dungeon', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_widow', options: ['shadow_widow', 'venom_brood', 'frost_weaver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.28, step: 0.06 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Widow', values: { colorway: 'shadow_widow', accentColor: '', abdomenScale: 1.0, carapaceTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cave Hunter', values: { colorway: 'shadow_widow', accentColor: '', abdomenScale: 0.8, carapaceTier: 0, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Venom Broodmother', values: { colorway: 'venom_brood', accentColor: '', abdomenScale: 1.28, carapaceTier: 3, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Nocturnal Stalker', values: { colorway: 'shadow_widow', accentColor: '#FF3B4E', abdomenScale: 1.04, carapaceTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Weaver', values: { colorway: 'frost_weaver', accentColor: '#00E5FF', abdomenScale: 0.92, carapaceTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_scorpion', 'spider_egg_sac', 'cave_web_archway', 'venom_fang_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeConformedSaddlePad, makeCurvedPatch,
        makeTaperedTube, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_widow', 'venom_brood', 'frost_weaver'], 'shadow_widow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenScale = clamp(options.abdomenScale, 0.8, 1.28, 1.0);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenScale, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        shadow_widow: {
            chitin: '#2A2535', trim: '#463C56', ventral: '#6A5B74',
            fang: '#E4D8C0', eye: '#18131E', accent: '#E6324B', marking: '#D92B3A'
        },
        venom_brood: {
            chitin: '#25352C', trim: '#465B3F', ventral: '#788862',
            fang: '#DFD5B6', eye: '#141D17', accent: '#62F238', marking: '#7AE52E'
        },
        frost_weaver: {
            chitin: '#314A63', trim: '#6B94B8', ventral: '#B7CFE0',
            fang: '#E8F4FA', eye: '#12202E', accent: '#28D7FF', marking: '#5BE2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shadow_widow;
    const accentHex = resolveHex(accentColor, pal.accent);
    const markHex = resolveHex(accentColor, pal.marking);

    const L = strictLayout({
        S,
        hipY: 0.56 * S,
        cephLen: 0.74 * S,
        cephHalfL: 0.37 * S,
        cephRx: 0.34 * S,
        cephRy: 0.24 * S,
        abdLen: 0.96 * abdomenScale * S,
        abdHalfL: 0.48 * abdomenScale * S,
        abdRx: 0.44 * abdomenScale * S,
        abdRy: 0.40 * abdomenScale * S,
        abdAttachY: 0.03 * S,
        abdAttachZ: -0.34 * S,
        headAttachY: -0.01 * S,
        headAttachZ: 0.31 * S,
        footLocalY: -0.56 * S + 0.014 * S,
        riderSeatZ: -0.02 * S,
        rPedicel: 0.11 * S,
        rCoxa: 0.078 * S,
        rFemurBase: 0.066 * S,
        rFemurMid: 0.074 * S,
        rPatella: 0.062 * S,
        rTibiaBase: 0.052 * S,
        rTibiaMid: 0.036 * S,
        rTarsusTip: 0.014 * S
    });

    const matChitin = makeMat('mat_spider_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.42, metalness: 0.08,
        microKind: 'scales', hdrClearcoat: 0.36, hdrClearcoatRoughness: 0.28
    });
    const matTrim = makeMat('mat_spider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.06, microKind: 'hide_wrinkle'
    });
    const matVentral = makeMat('mat_spider_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFang = makeMat('mat_spider_fang', 'metal_hardware', {
        color: pal.fang, roughness: 0.28, metalness: 0.40, hdrMetalness: 0.65, microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_spider_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.14,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVenom = makeMat('mat_spider_venom', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMarking = makeCanvasDecal('mat_spider_marking', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        ctx.fillStyle = markHex;
        ctx.strokeStyle = '#120E18';
        ctx.lineWidth = w * 0.026;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.12);
        ctx.lineTo(cx + w * 0.24, h * 0.34);
        ctx.lineTo(cx + w * 0.09, h * 0.49);
        ctx.lineTo(cx + w * 0.28, h * 0.74);
        ctx.lineTo(cx, h * 0.88);
        ctx.lineTo(cx - w * 0.28, h * 0.74);
        ctx.lineTo(cx - w * 0.09, h * 0.49);
        ctx.lineTo(cx - w * 0.24, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFF2D6';
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.20);
        ctx.lineTo(cx + w * 0.11, h * 0.34);
        ctx.lineTo(cx, h * 0.44);
        ctx.lineTo(cx - w * 0.11, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1.0;

        for (const sgn of [-1, 1]) {
            ctx.fillStyle = markHex;
            ctx.beginPath();
            ctx.ellipse(cx + sgn * w * 0.33, h * 0.48, w * 0.06, h * 0.10, sgn * 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }
    }, {
        size: 512, roughness: 0.34, metalness: 0.04,
        emissive: markHex, emissiveIntensity: nightMode ? 1.1 : 0.08,
        dayEmissive: markHex, dayEmissiveIntensity: 0.08,
        nightEmissive: markHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_widow;
        const aHex = rHex(applied.accentColor, p.accent);
        const mHex = rHex(applied.accentColor, p.marking);
        if (matByName.mat_spider_chitin) matByName.mat_spider_chitin.color.set(p.chitin);
        if (matByName.mat_spider_trim) matByName.mat_spider_trim.color.set(p.trim);
        if (matByName.mat_spider_ventral) matByName.mat_spider_ventral.color.set(p.ventral);
        if (matByName.mat_spider_fang) matByName.mat_spider_fang.color.set(p.fang);
        if (matByName.mat_spider_eye) {
            matByName.mat_spider_eye.color.set(p.eye);
            setDayEmissive(matByName.mat_spider_eye, aHex, 0.18);
            setNightEmissive(matByName.mat_spider_eye, aHex, 1.45);
        }
        if (matByName.mat_spider_venom) {
            matByName.mat_spider_venom.color.set(aHex);
            setDayEmissive(matByName.mat_spider_venom, aHex, 0.24);
            setNightEmissive(matByName.mat_spider_venom, aHex, 1.35);
        }
        if (matByName.mat_spider_marking) {
            setDayEmissive(matByName.mat_spider_marking, mHex, 0.08);
            setNightEmissive(matByName.mat_spider_marking, mHex, 1.1);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const cephSpec = createCreatureTorsoSpec(L.cephLen, L.cephRx, L.cephRy, 0.94, 0.86, 0.025 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.06, bellyFlat: 0.18
    });
    const cephGeo = cephSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8) });
    const cephMesh = markNamedPart(makeMesh('spider_cephalothorax', cephGeo, matChitin));
    bodyPivot.add(cephMesh);

    const sternumGeo = makeCurvedPatch(L.cephRx * 1.18, L.cephLen * 0.68, 0.022 * S, 1.6, 0.8, { segX: 6, segY: 4, oval: 0.9 });
    const sternumMesh = makeMesh('spider_sternum', sternumGeo, matVentral);
    const sCephMid = cephSpec.evalAtZ(0);
    sternumMesh.position.set(0, sCephMid.botY + 0.006 * S, 0.01 * S);
    sternumMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(sternumMesh);

    const carapaceShieldGeo = makeConformedSaddlePad(cephSpec, -L.cephHalfL * 0.68, L.cephHalfL * 0.64, {
        segZ: 8, segA: 10, spanAngleDeg: 108, thickness: 0.020 * S, clearance: 0.008 * S
    });
    const carapaceShield = markNamedPart(makeMesh('spider_carapace_shield', carapaceShieldGeo, matTrim));
    bodyPivot.add(carapaceShield);

    if (carapaceTier >= 1) {
        for (const [idx, zFrac] of [-0.58, 0.42].entries()) {
            const zPos = L.cephHalfL * zFrac;
            const pt = cephSpec.evalSurfaceAt(zPos, 0, 0.024 * S);
            const ridgeGeo = makeRoundedBox(0.08 * S, 0.042 * S, 0.12 * S, 0.014 * S, 2, 2.3, 0.72);
            const ridge = makeMesh(`spider_ceph_ridge_${idx}`, ridgeGeo, matChitin);
            ridge.position.set(pt[0], pt[1], pt[2]);
            ridge.rotation.x = zFrac > 0 ? 0.18 : -0.22;
            bodyPivot.add(ridge);
        }
    }

    if (carapaceTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const anchor = cephSpec.evalSurfaceAt(-L.cephHalfL * 0.44, sgn * 0.62, 0.010 * S);
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.09 * S, 0.11 * S, -0.07 * S],
                [sgn * 0.16 * S, 0.18 * S, -0.17 * S]
            ], [0.034 * S, 0.022 * S, 0.006 * S], lodSeg(8, 6), lodSeg(7, 6));
            const horn = makeMesh(`spider_crown_horn_${side}`, hornGeo, matFang);
            horn.position.set(anchor[0], anchor[1], anchor[2]);
            bodyPivot.add(horn);
        }
    }

    const pedicelGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rPedicel * 0.92, -0.09 * S], [L.rPedicel * 0.72, 0],
        [L.rPedicel * 0.95, 0.09 * S], [0, 0.10 * S]
    ], lodSeg(10, 8));
    const pedicel = makeMesh('spider_pedicel', pedicelGeo, matTrim);
    pedicel.rotation.x = Math.PI * 0.5;
    pedicel.position.set(0, L.abdAttachY, L.abdAttachZ + 0.01 * S);
    bodyPivot.add(pedicel);

    const abdomenPivot = markNamedPart(mountPivotAtLocal('abdomen_pivot', bodyPivot, [0, L.abdAttachY, L.abdAttachZ], {
        role: 'tail_wag', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 22], y: [-22, 22], z: [-12, 12] }
    }));
    const abdOffset = makeOffsetGroup(abdomenPivot, 'abdomen_tilt_offset', { rot: [0.16, 0, 0], pos: [0, 0.06 * S, -L.abdHalfL * 0.92] });

    const abdSpec = createCreatureTorsoSpec(L.abdLen, L.abdRx, L.abdRy, 1.06, 0.74, 0.05 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.04, bellyFlat: 0.10
    });
    const abdGeo = abdSpec.makeTorsoGeo({ tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(14, 10) });
    const abdMesh = markNamedPart(makeMesh('spider_abdomen', abdGeo, matChitin));
    abdOffset.add(abdMesh);

    const abdBellyGeo = makeCurvedPatch(L.abdRx * 1.08, L.abdLen * 0.64, 0.022 * S, 1.4, 0.9, { segX: 6, segY: 4, oval: 0.92 });
    const abdBelly = makeMesh('spider_abdomen_ventral', abdBellyGeo, matVentral);
    const sAbdMid = abdSpec.evalAtZ(0);
    abdBelly.position.set(0, sAbdMid.botY + 0.010 * S, 0);
    abdBelly.rotation.x = Math.PI * 0.5;
    abdOffset.add(abdBelly);

    mountSurfaceDecal('spider_hourglass_decal', abdMesh, matMarking, [L.abdRx * 0.92, L.abdLen * 0.44], {
        face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: abdOffset
    });

    if (carapaceTier >= 2) {
        const plateBands = [
            [-L.abdHalfL * 0.72, -L.abdHalfL * 0.48, 0.010 * S],
            [L.abdHalfL * 0.36, L.abdHalfL * 0.68, 0.012 * S]
        ];
        for (const [idx, band] of plateBands.entries()) {
            const pGeo = makeConformedSaddlePad(abdSpec, band[0], band[1], {
                segZ: 5, segA: 10, spanAngleDeg: 112, thickness: 0.018 * S, clearance: band[2]
            });
            abdOffset.add(makeMesh(`spider_abd_tergite_${idx}`, pGeo, matTrim));
        }

        const pustuleSpots = [
            [L.abdHalfL * 0.24, 0.72], [L.abdHalfL * 0.24, -0.72],
            [-L.abdHalfL * 0.22, 0.78], [-L.abdHalfL * 0.22, -0.78]
        ];
        for (const [idx, spot] of pustuleSpots.entries()) {
            const sf = abdSpec.evalSurfaceFrameAt(spot[0], spot[1], 0.004 * S);
            const rPustule = (0.044 + (idx % 2) * 0.006) * abdomenScale * S;
            const pGeo = makeSmoothBlob(rPustule, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.72, seed: 41 + idx });
            const pustule = makeMesh(`spider_venom_node_${idx}`, pGeo, matVenom);
            pustule.position.set(sf.pos[0], sf.pos[1], sf.pos[2]);
            abdOffset.add(pustule);
        }
    }

    if (carapaceTier >= 1) {
        const scarFrame = abdSpec.evalSurfaceFrameAt(-L.abdHalfL * 0.14, 1.02, 0.006 * S);
        const shardGeo = makeFaceted(makeLatheProfile([
            [0, -0.04 * S], [0.042 * S, 0.01 * S], [0.032 * S, 0.09 * S], [0, 0.16 * S]
        ], 6));
        const shard = makeMesh('spider_asymmetric_crystal', shardGeo, matVenom);
        shard.position.set(scarFrame.pos[0], scarFrame.pos[1], scarFrame.pos[2]);
        shard.rotation.set(-0.35, 0.22, -0.92);
        abdOffset.add(shard);

        const collarGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 0.45, seed: 19 });
        const collar = makeMesh('spider_crystal_scar_rim', collarGeo, matTrim);
        collar.position.set(scarFrame.pos[0], scarFrame.pos[1], scarFrame.pos[2]);
        collar.rotation.set(-0.35, 0.22, -0.92);
        abdOffset.add(collar);
    }

    if (carapaceTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const podFrame = abdSpec.evalSurfaceFrameAt(-L.abdHalfL * 0.36, sgn * 1.24, 0.022 * S);
            const rPod = 0.115 * abdomenScale * S;
            const podGeo = makeSmoothBlob(rPod, { wSeg: 10, hSeg: 8, amp: 0.05, scaleZ: 1.25, seed: sgn > 0 ? 71 : 73 });
            const pod = makeMesh(`spider_brood_pod_${side}`, podGeo, matVenom);
            pod.position.set(podFrame.pos[0], podFrame.pos[1], podFrame.pos[2]);
            abdOffset.add(pod);
        }
    }

    const sAbdBack = abdSpec.evalAtZ(-L.abdHalfL * 0.88);
    const spinBase = makeMesh('spider_spinneret_ring', makeSmoothBlob(0.092 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.65 }), matTrim);
    spinBase.position.set(0, sAbdBack.cy, -L.abdHalfL * 0.90);
    abdOffset.add(spinBase);

    for (const [idx, cfg] of [[-1, 0.048, 0.02, 0.13], [1, 0.048, 0.02, 0.13], [-1, 0.024, -0.026, 0.09], [1, 0.024, -0.026, 0.09]].entries()) {
        const spGeo = makeTaperedTube([
            [0, 0, 0.02 * S],
            [cfg[0] * 0.024 * S, cfg[2] * 0.4 * S, -cfg[3] * 0.55 * S],
            [cfg[0] * 0.012 * S, cfg[2] * 0.2 * S, -cfg[3] * S]
        ], [0.024 * S, 0.018 * S, 0.008 * S], 6, 6);
        const sp = makeMesh(`spider_spinneret_${idx}`, spGeo, matChitin);
        sp.position.set(cfg[0] * cfg[1] * S, sAbdBack.cy + cfg[2] * S, -L.abdHalfL * 0.90);
        abdOffset.add(sp);
    }

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headAttachY, L.headAttachZ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-24, 24], z: [-14, 14] }
    }));

    const headBaseGeo = makeRoundedBox(0.34 * S, 0.24 * S, 0.26 * S, 0.08 * S, 2, 2.4, 0.82);
    const headBase = markNamedPart(makeMesh('spider_head_cap', headBaseGeo, matChitin));
    headBase.position.set(0, 0.02 * S, 0.04 * S);
    headPivot.add(headBase);

    const browGeo = makeRoundedBox(0.32 * S, 0.068 * S, 0.14 * S, 0.024 * S, 2, 2.3);
    const browMesh = makeMesh('spider_ocular_brow', browGeo, matTrim);
    browMesh.position.set(0, 0.105 * S, 0.11 * S);
    browMesh.rotation.x = 0.22;
    headPivot.add(browMesh);

    const eyeSpecs = [
        { name: 'eye_ame_l', x: 0.048, y: 0.045, z: 0.162, r: 0.036 },
        { name: 'eye_ame_r', x: -0.048, y: 0.045, z: 0.162, r: 0.036 },
        { name: 'eye_ale_l', x: 0.108, y: 0.038, z: 0.142, r: 0.025 },
        { name: 'eye_ale_r', x: -0.108, y: 0.038, z: 0.142, r: 0.025 },
        { name: 'eye_pme_l', x: 0.038, y: 0.095, z: 0.148, r: 0.019 },
        { name: 'eye_pme_r', x: -0.038, y: 0.095, z: 0.148, r: 0.019 },
        { name: 'eye_ple_l', x: 0.094, y: 0.086, z: 0.130, r: 0.017 },
        { name: 'eye_ple_r', x: -0.094, y: 0.086, z: 0.130, r: 0.017 }
    ];
    for (const es of eyeSpecs) {
        const rEye = es.r * S;
        const rimGeo = makeSmoothBlob(rEye * 1.18, { wSeg: 8, hSeg: 6, scaleZ: 0.65 });
        const rim = makeMesh(`${es.name}_rim`, rimGeo, matTrim);
        rim.position.set(es.x * S, es.y * S, (es.z - 0.008) * S);
        headPivot.add(rim);

        const orbGeo = makeSmoothBlob(rEye, { wSeg: 10, hSeg: 8, scaleZ: 0.85 });
        const orb = makeMesh(es.name, orbGeo, matEye);
        orb.position.set(es.x * S, es.y * S, es.z * S);
        headPivot.add(orb);
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.045 * S, 0.12 * S], {
        role: 'jaw_bite', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chelGeo = makeRoundedBox(0.082 * S, 0.13 * S, 0.10 * S, 0.028 * S, 2, 2.4, 0.78);
        const chel = makeMesh(`spider_chelicera_${side}`, chelGeo, matTrim);
        chel.position.set(sgn * 0.056 * S, -0.03 * S, 0.04 * S);
        chel.rotation.set(0.20, sgn * 0.14, sgn * -0.10);
        jawPivot.add(chel);

        const fangGeo = makeTaperedTube([
            [sgn * 0.058 * S, -0.075 * S, 0.058 * S],
            [sgn * 0.048 * S, -0.155 * S, 0.092 * S],
            [sgn * 0.016 * S, -0.205 * S, 0.072 * S]
        ], [0.028 * S, 0.018 * S, 0.005 * S], lodSeg(8, 6), lodSeg(7, 6));
        jawPivot.add(makeMesh(`spider_fang_${side}`, fangGeo, matFang));

        if (carapaceTier >= 1) {
            const dropGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleY: 1.4 });
            const drop = makeMesh(`spider_venom_drop_${side}`, dropGeo, matVenom);
            drop.position.set(sgn * 0.018 * S, -0.195 * S, 0.075 * S);
            jawPivot.add(drop);
        }

        const palpPivot = mountPivotAtLocal(`pedipalp_${side}_pivot`, headPivot, [sgn * 0.145 * S, -0.03 * S, 0.09 * S], {
            role: 'pedipalp_feel', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-22, 22] }
        });
        const palpGeo = makeTaperedTube([
            [0, 0, -0.02 * S],
            [sgn * 0.085 * S, -0.02 * S, 0.12 * S],
            [sgn * 0.068 * S, -0.09 * S, 0.25 * S],
            [sgn * 0.042 * S, -0.14 * S, 0.30 * S]
        ], [0.032 * S, 0.028 * S, 0.024 * S, 0.030 * S], lodSeg(10, 6), lodSeg(7, 6));
        palpPivot.add(makeMesh(`spider_pedipalp_${side}`, palpGeo, matChitin));

        if (carapaceTier >= 2) {
            const guardGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.09 * S, 0.014 * S, 2, 2.4);
            const guard = makeMesh(`spider_palp_guard_${side}`, guardGeo, matTrim);
            guard.position.set(sgn * 0.078 * S, -0.01 * S, 0.12 * S);
            guard.rotation.y = sgn * 0.35;
            palpPivot.add(guard);
        }
    }

    const legPairSpecs = [
        { idx: 1, zCoxa: 0.24, xCoxa: 0.23, xKnee: 0.56, yKnee: 0.44, zKnee: 0.64, xFoot: 0.72, zFoot: 0.94, yaw: 48, thickness: 1.05 },
        { idx: 2, zCoxa: 0.09, xCoxa: 0.27, xKnee: 0.72, yKnee: 0.48, zKnee: 0.26, xFoot: 1.02, zFoot: 0.36, yaw: 18, thickness: 1.0 },
        { idx: 3, zCoxa: -0.08, xCoxa: 0.26, xKnee: 0.70, yKnee: 0.46, zKnee: -0.24, xFoot: 0.98, zFoot: -0.34, yaw: -18, thickness: 0.98 },
        { idx: 4, zCoxa: -0.23, xCoxa: 0.22, xKnee: 0.58, yKnee: 0.42, zKnee: -0.66, xFoot: 0.78, zFoot: -0.98, yaw: -50, thickness: 1.08 }
    ];

    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const lp of legPairSpecs) {
        const sCoxa = cephSpec.evalAtZ(lp.zCoxa * S);
        const coxaY = sCoxa.cy - sCoxa.ry * 0.14;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${lp.idx}`;
            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * lp.xCoxa * S, coxaY, lp.zCoxa * S],
                kneePos: [sgn * lp.xKnee * S, lp.yKnee * S, lp.zKnee * S],
                footPos: [sgn * lp.xFoot * S, L.footLocalY, lp.zFoot * S],
                yawDeg: sgn * lp.yaw,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 22] },
                femurLimitsDeg: { z: [-32, 36] },
                kneeLimitsDeg: { z: [-42, 34] }
            });

            if (lp.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (lp.idx === 4 && side === 'l') rearLegLen = leg.legLength;

            const th = lp.thickness;
            const coxaMesh = makeMesh(`${prefix}_coxa`, makeSmoothBlob(L.rCoxa * th, { wSeg: 8, hSeg: 6, amp: 0.04, seed: lp.idx * 7 }), matTrim);
            leg.coxaPivot.add(coxaMesh);

            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.50, fEnd[1] * 0.56 + 0.03 * S, fEnd[2] * 0.50];
            const femurGeo = makeTaperedTube([
                [0, 0, 0], fMid, fEnd
            ], [L.rFemurBase * th, L.rFemurMid * th, L.rPatella * 0.88 * th], lodSeg(8, 6), lodSeg(7, 6));
            leg.femurHost.add(makeMesh(`${prefix}_femur`, femurGeo, matChitin));

            const patellaGeo = makeSmoothBlob(L.rPatella * th, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.15, seed: lp.idx * 13 });
            const patella = makeMesh(`${prefix}_patella`, patellaGeo, matTrim);
            leg.kneePivot.add(patella);

            const tEnd = leg.footEndLocal;
            const tMid1 = [tEnd[0] * 0.38, tEnd[1] * 0.34 + 0.025 * S, tEnd[2] * 0.38];
            const tMid2 = [tEnd[0] * 0.74, tEnd[1] * 0.70, tEnd[2] * 0.74];
            const tibiaGeo = makeTaperedTube([
                [0, 0, 0], tMid1, tMid2, tEnd
            ], [L.rTibiaBase * th, L.rTibiaMid * th, L.rTibiaMid * 0.62 * th, L.rTarsusTip * th], lodSeg(10, 6), lodSeg(7, 6));
            leg.kneePivot.add(makeMesh(`${prefix}_tibia`, tibiaGeo, matChitin));

            const clawGeo = makeLatheProfile([
                [0, -0.022 * S], [L.rTarsusTip * 1.15 * th, 0], [L.rTarsusTip * 0.55 * th, 0.032 * S], [0, 0.038 * S]
            ], 6);
            const claw = makeMesh(`${prefix}_tarsus_claw`, clawGeo, matFang);
            claw.position.set(tEnd[0], tEnd[1] + 0.008 * S, tEnd[2]);
            leg.kneePivot.add(claw);

            if (carapaceTier >= 1) {
                const spurDirX = fEnd[0] >= 0 ? 1 : -1;
                const spurGeo = makeTaperedTube([
                    [fEnd[0] * 0.62, fEnd[1] * 0.62, fEnd[2] * 0.62],
                    [fEnd[0] * 0.70 + spurDirX * 0.02 * S, fEnd[1] * 0.70 + 0.095 * S, fEnd[2] * 0.65]
                ], [0.022 * S, 0.005 * S], 5, 6);
                leg.femurHost.add(makeMesh(`${prefix}_femur_spur`, spurGeo, matFang));
            }

            if (carapaceTier >= 2) {
                const bandGeo = makeSmoothBlob(L.rTibiaMid * 1.15 * th, { wSeg: 7, hSeg: 6, scaleY: 0.65 });
                const band = makeMesh(`${prefix}_tibia_band`, bandGeo, matTrim);
                band.position.set(tMid1[0], tMid1[1], tMid1[2]);
                leg.kneePivot.add(band);
            }

            if (carapaceTier >= 3) {
                const kneeSpikeGeo = makeTaperedTube([
                    [0, 0.02 * S, 0],
                    [0, 0.13 * S, 0]
                ], [0.024 * S, 0.005 * S], 5, 6);
                const kneeSpike = makeMesh(`${prefix}_knee_spike`, kneeSpikeGeo, matFang);
                kneeSpike.rotation.z = (rand() - 0.5) * 0.12;
                leg.kneePivot.add(kneeSpike);
            }
        }
    }

    const seatPt = cephSpec.evalSurfaceAt(L.riderSeatZ, 0, 0.030 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.12 * S, 0.10 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_web_spinner', abdomenPivot, [0, 0.08 * S, -L.abdLen * 0.96], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider(cephMesh, { name: 'col_spider_prosoma', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(abdMesh, { name: 'col_spider_abdomen', type: 'sphere', parentNode: abdomenPivot, layer: 'creature' });
    addAutoCollider(animGroup, { name: 'col_spider_stance', type: 'box', parentNode: animGroup, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5 || L.hipY * 1.45;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((0.47 * S).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}