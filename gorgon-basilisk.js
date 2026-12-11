// Asset: gorgon_basilisk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythical quadruped Gorgon basilisk with articulated scalloped frilled collar, draconic jaw, and osteoderm crest.
// Rig: quadruped_creature (hybrid_skinned) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'gorgon_basilisk',
    name: 'Gorgon Basilisk with Frilled Collar',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['enemy_creature', 'boss_monster', 'equippable_sockets'],
    sceneTags: ['basilisk', 'gorgon', 'reptile', 'frilled_lizard', 'fantasy', 'monster', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_gorgon', options: ['jade_gorgon', 'obsidian_petrifier', 'sandstone_viper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.80, step: 0.08 },
        frillSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.30, step: 0.10 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade Gorgon Basilisk',
            values: { colorway: 'jade_gorgon', accentColor: '', bodyLength: 1.56, frillSpread: 1.0, crestTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Hatchling',
            values: { colorway: 'sandstone_viper', accentColor: '', bodyLength: 1.36, frillSpread: 0.70, crestTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apex Gorgon Sovereign',
            values: { colorway: 'jade_gorgon', accentColor: '', bodyLength: 1.80, frillSpread: 1.30, crestTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Petrifying Night Stalker',
            values: { colorway: 'obsidian_petrifier', accentColor: '#00E5FF', bodyLength: 1.60, frillSpread: 1.10, crestTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dune Frilled Viper',
            values: { colorway: 'sandstone_viper', accentColor: '#FF9E2C', bodyLength: 1.64, frillSpread: 1.20, crestTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['petrified_ruin_pillar', 'swamp_venom_shrine', 'gorgon_scale_buckler', 'basilisk_fang_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_gorgon', 'obsidian_petrifier', 'sandstone_viper'], 'jade_gorgon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.80, 1.56);
    const frillSpread = clamp(options.frillSpread, 0.70, 1.30, 1.0);
    const crestTier = clampInt(options.crestTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, frillSpread, crestTier, nightMode, scale: S });

    const PALETTES = {
        jade_gorgon: {
            scale: '#2B6E53', belly: '#C9C093', frill: '#B83A3B',
            horn: '#D4C7A6', stone: '#68737A', bronze: '#B88A44', glow: '#D8FF3B'
        },
        obsidian_petrifier: {
            scale: '#2D3440', belly: '#757E8F', frill: '#69348C',
            horn: '#B9C0CC', stone: '#4B525E', bronze: '#8C9AB0', glow: '#00E5FF'
        },
        sandstone_viper: {
            scale: '#9B6538', belly: '#E2C99A', frill: '#2B7D7B',
            horn: '#DECDB0', stone: '#8A7E6E', bronze: '#C9923E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_gorgon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.27 * S,
        hipY: 0.62 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        neckH: 0.34 * S,
        neckFwd: 0.36 * S,
        headLen: 0.44 * S,
        craniumW: 0.23 * S,
        craniumH: 0.19 * S,
        snoutW: 0.13 * S,
        snoutH: 0.11 * S,
        frillSpan: (0.28 + crestTier * 0.045) * frillSpread * S,
        frillHeight: (0.34 + crestTier * 0.04) * frillSpread * S,
        tailLen: bodyLength * 0.72 * S
    });

    const matScale = makeMat('mat_basilisk_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.48, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_basilisk_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matFrill = makeMat('mat_basilisk_frill', 'cloth_accent', {
        color: pal.frill, roughness: 0.52, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_basilisk_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone'
    });
    const matStone = makeMat('mat_basilisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matBronze = makeMat('mat_basilisk_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_basilisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalEyeSpot = makeCanvasDecal('mat_frill_eyespot', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1E1A22';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.horn;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.54, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#141218';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.14, rOuter * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_gorgon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_basilisk_scale) matByName.mat_basilisk_scale.color.set(p.scale);
        if (matByName.mat_basilisk_belly) matByName.mat_basilisk_belly.color.set(p.belly);
        if (matByName.mat_basilisk_frill) matByName.mat_basilisk_frill.color.set(p.frill);
        if (matByName.mat_basilisk_horn) matByName.mat_basilisk_horn.color.set(p.horn);
        if (matByName.mat_basilisk_stone) matByName.mat_basilisk_stone.color.set(p.stone);
        if (matByName.mat_basilisk_bronze) matByName.mat_basilisk_bronze.color.set(p.bronze);
        if (matByName.mat_basilisk_glow) {
            matByName.mat_basilisk_glow.color.set(g);
            setDayEmissive(matByName.mat_basilisk_glow, g, 0.24);
            setNightEmissive(matByName.mat_basilisk_glow, g, 1.45);
        }
        if (matByName.mat_frill_eyespot) {
            setDayEmissive(matByName.mat_frill_eyespot, g, 0.18);
            setNightEmissive(matByName.mat_frill_eyespot, g, 1.15);
        }
    });

    // ---- Primary Torso & Root Pivot ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-16, 16] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.92, 0.05 * S, {
        dorsalRidge: 0.09,
        sternalKeel: 0.05,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('basilisk_torso', torsoSpec.makeTorsoGeo(), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula & haunch transition masses
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.82, scaleY: 1.05, scaleZ: 1.18, seed: side === 'l' ? 11 : 17 });
        const scap = makeMesh(`basilisk_scapula_${side}`, scapGeo, matScale);
        scap.position.set(sgn * (sFront.rx * 0.68), sFront.cy - 0.01 * S, L.frontZ);
        bodyPivot.add(scap);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.84, scaleY: 1.08, scaleZ: 1.24, seed: side === 'l' ? 23 : 29 });
        const haunch = makeMesh(`basilisk_haunch_${side}`, haunchGeo, matScale);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.01 * S, L.rearZ);
        bodyPivot.add(haunch);
        haunchGeo.dispose();
    }

    // Ventral countershaded belly scutes (strictly inside [-0.72*halfL, +0.72*halfL])
    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const t = i / (scuteCount - 1);
        const zPos = L.halfL * (-0.70 + t * 1.40);
        const sl = torsoSpec.evalAtZ(zPos);
        const patchW = sl.rx * 1.26;
        const patchH = (L.len * 0.68) / scuteCount * 1.12;
        const scuteGeo = makeCurvedPatch(patchW, patchH, 0.016 * S, 1.8 / Math.max(0.2, sl.rx), 0.12, { segX: 6, segY: 3, oval: 0.25 });
        const scute = makeMesh(`belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.010 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Dorsal osteoderm spine plates (strictly respecting rider_seat clearance |z - saddleZ| <= 0.14*S)
    if (crestTier >= 1) {
        const spineZs = [-0.74, -0.54, -0.34, 0.34, 0.54, 0.72];
        for (let i = 0; i < spineZs.length; i++) {
            const zVal = L.halfL * spineZs[i];
            if (Math.abs(zVal - L.saddleZ) <= 0.14 * S) continue;
            const pt = torsoSpec.evalSurfaceAt(zVal, 0, -0.012 * S);
            const hSpike = (0.075 + (crestTier >= 3 ? 0.032 : 0.012) * (i % 2 === 0 ? 1.15 : 0.85)) * S;
            const spikePts = [
                [0, 0, 0],
                [0, hSpike * 0.58, -0.018 * S],
                [0, hSpike, -0.052 * S]
            ];
            const spikeGeo = makeTaperedTube(spikePts, [0.028 * S, 0.018 * S, 0.005 * S], 6, 6, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] });
            const spike = makeMesh(`dorsal_osteoderm_${i}`, spikeGeo, matHorn);
            spike.position.set(...pt);
            spike.rotation.z = (rand() - 0.5) * 0.06;
            bodyPivot.add(spike);
            spikeGeo.dispose();

            if (crestTier >= 2) {
                for (const side of ['l', 'r']) {
                    const sgn = side === 'l' ? 1 : -1;
                    const flankFrame = torsoSpec.evalSurfaceFrameAt(zVal, sgn * 0.52, -0.006 * S);
                    const studGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.055 * S, 0.008 * S, 1, 2.4);
                    const stud = makeMesh(`dorsal_stud_${i}_${side}`, studGeo, i % 2 === 0 ? matBronze : matStone);
                    stud.position.set(...flankFrame.pos);
                    stud.rotation.set(...flankFrame.rotLongitudinal);
                    bodyPivot.add(stud);
                    studGeo.dispose();
                }
            }
        }
    }

    // Hero Asymmetry: Left-flank petrified mineral crust cluster (crestTier >= 2)
    if (crestTier >= 2) {
        const crustSpecs = [
            { z: L.saddleZ - 0.14 * S, ang: 1.18, r: 0.058 * S, mat: matStone },
            { z: L.saddleZ - 0.24 * S, ang: 1.05, r: 0.044 * S, mat: matStone },
            { z: L.saddleZ - 0.05 * S, ang: 1.28, r: 0.036 * S, mat: matBronze }
        ];
        for (let i = 0; i < crustSpecs.length; i++) {
            const c = crustSpecs[i];
            const frame = torsoSpec.evalSurfaceFrameAt(c.z, c.ang, -0.014 * S);
            const rockGeo = makeSmoothBlob(c.r, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.28, seed: 41 + i * 7 });
            const rock = makeMesh(`flank_petrified_crust_${i}`, rockGeo, c.mat);
            rock.position.set(...frame.pos);
            rock.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2] + (rand() - 0.5) * 0.12);
            bodyPivot.add(rock);
            rockGeo.dispose();
        }
    }

    // ---- Skinned Neck & Craniofacial Head ----
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.024 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.12
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S,
        name: 'basilisk_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.155 * S,
        rMid: 0.128 * S,
        rTip: 0.106 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });
    for (let i = 0; i < neckRes.bones.length; i++) {
        if (i === 0) continue;
        registerJoint(neckRes.bones[i], {
            role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 24], y: [-30, 30], z: [-15, 15] }
        });
    }

    // Ventral throat scutes & dorsal neck ridge via neckRes evaluators
    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const throat = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const plateGeo = makeRoundedBox(throat.radius * 1.18, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.3);
        const plate = makeMesh(`neck_throat_scute_${i}`, plateGeo, matBelly);
        plate.position.set(...throat.localPos);
        plate.rotation.x = throat.rotX;
        throat.bone.add(plate);
        plateGeo.dispose();

        if (crestTier >= 1) {
            const dorsal = neckRes.evalNeckAt(u, 0.006 * S);
            const nSpikeGeo = makeTaperedTube([[0, 0, 0], [0, 0.055 * S, -0.032 * S]], [0.020 * S, 0.004 * S], 5, 6);
            const nSpike = makeMesh(`neck_dorsal_spike_${i}`, nSpikeGeo, matHorn);
            nSpike.position.set(...dorsal.localPos);
            dorsal.bone.add(nSpike);
            nSpikeGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('basilisk_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matScale, trim: matStone, horn: matHorn, teeth: matHorn },
        {
            faceHost: headOffset,
            archetypeRole: 'draconic',
            irisColor: glowHex,
            pupilShape: 'slit',
            browFierceness: 0.86,
            hasArticulatedJaw: true,
            fangPairs: 2
        }
    );

    // Swept Gorgon crown horns (asymmetric battle-chipped right horn at crestTier >= 2)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r' && crestTier >= 2;
        const hornScale = (0.78 + crestTier * 0.14) * frillSpread;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.014 * S);
        const hLen = (isChipped ? 0.145 : 0.225) * hornScale * S;
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.048 * hornScale * S, 0.062 * hornScale * S, -hLen * 0.45],
            [sgn * 0.088 * hornScale * S, (isChipped ? 0.082 : 0.118) * hornScale * S, -hLen]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.028 * S, 0.018 * S, (isChipped ? 0.012 : 0.004) * S], 8, 8);
        const hornMesh = markNamedPart(makeMesh(`basilisk_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(...rootPt);
        headOffset.add(hornMesh);
        hornGeo.dispose();

        if (isChipped) {
            const bandGeo = makeRoundedBox(0.038 * S, 0.038 * S, 0.026 * S, 0.008 * S, 1, 2.4);
            const band = makeMesh('basilisk_horn_scar_band', bandGeo, matBronze);
            band.position.set(
                rootPt[0] + sgn * 0.045 * hornScale * S,
                rootPt[1] + 0.058 * hornScale * S,
                rootPt[2] - hLen * 0.44
            );
            band.rotation.set(0.35, -sgn * 0.35, 0);
            headOffset.add(band);
            bandGeo.dispose();
        }
    }

    // Apex brow chamfron & forehead petrifying gem
    if (crestTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.12, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 70, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('basilisk_brow_chamfron', chamfronGeo, matBronze)));
        chamfronGeo.dispose();
    }
    const gemNormalOffset = crestTier >= 3 ? 0.052 * S : 0.010 * S;
    const gemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, gemNormalOffset);
    const browGemGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.044 * S, 0.009 * S, 1, 2.4);
    const browGem = makeMesh('basilisk_brow_gem', browGemGeo, matGlow);
    browGem.position.set(...gemPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // ---- Articulated Scalloped Frilled Collar (Left & Right Fan Pivots) ----
    const ribCount = crestTier === 0 ? 4 : (crestTier === 1 ? 5 : 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const frillPivot = markNamedPart(makeBonePivot(`frill_${side}_pivot`, headOffset, [sgn * 0.075 * S, 0.008 * S, -0.022 * S], {
            role: 'frill_flare', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: sgn > 0 ? [-28, 22] : [-22, 28], z: [-18, 18] }
        }));
        const flareYaw = sgn * (-0.34 + (crestTier === 0 ? -0.26 : 0.0));
        const frillOffset = makeBoneOffset(frillPivot, `frill_${side}_offset`, [0.06, flareYaw, sgn * 0.08], [0, 0, 0], { isPreview: false });

        // Build scalloped fan outline in local XY plane (extruded along Z for watertight 3D thickness)
        const fanPts = [[0, -L.frillHeight * 0.38]];
        const fanArcSteps = ribCount * 2;
        for (let k = 0; k <= fanArcSteps; k++) {
            const frac = k / fanArcSteps;
            const ang = (-0.62 + frac * 1.48) * Math.PI * 0.5;
            const isTip = k % 2 === 0;
            const rRad = L.frillSpan * (isTip ? 1.0 : 0.84) * (0.86 + 0.16 * Math.sin(frac * Math.PI));
            fanPts.push([sgn * Math.max(0.015 * S, Math.cos(ang) * rRad), Math.sin(ang) * L.frillHeight * 0.56]);
        }
        fanPts.push([0, L.frillHeight * 0.42]);
        if (sgn < 0) fanPts.reverse();

        const membraneGeo = makeBeveledExtrude(fanPts, 0.018 * S, 0.005 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S
        });
        const membraneMesh = markNamedPart(makeMesh(`frill_membrane_${side}`, membraneGeo, matFrill));
        frillOffset.add(membraneMesh);
        membraneGeo.dispose();

        // Mount circular Gorgon threat eye-spot decal on front face of each frill
        if (crestTier >= 1) {
            const spotSize = Math.min(L.frillSpan, L.frillHeight) * 0.42;
            mountSurfaceDecal(`frill_eyespot_${side}`, membraneMesh, decalEyeSpot, [spotSize, spotSize], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0048,
                offsetUV: [sgn * 0.02 * S, 0.015 * S], parent: frillOffset
            });
        }

        // Radiating ossified horn ribs & tip spines framing the frill
        for (let r = 0; r < ribCount; r++) {
            const frac = r / Math.max(1, ribCount - 1);
            const ang = (-0.56 + frac * 1.38) * Math.PI * 0.5;
            const ribLen = L.frillSpan * (0.90 + 0.14 * Math.sin(frac * Math.PI));
            const tipExtend = crestTier >= 2 ? 0.055 * S : 0.022 * S;
            const xEnd = sgn * Math.cos(ang) * (ribLen + tipExtend);
            const yEnd = Math.sin(ang) * L.frillHeight * 0.56 * (1 + tipExtend / Math.max(0.1, ribLen));
            const ribPts = [
                [-sgn * 0.012 * S, yEnd * 0.18, 0.0],
                [xEnd * 0.55, yEnd * 0.58, 0.012 * S],
                [xEnd, yEnd, -0.010 * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.011 * S, 0.004 * S], 6, 6);
            const ribMesh = makeMesh(`frill_rib_${side}_${r}`, ribGeo, matHorn);
            frillOffset.add(ribMesh);
            ribGeo.dispose();
        }

        // Lower secondary venom-gland lappet at crestTier >= 3
        if (crestTier >= 3) {
            const glandGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.72, seed: side === 'l' ? 71 : 79 });
            const gland = makeMesh(`frill_venom_gland_${side}`, glandGeo, matGlow);
            gland.position.set(sgn * L.frillSpan * 0.36, -L.frillHeight * 0.24, 0.014 * S);
            frillOffset.add(gland);
            glandGeo.dispose();
        }
    }

    // ---- Quadruped Digitigrade Legs (+X Rotation Sign Law) ----
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.045 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.105) * S,
                rJoint: 0.068 * S,
                rEnd: 0.050 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScale, claw: matHorn, pad: matBelly
            }, { scale: S * 1.06 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (crestTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const cuff = makeMesh(`leg_osteoderm_${prefix}${side}`, cuffGeo, isFront ? matStone : matHorn);
                leg.lowerAttachFrame.add(cuff);
                cuffGeo.dispose();
            }
        }
    }

    // ---- Serpentine Skinned Tail & Venomous Tip ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S,
        style: 'terrestrial',
        name: 'basilisk_tail',
        points: [
            [0, 0, 0],
            [0.03 * S, -0.06 * S, -L.tailLen * 0.34],
            [0.10 * S, -0.10 * S, -L.tailLen * 0.68],
            [0.18 * S, -0.02 * S, -L.tailLen]
        ],
        radii: [0.112 * S, 0.082 * S, 0.050 * S, 0.024 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-42, 42] }
        });
    }

    if (crestTier >= 1) {
        const spadePts = [
            [0, 0], [0.048 * S, -0.045 * S], [0.032 * S, -0.135 * S], [0, -0.195 * S],
            [-0.032 * S, -0.135 * S], [-0.048 * S, -0.045 * S]
        ];
        const spadeGeo = makeBeveledExtrude(spadePts, 0.022 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
        const spade = makeMesh('tail_spade_blade', spadeGeo, matHorn);
        spade.position.set(0, 0, 0.015 * S);
        tailRes.tipBone.add(spade);
        spadeGeo.dispose();

        if (crestTier >= 3) {
            const stingerGeo = makeTaperedTube([[0, 0, -0.04 * S], [0, 0.028 * S, -0.22 * S]], [0.016 * S, 0.004 * S], 6, 6);
            const stinger = makeMesh('tail_venom_stinger', stingerGeo, matGlow);
            tailRes.tipBone.add(stinger);
            stingerGeo.dispose();
        }
    }

    // ---- Standard Sockets & Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.026 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.03 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_basilisk_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_basilisk_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.045 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.045 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.045 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}