// Asset: giant_ant | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Hexapod arthropod creature/mount with 3-tagmata chitin anatomy, 6 articulated legs,
// articulated elbowed antennae, serrated pincer mandibles, and bioluminescent night state.

export const meta = {
    id: 'giant_ant',
    name: 'Giant Ant',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'arthropod_hexapod'],
    sceneTags: ['insect', 'ant', 'giant_ant', 'arthropod', 'hexapod', 'creature', 'micro'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_red', options: ['fire_red', 'obsidian_soldier', 'emerald_leafcutter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        abdomenScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        mandibleTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fire Soldier Ant', values: { colorway: 'fire_red', accentColor: '', abdomenScale: 1.0, mandibleTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forager Worker', values: { colorway: 'fire_red', accentColor: '', abdomenScale: 0.85, mandibleTier: 0, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'War-Ant Juggernaut', values: { colorway: 'obsidian_soldier', accentColor: '#FF9E2C', abdomenScale: 1.22, mandibleTier: 2, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Guard', values: { colorway: 'obsidian_soldier', accentColor: '#00E5FF', abdomenScale: 1.08, mandibleTier: 1, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Leafcutter', values: { colorway: 'emerald_leafcutter', accentColor: '#FF3B6B', abdomenScale: 1.15, mandibleTier: 2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_stag_beetle', 'ant_colony_mound', 'leafcutter_forage_pack', 'giant_mantis_stalker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset,
        makeOffsetGroup, mountPivotAtLocal, registerJoint, registerStyleUpdater,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeCurvedPatch,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_red', 'obsidian_soldier', 'emerald_leafcutter'], 'fire_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const abdomenScale = clamp(options.abdomenScale, 0.85, 1.25, 1.0);
    const mandibleTier = clampInt(options.mandibleTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, abdomenScale, mandibleTier, nightMode, scale: S });

    const PALETTES = {
        fire_red: {
            chitin: '#A83224', abdomen: '#6E1E17', joint: '#3D221B',
            mandible: '#2B2422', brass: '#D4A24C', harness: '#5A3A22',
            eye: '#16141A', glow: '#FF9E2C'
        },
        obsidian_soldier: {
            chitin: '#2E333D', abdomen: '#1E222A', joint: '#494F5C',
            mandible: '#7E8A9A', brass: '#C9973E', harness: '#4A3122',
            eye: '#10141C', glow: '#00E5FF'
        },
        emerald_leafcutter: {
            chitin: '#2F6F46', abdomen: '#1F4A31', joint: '#3A4A38',
            mandible: '#543A28', brass: '#D4A24C', harness: '#6B4829',
            eye: '#18141A', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.48 * S,
        thoraxLen: 0.72 * S,
        thoraxHalfL: 0.36 * S,
        thoraxRx: 0.175 * S,
        thoraxRy: 0.165 * S,
        leg1Z: 0.20 * S,
        leg2Z: -0.02 * S,
        leg3Z: -0.22 * S,
        saddleZ: 0.02 * S,
        petioleZ: -0.35 * S,
        petioleLen: 0.17 * S,
        gasterLen: 0.74 * abdomenScale * S,
        gasterRx: 0.255 * abdomenScale * S,
        gasterRy: 0.235 * abdomenScale * S,
        neckZ: 0.34 * S,
        neckLen: 0.10 * S,
        headLen: 0.38 * S,
        craniumW: 0.27 * S,
        craniumH: 0.22 * S,
        footClearY: 0.028 * S
    });

    const matChitin = makeMat('mat_ant_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.12,
        hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.22, microKind: 'scales'
    });
    const matAbdomen = makeMat('mat_ant_abdomen', 'organic_skin', {
        color: pal.abdomen, roughness: 0.38, metalness: 0.08,
        hdrClearcoat: 0.48, hdrClearcoatRoughness: 0.26, microKind: 'hide_wrinkle'
    });
    const matJoint = makeMat('mat_ant_joint', 'secondary_trim', {
        color: pal.joint, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matMandible = makeMat('mat_ant_mandible', 'metal_hardware', {
        color: pal.mandible, roughness: 0.26, metalness: 0.54,
        hdrMetalness: 0.82, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_ant_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHarness = makeMat('mat_ant_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matEye = makeMat('mat_ant_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.10, metalness: 0.24,
        hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_ant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matColonyDecal = makeCanvasDecal('mat_ant_colony_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#F2C97D';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.24);
        ctx.lineTo(cx + w * 0.16, cy);
        ctx.lineTo(cx, cy + w * 0.24);
        ctx.lineTo(cx - w * 0.16, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - w * 0.10);
        ctx.lineTo(cx, cy - w * 0.30);
        ctx.lineTo(cx + w * 0.22, cy - w * 0.10);
        ctx.stroke();
    }, {
        size: 256, roughness: 0.42, metalness: 0.15, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ant_chitin) matByName.mat_ant_chitin.color.set(p.chitin);
        if (matByName.mat_ant_abdomen) matByName.mat_ant_abdomen.color.set(p.abdomen);
        if (matByName.mat_ant_joint) matByName.mat_ant_joint.color.set(p.joint);
        if (matByName.mat_ant_mandible) matByName.mat_ant_mandible.color.set(p.mandible);
        if (matByName.mat_ant_brass) matByName.mat_ant_brass.color.set(p.brass);
        if (matByName.mat_ant_harness) matByName.mat_ant_harness.color.set(p.harness);
        if (matByName.mat_ant_eye) matByName.mat_ant_eye.color.set(p.eye);
        if (matByName.mat_ant_glow) {
            matByName.mat_ant_glow.color.set(g);
            setDayEmissive(matByName.mat_ant_glow, g, 0.22);
            setNightEmissive(matByName.mat_ant_glow, g, 1.45);
        }
        if (matByName.mat_ant_colony_decal) {
            setDayEmissive(matByName.mat_ant_colony_decal, g, 0.12);
            setNightEmissive(matByName.mat_ant_colony_decal, g, 0.85);
        }
    });

    // ---- 1. THORAX (MESOSOMA) & BODY PIVOT ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(
        L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.78, 0.88, 0.055 * S,
        { dorsalRidge: 0.08, sternalKeel: 0.08, bellyFlat: 0.12 }
    );
    const thoraxMesh = markNamedPart(makeMesh('ant_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(14, 8) }), matChitin));
    bodyPivot.add(thoraxMesh);

    const sFront = torsoSpec.evalAtZ(L.leg1Z);
    const sMid = torsoSpec.evalAtZ(L.leg2Z);
    const sRear = torsoSpec.evalAtZ(L.leg3Z);

    // Sculpted pronotum dome (front hump) + metanotum plate (rear hump) + ventral sternum
    const pronotumGeo = makeSmoothBlob(0.165 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), scaleX: 1.08, scaleY: 0.72, scaleZ: 1.15, amp: 0.04 });
    const pronotumMesh = markNamedPart(makeMesh('ant_pronotum_plate', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, sFront.topY - 0.055 * S, L.leg1Z + 0.02 * S);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    const metanotumGeo = makeSmoothBlob(0.135 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), scaleX: 1.02, scaleY: 0.76, scaleZ: 1.05, amp: 0.03 });
    const metanotumMesh = makeMesh('ant_metanotum_plate', metanotumGeo, matAbdomen);
    metanotumMesh.position.set(0, sRear.topY - 0.045 * S, L.leg3Z - 0.02 * S);
    bodyPivot.add(metanotumMesh);
    metanotumGeo.dispose();

    const sternumGeo = makeCurvedPatch(L.thoraxRx * 1.45, L.thoraxLen * 0.72, 0.022 * S, 1.8 / S, 0.3 / S, { segX: 6, segY: 4, oval: 0.7 });
    const sternumMesh = makeMesh('ant_sternum_plate', sternumGeo, matJoint);
    sternumMesh.position.set(0, sMid.botY + 0.012 * S, 0);
    sternumMesh.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    if (mandibleTier >= 1) {
        // Pronotum twin dorsal ridges (outside rider seat clearance |z - saddleZ| <= 0.14*S)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ridgeGeo = makeTaperedTube(
                [[sgn * 0.055 * S, sFront.topY + 0.005 * S, L.leg1Z + 0.08 * S],
                 [sgn * 0.068 * S, sFront.topY + 0.048 * S, L.leg1Z + 0.01 * S],
                 [sgn * 0.052 * S, sFront.topY + 0.018 * S, L.leg1Z - 0.04 * S]],
                [0.014 * S, 0.022 * S, 0.012 * S], lodSeg(8, 5), lodSeg(7, 5)
            );
            bodyPivot.add(makeMesh(`ant_pronotum_ridge_${side}`, ridgeGeo, matMandible));
            ridgeGeo.dispose();
        }
        // Asymmetric battle scar crest on right metanotum
        const scarGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.095 * S, 0.005 * S, 1, 2.2);
        const scarMesh = makeMesh('ant_carapace_scar_r', scarGeo, matJoint);
        const scarPt = torsoSpec.evalSurfaceAt(L.leg3Z - 0.02 * S, -0.58, -0.004 * S);
        scarMesh.position.set(...scarPt);
        scarMesh.rotation.set(0.18, -0.42, 0.35);
        bodyPivot.add(scarMesh);
        scarGeo.dispose();
    }

    if (mandibleTier >= 2) {
        // War-ant scout saddle pad + asymmetric side bedroll satchel
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.020 * S, clearance: 0.006 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('ant_war_saddle', saddlePadGeo, matHarness)));
        saddlePadGeo.dispose();

        buildSaddleBedroll('ant_scout_bedroll_r', torsoSpec, { cloth: matHarness, strap: matJoint, buckle: matBrass }, {
            scale: S * 0.72, zCenter: L.saddleZ - 0.10 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Pronotum spiked crest horns (well forward of rider_seat)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornGeo = makeTaperedTube(
                [[sgn * 0.075 * S, sFront.topY + 0.01 * S, L.leg1Z + 0.07 * S],
                 [sgn * 0.105 * S, sFront.topY + 0.085 * S, L.leg1Z + 0.02 * S],
                 [sgn * 0.095 * S, sFront.topY + 0.125 * S, L.leg1Z - 0.03 * S]],
                [0.024 * S, 0.016 * S, 0.004 * S], lodSeg(8, 5), lodSeg(7, 5)
            );
            bodyPivot.add(makeMesh(`ant_pronotum_horn_${side}`, hornGeo, matMandible));
            hornGeo.dispose();
        }
    }

    // ---- 2. PETIOLE WAIST + SEGMENTED GASTER (ABDOMEN) ----
    const sPetiole = torsoSpec.evalAtZ(L.petioleZ);
    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, sPetiole.cy + 0.01 * S, L.petioleZ + 0.03 * S], {
        role: 'tail_wag', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 26], y: [-28, 28] }
    }));
    const abdomenOffset = makeBoneOffset(abdomenPivot, 'abdomen_pose_offset', [0.10, 0, 0], [0, 0, 0], { isPreview: false });

    // Two-node ant petiole + post-petiole beads
    const petioleNode1Geo = makeSmoothBlob(0.056 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), scaleX: 0.92, scaleY: 1.05, scaleZ: 1.18, amp: 0.03 });
    const petioleNode1 = makeMesh('ant_petiole_node1', petioleNode1Geo, matJoint);
    petioleNode1.position.set(0, 0.005 * S, -0.045 * S);
    abdomenOffset.add(petioleNode1);
    petioleNode1Geo.dispose();

    const petioleNode2Geo = makeSmoothBlob(0.068 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), scaleX: 1.04, scaleY: 1.12, scaleZ: 1.10, amp: 0.03 });
    const petioleNode2 = makeMesh('ant_petiole_node2', petioleNode2Geo, matChitin);
    petioleNode2.position.set(0, 0.012 * S, -0.115 * S);
    abdomenOffset.add(petioleNode2);
    petioleNode2Geo.dispose();

    // Watertight glossy teardrop gaster (lathe along Y, rotated +90 deg X so +Y -> -Z)
    const gLen = L.gasterLen;
    const gasterPairs = [
        [0, 0],
        [0.055 * S, gLen * 0.04],
        [L.gasterRx * 0.72, gLen * 0.18],
        [L.gasterRx * 0.98, gLen * 0.36],
        [L.gasterRx * 1.00, gLen * 0.54],
        [L.gasterRx * 0.86, gLen * 0.72],
        [L.gasterRx * 0.52, gLen * 0.87],
        [L.gasterRx * 0.18, gLen * 0.96],
        [0, gLen]
    ];
    const gasterGeo = makeLatheProfile(gasterPairs, lodSeg(16, 10), [1.0, 1.0, L.gasterRy / Math.max(0.01, L.gasterRx)]);
    const gasterMesh = markNamedPart(makeMesh('ant_gaster_body', gasterGeo, matAbdomen));
    gasterMesh.position.set(0, 0.025 * S, -L.petioleLen + 0.02 * S);
    gasterMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    abdomenOffset.add(gasterMesh);
    gasterGeo.dispose();

    // Stepped overlapping tergite armor bands + bioluminescent lateral spiracle studs
    const bandFracs = [0.24, 0.42, 0.60, 0.77];
    const bandRadii = [0.80, 1.01, 0.94, 0.66];
    for (let i = 0; i < bandFracs.length; i++) {
        const bf = bandFracs[i];
        const rBand = L.gasterRx * bandRadii[i] + 0.010 * S;
        const rBandY = L.gasterRy * bandRadii[i] + 0.010 * S;
        const zBand = -L.petioleLen + 0.02 * S - gLen * bf;
        const bandGeo = makeLatheProfile([
            [0, -0.028 * S],
            [rBand * 0.96, -0.026 * S],
            [rBand, 0],
            [rBand * 0.95, 0.026 * S],
            [0, 0.028 * S]
        ], lodSeg(14, 10), [1.0, 1.0, rBandY / Math.max(0.01, rBand)]);
        const bandMesh = makeMesh(`ant_tergite_band_${i + 1}`, bandGeo, i % 2 === 0 ? matChitin : matJoint);
        bandMesh.position.set(0, 0.025 * S, zBand);
        bandMesh.rotation.set(-Math.PI * 0.5, 0, 0);
        abdomenOffset.add(bandMesh);
        bandGeo.dispose();

        if (i < 3) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const spGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.9, scaleZ: 1.25 });
                const spMesh = makeMesh(`ant_spiracle_${side}_${i + 1}`, spGeo, matGlow);
                spMesh.position.set(sgn * (rBand * 0.96), 0.028 * S, zBand);
                abdomenOffset.add(spMesh);
                spGeo.dispose();
            }
        }
    }

    // Rear acid stinger / nozzle tip
    const stingerGeo = makeTaperedTube(
        [[0, 0.020 * S, -L.petioleLen - gLen + 0.05 * S],
         [0, 0.012 * S, -L.petioleLen - gLen - 0.05 * S],
         [0, -0.010 * S, -L.petioleLen - gLen - 0.11 * S]],
        [0.028 * S, 0.014 * S, 0.004 * S], lodSeg(8, 5), lodSeg(8, 5)
    );
    abdomenOffset.add(makeMesh('ant_stinger_tip', stingerGeo, matMandible));
    stingerGeo.dispose();

    // Colony dorsal crest decal conformed cleanly to top of gaster
    mountSurfaceDecal('ant_colony_crest_decal', gasterMesh, matColonyDecal, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.014 * S, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    // ---- 3. NECK, HEAD CAPSULE, COMPOUND EYES, ANTENNAE & MANDIBLES ----
    const neckPivot = markNamedPart(makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + 0.02 * S, L.neckZ - 0.02 * S], {
        role: 'neck_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-18, 18] }
    }));
    const neckCollarGeo = makeSmoothBlob(0.072 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), scaleX: 1.05, scaleY: 0.92, scaleZ: 1.35, amp: 0.02 });
    const neckCollar = makeMesh('ant_neck_collar', neckCollarGeo, matJoint);
    neckCollar.position.set(0, 0, L.neckLen * 0.45);
    neckPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.01 * S, L.neckLen], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 30], y: [-40, 40], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.15 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.028 * S
    };
    const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 8) });
    const headMesh = markNamedPart(makeMesh('ant_head_capsule', headGeo, matChitin));
    headOffset.add(headMesh);
    headGeo.dispose();

    // Compound eyes (left & right) with glossy chitin rims
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeAnchor = evalCreatureHeadPoint(headSpec, 0.46, sgn * 72, -0.010 * S);
        const rimGeo = makeSmoothBlob(0.056 * S, { wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), scaleX: 0.72, scaleY: 0.92, scaleZ: 1.24 });
        const rimMesh = makeMesh(`ant_eye_rim_${side}`, rimGeo, matJoint);
        rimMesh.position.set(...eyeAnchor);
        rimMesh.rotation.set(0.12, sgn * 0.28, -sgn * 0.15);
        headOffset.add(rimMesh);
        rimGeo.dispose();

        const eyeGeo = makeSmoothBlob(0.049 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), scaleX: 0.74, scaleY: 0.88, scaleZ: 1.20 });
        const eyeMesh = markNamedPart(makeMesh(`ant_compound_eye_${side}`, eyeGeo, matEye));
        eyeMesh.position.set(eyeAnchor[0] + sgn * 0.012 * S, eyeAnchor[1] + 0.004 * S, eyeAnchor[2] + 0.006 * S);
        eyeMesh.rotation.set(0.12, sgn * 0.28, -sgn * 0.15);
        headOffset.add(eyeMesh);
        eyeGeo.dispose();
    }

    // 3 Ocelli crown gems (bioluminescent in nightMode)
    const ocelliCoords = [
        [0.36, 0],
        [0.28, 22],
        [0.28, -22]
    ];
    for (let i = 0; i < ocelliCoords.length; i++) {
        const [uOc, thOc] = ocelliCoords[i];
        const pt = evalCreatureHeadPoint(headSpec, uOc, thOc, 0.002 * S);
        const ocGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, scaleY: 0.75 });
        const ocMesh = makeMesh(`ant_ocellus_${i + 1}`, ocGeo, matGlow);
        ocMesh.position.set(...pt);
        headOffset.add(ocMesh);
        ocGeo.dispose();
    }

    // Articulated geniculate (elbowed) antennae with slight hero asymmetry
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antRoot = evalCreatureHeadPoint(headSpec, 0.66, sgn * 24, -0.008 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headOffset, antRoot, {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 35], y: [-40, 40] }
        }));
        const asymYaw = side === 'r' ? 0.12 : -0.04;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.14, asymYaw, 0] });

        const scapeEnd = [sgn * 0.14 * S, 0.11 * S, 0.16 * S];
        const scapeGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.07 * S, 0.065 * S, 0.08 * S], scapeEnd],
            [0.015 * S, 0.012 * S, 0.013 * S], lodSeg(8, 5), lodSeg(7, 5)
        );
        antOff.add(makeMesh(`ant_antenna_scape_${side}`, scapeGeo, matChitin));
        scapeGeo.dispose();

        const elbowGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6 });
        const elbowMesh = makeMesh(`ant_antenna_elbow_${side}`, elbowGeo, matJoint);
        elbowMesh.position.set(...scapeEnd);
        antOff.add(elbowMesh);
        elbowGeo.dispose();

        const funiculusGeo = makeTaperedTube(
            [scapeEnd,
             [sgn * 0.21 * S, 0.05 * S, 0.29 * S],
             [sgn * 0.24 * S, -0.04 * S, 0.40 * S],
             [sgn * 0.22 * S, -0.10 * S, 0.47 * S]],
            [0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S], lodSeg(10, 6), lodSeg(7, 5)
        );
        antOff.add(makeMesh(`ant_antenna_funiculus_${side}`, funiculusGeo, matMandible));
        funiculusGeo.dispose();
    }

    // Articulated serrated pincer mandibles + labium jaw_pivot
    const mandScale = mandibleTier === 0 ? 0.74 : (mandibleTier === 2 ? 1.24 : 1.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, headOffset, [sgn * 0.068 * S, -0.042 * S, L.headLen * 0.68], {
            role: 'mandible_pinch', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-22, 28] : [-28, 22] }
        }));
        const mPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.055 * mandScale * S, -0.012 * S, 0.075 * mandScale * S],
            [sgn * 0.068 * mandScale * S, -0.020 * S, 0.165 * mandScale * S],
            [sgn * 0.014 * mandScale * S, -0.024 * S, 0.235 * mandScale * S]
        ];
        const mGeo = makeTaperedTube(mPts, [0.030 * mandScale * S, 0.026 * mandScale * S, 0.019 * mandScale * S, 0.006 * S], lodSeg(10, 6), lodSeg(8, 5), {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
        });
        mPivot.add(markNamedPart(makeMesh(`ant_mandible_${side}`, mGeo, matMandible)));
        mGeo.dispose();

        if (mandibleTier >= 1) {
            // Inner serration teeth
            const toothCount = mandibleTier >= 2 ? 3 : 2;
            for (let t = 0; t < toothCount; t++) {
                const f = 0.34 + t * 0.22;
                const tx = sgn * (0.058 - t * 0.010) * mandScale * S;
                const tz = (0.08 + t * 0.052) * mandScale * S;
                const toothGeo = makeTaperedTube(
                    [[tx, -0.016 * S, tz], [tx - sgn * 0.032 * mandScale * S, -0.018 * S, tz + 0.014 * S]],
                    [0.010 * S, 0.003 * S], 4, 6
                );
                mPivot.add(makeMesh(`ant_mandible_tooth_${side}_${t + 1}`, toothGeo, matMandible));
                toothGeo.dispose();
            }
        }
        if (mandibleTier >= 2) {
            // Glowing venom channel inlay along outer mandible ridge
            const vGeo = makeTaperedTube(
                [[sgn * 0.048 * mandScale * S, -0.004 * S, 0.065 * mandScale * S],
                 [sgn * 0.066 * mandScale * S, -0.010 * S, 0.155 * mandScale * S]],
                [0.008 * S, 0.005 * S], 6, 6
            );
            mPivot.add(makeMesh(`ant_venom_channel_${side}`, vGeo, matGlow));
            vGeo.dispose();
        }
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headOffset, [0, -0.058 * S, L.headLen * 0.56], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const labiumGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, scaleX: 1.12, scaleY: 0.55, scaleZ: 1.28 });
    const labiumMesh = makeMesh('ant_labium_jaw', labiumGeo, matJoint);
    labiumMesh.position.set(0, -0.012 * S, 0.035 * S);
    jawPivot.add(labiumMesh);
    labiumGeo.dispose();

    // ---- 4. SIX ARTICULATED HEXAPOD LEGS (leg_l1..3, leg_r1..3) ----
    const legConfigs = [
        {
            idx: 1, slice: sFront, z: L.leg1Z,
            coxaYOff: -0.28, kneeX: 0.42 * S, kneeY: 0.14 * S, kneeZOff: 0.24 * S,
            footX: 0.62 * S, footZOff: 0.44 * S, yawBase: 28
        },
        {
            idx: 2, slice: sMid, z: L.leg2Z,
            coxaYOff: -0.30, kneeX: 0.48 * S, kneeY: 0.12 * S, kneeZOff: -0.02 * S,
            footX: 0.70 * S, footZOff: -0.04 * S, yawBase: 0
        },
        {
            idx: 3, slice: sRear, z: L.leg3Z,
            coxaYOff: -0.28, kneeX: 0.45 * S, kneeY: 0.16 * S, kneeZOff: -0.28 * S,
            footX: 0.66 * S, footZOff: -0.52 * S, yawBase: -32
        }
    ];

    let frontLegLen = 0.65 * S;
    let rearLegLen = 0.75 * S;

    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const coxaPos = [sgn * (cfg.slice.rx * 0.76), cfg.slice.cy + cfg.slice.ry * cfg.coxaYOff, cfg.z];
            const kneePos = [sgn * cfg.kneeX, cfg.kneeY, cfg.z + cfg.kneeZOff];
            const footPos = [sgn * cfg.footX, -L.hipY + L.footClearY, cfg.z + cfg.footZOff];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                yawDeg: sgn * cfg.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: true,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 22] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-42, 28] },
                ankleLimitsDeg: { z: [-28, 28] }
            });
            markNamedPart(leg.coxaPivot);

            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            // Coxa ball socket embedded into thorax flank
            const coxaGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95 });
            leg.coxaPivot.add(makeMesh(`${prefix}_coxa_joint`, coxaGeo, matJoint));
            coxaGeo.dispose();

            // Femur chitin segment
            makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [0.036 * S, 0.025 * S], matChitin, {
                embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: leg.femurHost
            });

            if (mandibleTier >= 1) {
                // Sculpted dorsal chitin guard along femur
                const midF = [leg.femurEndLocal[0] * 0.5, leg.femurEndLocal[1] * 0.5 + 0.022 * S, leg.femurEndLocal[2] * 0.5];
                makeStrutBetween(`${prefix}_femur_guard`, [leg.femurEndLocal[0] * 0.16, leg.femurEndLocal[1] * 0.16 + 0.014 * S, 0], midF, [0.022 * S, 0.015 * S], matMandible, {
                    embed: 0.012 * S, radialSeg: 6, parent: leg.femurHost
                });
            }

            // Knee joint bead
            const kneeGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6 });
            leg.kneePivot.add(makeMesh(`${prefix}_knee_cap`, kneeGeo, matJoint));
            kneeGeo.dispose();

            // Tibia lower leg segment
            makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [0.025 * S, 0.015 * S], matAbdomen, {
                embed: 0.016 * S, radialSeg: lodSeg(8, 6), parent: leg.kneePivot
            });

            if (mandibleTier >= 1) {
                // Tibial spine spur
                const spurBase = [leg.footEndLocal[0] * 0.52, leg.footEndLocal[1] * 0.52, leg.footEndLocal[2] * 0.52];
                const spurTip = [spurBase[0] + sgn * 0.035 * S, spurBase[1] - 0.028 * S, spurBase[2]];
                makeStrutBetween(`${prefix}_tibial_spur`, spurBase, spurTip, [0.009 * S, 0.003 * S], matMandible, {
                    embed: 0.008 * S, radialSeg: 6, parent: leg.kneePivot
                });
            }

            // Tarsus foot pad + forked insect claws planted flat on ground
            if (leg.anklePivot) {
                const padGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.25 });
                const padMesh = makeMesh(`${prefix}_tarsus_pad`, padGeo, matJoint);
                padMesh.position.set(0, -0.010 * S, 0);
                leg.anklePivot.add(padMesh);
                padGeo.dispose();

                for (const cSgn of [-1, 1]) {
                    makeStrutBetween(
                        `${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`,
                        [0, -0.006 * S, 0],
                        [sgn * 0.048 * S, -L.footClearY + 0.004 * S, cSgn * 0.024 * S],
                        [0.010 * S, 0.003 * S], matMandible,
                        { embed: 0.008 * S, radialSeg: 6, parent: leg.anklePivot }
                    );
                }
            }
        }
    }

    // ---- 5. SOCKETS & ANALYTICAL COLLIDERS ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, mandibleTier >= 2 ? 0.030 * S : 0.014 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_r', bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.10 * S, -1.15, 0.02 * S), [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(thoraxMesh, { name: 'col_ant_thorax', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(gasterMesh, { name: 'col_ant_abdomen', type: 'capsule', parentNode: abdomenPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_ant_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.leg1Z - L.leg3Z).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}