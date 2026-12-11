// Asset: swamp_hydra_boss | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Multi-headed amphibious swamp hydra boss with articulated S-necks, digitigrade legs, dorsal osteoderms & venom sacs.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'swamp_hydra_boss',
    name: 'Swamp Hydra Boss',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_monster', 'multi_head_breath', 'equippable_sockets'],
    sceneTags: ['boss', 'hydra', 'swamp', 'monster', 'kaiju', 'dragon', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mire_jade', options: ['mire_jade', 'abyssal_bog', 'blight_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 2 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        bodyLength: { type: 'number', group: 'proportion', default: 1.78, min: 1.54, max: 2.02, step: 0.08 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mire Hydra (3-Head)', values: { colorway: 'mire_jade', accentColor: '', headCount: 3, crestTier: 2, bodyLength: 1.78, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Bog Drake', values: { colorway: 'mire_jade', accentColor: '', headCount: 1, crestTier: 0, bodyLength: 1.54, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder 5-Head Sovereign', values: { colorway: 'blight_ochre', accentColor: '', headCount: 5, crestTier: 3, bodyLength: 2.02, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Venom Glow', values: { colorway: 'abyssal_bog', accentColor: '#00E5FF', headCount: 3, crestTier: 3, bodyLength: 1.82, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Blight Hydra Brood', values: { colorway: 'blight_ochre', accentColor: '#FF9E2C', headCount: 5, crestTier: 1, bodyLength: 1.70, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['swamp_witch_hut', 'venom_fang_greatsword', 'bog_lantern_totem', 'marsh_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        evalCreatureHeadPoint, buildCreatureNeck, buildCreatureTail, buildCreatureFin,
        makeConformedHeadArmor, makeSkinnedTube, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mire_jade', 'abyssal_bog', 'blight_ochre'], 'mire_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawHeads = clampInt(options.headCount, 1, 5, 3);
    const headCount = rawHeads >= 5 ? 5 : (rawHeads >= 3 ? 3 : 1);
    const crestTier = clampInt(options.crestTier, 0, 3, 2);
    const bodyLength = clamp(options.bodyLength, 1.54, 2.02, 1.78);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, headCount, crestTier, bodyLength, nightMode, scale: S });

    const PALETTES = {
        mire_jade: {
            scales: '#2D5238', belly: '#B8C699', horn: '#3D372E',
            moss: '#4F7A36', iron: '#434952', venom: '#7CFF2B', eye: '#D8FF3B'
        },
        abyssal_bog: {
            scales: '#23424E', belly: '#A4B5BA', horn: '#2A2D36',
            moss: '#2D5D4E', iron: '#3A414A', venom: '#00E5FF', eye: '#4DF2FF'
        },
        blight_ochre: {
            scales: '#544B2A', belly: '#C9B382', horn: '#362B22',
            moss: '#6A7732', iron: '#4A433C', venom: '#FF9E2C', eye: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mire_jade;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        headCount,
        crestTier,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.44 * S,
        chestRy: 0.42 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.30 * S,
        seatZ: -0.02 * S,
        headLen: 0.50 * S,
        craniumW: 0.28 * S,
        craniumH: 0.24 * S,
        snoutW: 0.16 * S,
        snoutH: 0.13 * S,
        neckH: 0.72 * S,
        neckFwd: 0.48 * S,
        tailLen: 1.38 * S
    });

    const matScales = makeMat('mat_hydra_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.46, metalness: 0.05, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_hydra_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_hydra_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.68, metalness: 0.04, microKind: 'horn_bone'
    });
    const matMoss = makeMat('mat_hydra_moss', 'stone_mineral', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_hydra_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matVenom = makeMat('mat_hydra_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.08,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.32,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_hydra_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.40;
        ctx.strokeStyle = '#D9E5C3';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = venomHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.72);
        ctx.lineTo(cx + rOuter * 0.56, cy + rOuter * 0.45);
        ctx.lineTo(cx - rOuter * 0.56, cy + rOuter * 0.45);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = venomHex;
        ctx.beginPath();
        ctx.arc(cx, cy + rOuter * 0.06, rOuter * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.06,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.22,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mire_jade;
        const v = rHex(applied.accentColor, p.venom);
        if (matByName.mat_hydra_scales) matByName.mat_hydra_scales.color.set(p.scales);
        if (matByName.mat_hydra_belly) matByName.mat_hydra_belly.color.set(p.belly);
        if (matByName.mat_hydra_horn) matByName.mat_hydra_horn.color.set(p.horn);
        if (matByName.mat_hydra_moss) matByName.mat_hydra_moss.color.set(p.moss);
        if (matByName.mat_hydra_iron) matByName.mat_hydra_iron.color.set(p.iron);
        if (matByName.mat_hydra_venom) {
            matByName.mat_hydra_venom.color.set(v);
            setDayEmissive(matByName.mat_hydra_venom, v, 0.32);
            setNightEmissive(matByName.mat_hydra_venom, v, 1.45);
        }
        if (matByName.mat_hydra_rune_decal) {
            setDayEmissive(matByName.mat_hydra_rune_decal, v, 0.22);
            setNightEmissive(matByName.mat_hydra_rune_decal, v, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.94, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('hydra_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Static muscular shoulder & haunch masses blended seamlessly into torso
    for (const [tag, sSlice, rScaleX, rScaleY, rScaleZ] of [
        ['shoulder', sFront, 0.62, 0.72, 0.82],
        ['haunch', sRear, 0.58, 0.70, 0.86]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, scaleX: rScaleX, scaleY: rScaleY, scaleZ: rScaleZ, amp: 0.06, seed: sgn > 0 ? 11 : 29 });
            const muscleMesh = makeMesh(`hydra_${tag}_${side}`, blobGeo, matScales);
            muscleMesh.position.set(sgn * (sSlice.rx * 0.74), sSlice.cy - sSlice.ry * 0.06, sSlice.z);
            bodyPivot.add(muscleMesh);
            blendSeamNormals(muscleMesh, null, torsoMesh, null, 0.10 * S);
        }
    }

    // Ventral countershaded belly scutes strictly inside [-0.76*halfL, +0.76*halfL]
    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const zScute = -L.halfL * 0.72 + u * (L.halfL * 1.44);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteW = sl.rx * 1.32;
        const scuteD = (L.len * 0.115);
        const scuteGeo = makeCurvedPatch(scuteW, scuteD, 0.022 * S, 1.35 / S, 0.15 / S, { segX: 6, segY: 3, oval: 0.25 });
        const scute = makeMesh(`hydra_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.010 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Dorsal osteoderm spines & swamp crest rows (respecting |z - seatZ| > 0.14 * S clearance)
    if (crestTier >= 1) {
        const spineZs = [-0.68, -0.46, -0.28, 0.26, 0.44, 0.62];
        for (let i = 0; i < spineZs.length; i++) {
            const zPos = spineZs[i] * L.halfL;
            if (Math.abs(zPos - L.seatZ) <= 0.15 * S) continue;
            const sl = torsoSpec.evalAtZ(zPos);
            const hSpine = (0.12 + (i % 2 === 0 ? 0.05 : 0.02) + crestTier * 0.025) * S;
            const rBase = 0.042 * S;
            const spineGeo = makeLatheProfile([
                [0, 0], [rBase, 0.01 * S], [rBase * 0.78, hSpine * 0.45], [rBase * 0.32, hSpine * 0.85], [0, hSpine]
            ], 8, [0.75, 1.0, 1.35]);
            const spine = makeMesh(`hydra_dorsal_spine_${i + 1}`, spineGeo, matHorn);
            spine.position.set(0, sl.topY - 0.022 * S, zPos);
            spine.rotation.x = -0.32;
            bodyPivot.add(spine);
        }
    }

    // Glowing lateral venom pustules & moss tufts (crestTier >= 2)
    if (crestTier >= 2) {
        const sacSpots = [
            { z: L.frontZ * 0.72, ang: 1.05, r: 0.058 * S },
            { z: L.seatZ - 0.10 * S, ang: 1.18, r: 0.052 * S },
            { z: L.rearZ * 0.78, ang: 1.08, r: 0.046 * S }
        ];
        for (let i = 0; i < sacSpots.length; i++) {
            const sp = sacSpots[i];
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(sp.z, sgn * sp.ang, -0.010 * S);
                const sacGeo = makeSmoothBlob(sp.r, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.15, amp: 0.08, seed: 30 + i * 7 + (sgn > 0 ? 1 : 2) });
                const sac = makeMesh(`hydra_venom_sac_${side}_${i + 1}`, sacGeo, matVenom);
                sac.position.set(...fr.pos);
                bodyPivot.add(sac);
            }
        }
    }

    // Hero Asymmetry 1: Mossy swamp ruin-stone & glowing shelf-mushroom cluster on right flank
    const asymFrameR = torsoSpec.evalSurfaceFrameAt(L.seatZ + 0.14 * S, -0.78, -0.016 * S);
    const ruinStoneGeo = makeRoundedBox(0.18 * S, 0.10 * S, 0.22 * S, 0.024 * S, 2, 2.3);
    const ruinStone = markNamedPart(makeMesh('hydra_ruin_plate_r', ruinStoneGeo, matMoss));
    ruinStone.position.set(...asymFrameR.pos);
    ruinStone.rotation.set(0.12, -0.18, -0.62);
    bodyPivot.add(ruinStone);
    mountSurfaceDecal('hydra_ruin_rune_decal', ruinStone, matRuneDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (crestTier >= 2) {
        const mushCount = crestTier >= 3 ? 3 : 2;
        for (let m = 0; m < mushCount; m++) {
            const zM = L.seatZ - 0.18 * S - m * 0.14 * S;
            const frM = torsoSpec.evalSurfaceFrameAt(zM, -0.68 - m * 0.12, -0.012 * S);
            const rCap = (0.085 - m * 0.014) * S;
            const capGeo = makeLatheProfile([
                [0, 0], [rCap * 0.26, 0.01 * S], [rCap * 0.96, 0.032 * S], [rCap, 0.055 * S], [rCap * 0.65, 0.085 * S], [0, 0.095 * S]
            ], 10, [1.15, 0.85, 1.0]);
            const cap = makeMesh(`hydra_shelf_shroom_${m + 1}`, capGeo, m === 0 ? matVenom : matMoss);
            cap.position.set(...frM.pos);
            cap.rotation.set(0.08 * (rand() - 0.5), -0.25, -0.45 - m * 0.08);
            bodyPivot.add(cap);
        }
    }

    // Helper inside buildAsset to adorn each hydra head with horns, crests & fangs
    const adornHydraHead = (prefix, headHost, hSpec, isAlpha) => {
        const hornScale = isAlpha ? 1.0 : 0.84;
        const hLen = hSpec.headLen;
        if (crestTier >= 1) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const pRoot = evalCreatureHeadPoint(hSpec, 0.22, sgn * 34, -0.015 * S);
                const pts = [
                    pRoot,
                    [pRoot[0] + sgn * 0.06 * S * hornScale, pRoot[1] + 0.09 * S * hornScale, pRoot[2] - 0.11 * S * hornScale],
                    [pRoot[0] + sgn * 0.11 * S * hornScale, pRoot[1] + 0.17 * S * hornScale, pRoot[2] - 0.23 * S * hornScale]
                ];
                const hornGeo = makeTaperedTube(pts, [0.034 * S * hornScale, 0.022 * S * hornScale, 0.006 * S], 10, 7);
                headHost.add(makeMesh(`${prefix}_horn_${side}`, hornGeo, matHorn));
            }
        }
        if (crestTier >= 2) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const pCheek = evalCreatureHeadPoint(hSpec, 0.30, sgn * 72, -0.010 * S);
                const frillPts = [
                    pCheek,
                    [pCheek[0] + sgn * 0.08 * S * hornScale, pCheek[1] + 0.02 * S, pCheek[2] - 0.10 * S * hornScale],
                    [pCheek[0] + sgn * 0.12 * S * hornScale, pCheek[1] - 0.02 * S, pCheek[2] - 0.17 * S * hornScale]
                ];
                const frillGeo = makeTaperedTube(frillPts, [0.026 * S, 0.034 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
                headHost.add(makeMesh(`${prefix}_frill_${side}`, frillGeo, matVenom));
            }
        }
        if (crestTier >= 3 && isAlpha) {
            const pCrown = evalCreatureHeadPoint(hSpec, 0.34, 0, -0.010 * S);
            const crestGeo = makeConformedHeadArmor(hSpec, { tStart: 0.16, tEnd: 0.78, spanAngleDeg: 68, clearance: 0.012 * S, thickness: 0.018 * S, crestHeight: 0.036 * S });
            headHost.add(makeMesh(`${prefix}_crown_plate`, crestGeo, matHorn));
            const crownGem = makeMesh(`${prefix}_crown_gem`, makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.2 }), matVenom);
            crownGem.position.set(pCrown[0], pCrown[1] + 0.052 * S, pCrown[2] + hLen * 0.05);
            headHost.add(crownGem);
        }
    };

    // Center Alpha Neck & Head (mandatory primary neck_pivot -> head_pivot -> jaw_pivot)
    const alphaHeadSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.024 * S
    };
    const mainNeck = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'hydra_neck_center', pivotName: 'neck_pivot', bonePrefix: 'neck',
        zNeck: L.halfL * 0.82, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.155 * S, rTip: 0.118 * S,
        craniumW: alphaHeadSpec.craniumW, craniumH: alphaHeadSpec.craniumH, boneCount: 3
    });

    // Dorsal neck spines & ventral throat scutes along center neck via evalNeckAt / evalNeckSurfaceAt
    for (let i = 0; i < 4; i++) {
        const u = 0.20 + i * 0.20;
        const nDorsal = mainNeck.evalNeckAt(u, -0.008 * S);
        if (crestTier >= 1) {
            const hSp = (0.085 - i * 0.008) * S;
            const spGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.014 * S, hSp * 0.6], [0, hSp]], 6, [0.7, 1.0, 1.3]);
            const spMesh = makeMesh(`neck_center_spine_${i + 1}`, spGeo, matHorn);
            spMesh.position.set(...nDorsal.localPos);
            spMesh.rotation.x = -0.35;
            nDorsal.bone.add(spMesh);
        }
        const nThroat = mainNeck.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const thGeo = makeRoundedBox(nThroat.radius * 1.15, 0.048 * S, 0.028 * S, 0.010 * S, 1, 2.3);
        const thMesh = makeMesh(`neck_center_throat_${i + 1}`, thGeo, matBelly);
        thMesh.position.set(...nThroat.localPos);
        thMesh.rotation.x = nThroat.rotX;
        nThroat.bone.add(thMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', mainNeck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hydra_head_center', makeCreatureHeadLoft({ ...alphaHeadSpec, tubularSeg: 14, radialSeg: 12 }), matScales));
    headOffset.add(headMesh);
    const alphaFace = buildCreatureFacialFeatures(alphaHeadSpec, headMesh, headPivot, {
        skin: matScales, trim: matHorn, horn: matHorn, teeth: matBelly, gum: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.eye, pupilShape: 'slit',
        browFierceness: 0.85, hasArticulatedJaw: true, jawOpenRatio: 0.24, fangPairs: 2
    });
    adornHydraHead('alpha', headOffset, alphaHeadSpec, true);

    // Flanking Hydra Necks & Heads (headCount 3 = 1 pair; headCount 5 = 2 pairs)
    const sideConfigs = [];
    if (headCount >= 3) {
        sideConfigs.push(
            { tag: 'l', sgn: 1, zFrac: 0.72, xFrac: 0.56, yLift: 0.04, nH: 0.58, nFwd: 0.44, nOut: 0.42, yaw: 0.36, pitch: 0.24, roll: -0.10, scaleMul: 0.86 },
            { tag: 'r', sgn: -1, zFrac: 0.72, xFrac: 0.56, yLift: 0.04, nH: 0.58, nFwd: 0.44, nOut: 0.42, yaw: -0.36, pitch: 0.24, roll: 0.10, scaleMul: 0.86 }
        );
    }
    if (headCount >= 5) {
        sideConfigs.push(
            { tag: 'l2', sgn: 1, zFrac: 0.56, xFrac: 0.76, yLift: -0.02, nH: 0.42, nFwd: 0.36, nOut: 0.68, yaw: 0.68, pitch: 0.28, roll: -0.16, scaleMul: 0.78 },
            { tag: 'r2', sgn: -1, zFrac: 0.56, xFrac: 0.76, yLift: -0.02, nH: 0.42, nFwd: 0.36, nOut: 0.68, yaw: -0.68, pitch: 0.28, roll: 0.16, scaleMul: 0.78 }
        );
    }

    for (const cfg of sideConfigs) {
        const zRoot = L.halfL * cfg.zFrac;
        const sRoot = torsoSpec.evalAtZ(zRoot);
        const pivotPos = [cfg.sgn * sRoot.rx * cfg.xFrac, sRoot.cy + sRoot.ry * 0.26 + cfg.yLift * S, zRoot];
        const sideNeckPivot = markNamedPart(makeBonePivot(`neck_${cfg.tag}_pivot`, bodyPivot, pivotPos, {
            role: 'hydra_side_neck', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 28], y: [-40, 40], z: [-22, 22] }
        }));
        const nPts = [
            [-cfg.sgn * 0.05 * S, -0.04 * S, -0.08 * S],
            [cfg.sgn * cfg.nOut * 0.48 * S, cfg.nH * 0.46 * S, cfg.nFwd * 0.26 * S],
            [cfg.sgn * cfg.nOut * 0.88 * S, cfg.nH * 0.88 * S, cfg.nFwd * 0.74 * S],
            [cfg.sgn * cfg.nOut * S, cfg.nH * S, cfg.nFwd * S]
        ];
        const sideNeckRig = makeSkinnedTube(`hydra_neck_${cfg.tag}`, nPts, [
            0.165 * S * cfg.scaleMul, 0.135 * S * cfg.scaleMul, 0.112 * S * cfg.scaleMul, 0.102 * S * cfg.scaleMul
        ], matScales, {
            boneCount: 2, bonePrefix: `neck_${cfg.tag}`, parent: sideNeckPivot, pinRoot: true,
            tubularSeg: 12, radialSeg: 8, normalHint: [0, 1, 0]
        });
        for (const b of sideNeckRig.bones.slice(1)) {
            registerJoint(b, { role: 'hydra_side_neck_seg', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
        }

        const sideHeadPivot = markNamedPart(makeBonePivot(`head_${cfg.tag}_pivot`, sideNeckRig.tipBone, [0, 0, 0], {
            role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-45, 45], z: [-20, 20] }
        }));
        const sideHeadOffset = makeBoneOffset(sideHeadPivot, `head_${cfg.tag}_offset`, [cfg.pitch, cfg.yaw, cfg.roll], [0, 0, 0], { isPreview: false });
        const sHeadSpec = {
            headProfile: 'draconic',
            headLen: L.headLen * cfg.scaleMul,
            craniumW: L.craniumW * cfg.scaleMul,
            craniumH: L.craniumH * cfg.scaleMul,
            snoutW: L.snoutW * cfg.scaleMul,
            snoutH: L.snoutH * cfg.scaleMul,
            snoutDrop: 0.024 * S * cfg.scaleMul,
            browRidge: 0.026 * S * cfg.scaleMul
        };
        const sHeadMesh = markNamedPart(makeMesh(`hydra_head_${cfg.tag}`, makeCreatureHeadLoft({ ...sHeadSpec, tubularSeg: 12, radialSeg: 10 }), matScales));
        sideHeadOffset.add(sHeadMesh);
        buildCreatureFacialFeatures(sHeadSpec, sHeadMesh, sideHeadPivot, {
            skin: matScales, trim: matHorn, horn: matHorn, teeth: matBelly, gum: matHorn
        }, {
            faceHost: sideHeadOffset, archetypeRole: 'draconic', irisColor: pal.eye, pupilShape: 'slit',
            browFierceness: 0.80, hasArticulatedJaw: false, fangPairs: 1
        });
        adornHydraHead(`head_${cfg.tag}`, sideHeadOffset, sHeadSpec, false);

        if (cfg.tag === 'l' || cfg.tag === 'r') {
            addSocket(`mouth_fx_${cfg.tag}`, sideHeadOffset, [0, -0.04 * S * cfg.scaleMul, sHeadSpec.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
        }
    }

    // 4 Heavy Digitigrade Quadruped Legs (+X sign law, all 4 clawed feet planted on y = 0)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.08 * S;
    let rearLegLen = L.hipY - 0.08 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const footClearY = 0.065 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.145 : 0.155) * S,
                rJoint: 0.095 * S,
                rEnd: 0.072 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            // Hero Asymmetry 2: Broken iron dungeon shackle + chain links on front-left ankle
            if (isFront && side === 'l' && crestTier >= 1) {
                const rCuff = 0.092 * S;
                const cuffGeo = new THREE.TorusGeometry(rCuff, 0.022 * S, 8, 16);
                const cuff = markNamedPart(makeMesh('hydra_shackle_fl', cuffGeo, matIron));
                cuff.position.set(0, -totalDrop * 0.08, 0);
                cuff.rotation.x = Math.PI * 0.5;
                leg.ankleBone.add(cuff);
                for (let c = 0; c < 2; c++) {
                    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 6, 12);
                    const link = makeMesh(`hydra_chain_link_${c + 1}`, linkGeo, matIron);
                    link.position.set(rCuff + 0.024 * S + c * 0.044 * S, -totalDrop * 0.08 - c * 0.028 * S, 0.01 * S);
                    link.rotation.set(c === 0 ? 0.3 : 1.2, 0.4, 0.2);
                    leg.ankleBone.add(link);
                }
            }
        }
    }

    // Thick amphibious swamp tail + dorsal fin ridge + barbed venom spade on tipBone
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'hydra_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.10 * S, -L.tailLen * 0.34],
            [0.06 * S, -0.18 * S, -L.tailLen * 0.70],
            [0.10 * S, -0.06 * S, -L.tailLen]
        ],
        radii: [0.22 * S, 0.15 * S, 0.088 * S, 0.042 * S],
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 16, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-38, 38] } });
    }
    const tailTipGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0.05 * S], [0.095 * S, 0.14 * S], [0.045 * S, 0.24 * S], [0, 0.30 * S]
    ], 8, [0.42, 1.0, 1.25]);
    const tailSpade = makeMesh('hydra_tail_spade', tailTipGeo, crestTier >= 2 ? matVenom : matHorn);
    tailSpade.position.set(0, 0, 0);
    tailSpade.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(tailSpade);

    // Aquatic dorsal fin membrane at rear rump bridging into tail
    buildCreatureFin('hydra_rump_fin', torsoSpec, matMoss, {
        scale: S, placement: 'dorsal', zStart: -L.halfL * 0.76, zEnd: -L.halfL * 0.26,
        finSpan: 0.16 * S, sweepBack: 0.12 * S, thickness: 0.024 * S, embed: 0.022 * S,
        rayCount: 4, rayMat: matHorn, parent: bodyPivot
    });

    // Standard Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, L.headLen * 0.12], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (alphaFace && alphaFace.jawPivot) ? alphaFace.jawPivot : headOffset;
    const mouthPos = (alphaFace && alphaFace.jawMouthAnchorLocal) ? alphaFace.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders (3 primitives)
    addAutoCollider(torsoMesh, { name: 'col_hydra_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hydra_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_hydra_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z' });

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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}