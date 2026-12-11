// Asset: armored_spinosaurus_alpha | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature
// Iconic dorsal sail, crocodilian-theropod skull, aquatic paddle tail, tiered war-barding

export const meta = {
    id: 'armored_spinosaurus_alpha',
    name: 'Armored Spinosaurus Alpha',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'boss_creature'],
    sceneTags: ['dinosaur', 'spinosaurus', 'armored', 'alpha', 'mount', 'prehistoric'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'swamp_emerald', options: ['swamp_emerald', 'obsidian_magma', 'river_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.05 },
        sailScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Swamp Alpha', values: { colorway: 'swamp_emerald', accentColor: '', bodyLength: 1.95, sailScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Juvenile', values: { colorway: 'river_cobalt', accentColor: '', bodyLength: 1.65, sailScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign War-Spino', values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', bodyLength: 2.25, sailScale: 1.30, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Apex Night Stalker', values: { colorway: 'obsidian_magma', accentColor: '#00E5FF', bodyLength: 2.00, sailScale: 1.10, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'River Scout Mount', values: { colorway: 'river_cobalt', accentColor: '#FF9E2C', bodyLength: 2.10, sailScale: 1.20, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dino_rider_paladin', 'bone_war_lance', 'prehistoric_swamp_arch', 'amber_fossil_relic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['swamp_emerald', 'obsidian_magma', 'river_cobalt'], 'swamp_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.65, 2.25, 1.95);
    const sailScale = clamp(options.sailScale, 0.75, 1.30, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, sailScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        swamp_emerald: {
            scale: '#2E5B46', belly: '#C9B88B', sail: '#8B3E2F', bone: '#E6DCC3',
            leather: '#5A3A22', armor: '#434C57', brass: '#D4A24C', scar: '#6D4347', core: '#FF9E2C'
        },
        obsidian_magma: {
            scale: '#2B2E36', belly: '#6E5A4E', sail: '#9E3424', bone: '#D6C8B0',
            leather: '#3E281F', armor: '#343A44', brass: '#D9943B', scar: '#7B3C3C', core: '#FF5E1A'
        },
        river_cobalt: {
            scale: '#2A4E6E', belly: '#C5D1C8', sail: '#B55B34', bone: '#ECE5D5',
            leather: '#5E4028', armor: '#546170', brass: '#D8AD54', scar: '#694A54', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.swamp_emerald;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.40 * S,
        chestRy: 0.44 * S,
        hipY: 1.04 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: bodyLength * 0.23 * S,
        sailZStart: -bodyLength * 0.37 * S,
        sailZEnd: bodyLength * 0.11 * S,
        sailMaxH: 0.72 * sailScale * S,
        sailThick: 0.052 * S,
        neckH: 0.54 * S,
        neckFwd: 0.44 * S,
        headLen: 0.78 * S,
        tailLen: 1.52 * S,
        footClearY: 0.08 * S
    });

    const matScale = makeMat('mat_spino_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.56, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_spino_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matSail = makeMat('mat_spino_sail', 'cloth_accent', {
        color: pal.sail, roughness: 0.66, metalness: 0.02, microKind: 'leather'
    });
    const matBone = makeMat('mat_spino_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_spino_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_spino_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_spino_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matScar = makeMat('mat_spino_scar', 'organic_skin', {
        color: pal.scar, roughness: 0.62, metalness: 0.02
    });
    const matCore = makeMat('mat_spino_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSailDecal = makeCanvasDecal('mat_spino_sail_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        for (let i = 0; i < 3; i++) {
            const y = h * (0.28 + i * 0.22);
            ctx.beginPath();
            ctx.moveTo(w * 0.12, y + 18);
            ctx.quadraticCurveTo(w * 0.50, y - 26, w * 0.88, y + 14);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.44, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = 6;
        ctx.stroke();
    }, { size: 256, roughness: 0.58, metalness: 0.08, transparent: true });

    const matShieldDecal = makeCanvasDecal('mat_spino_shield_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        for (let k = -1; k <= 1; k++) {
            ctx.save();
            ctx.translate(w * 0.5 + k * w * 0.14, h * 0.5);
            ctx.rotate(k * 0.14);
            ctx.beginPath();
            ctx.moveTo(0, -h * 0.26);
            ctx.quadraticCurveTo(w * 0.055, 0, 0, h * 0.24);
            ctx.quadraticCurveTo(-w * 0.04, 0, 0, -h * 0.26);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.bone;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALPHA', w * 0.5, h * 0.84, w * 0.62);
    }, { size: 256, roughness: 0.42, metalness: 0.24, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.swamp_emerald;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_spino_scale) matByName.mat_spino_scale.color.set(p.scale);
        if (matByName.mat_spino_belly) matByName.mat_spino_belly.color.set(p.belly);
        if (matByName.mat_spino_sail) matByName.mat_spino_sail.color.set(p.sail);
        if (matByName.mat_spino_armor) matByName.mat_spino_armor.color.set(p.armor);
        if (matByName.mat_spino_brass) matByName.mat_spino_brass.color.set(p.brass);
        if (matByName.mat_spino_core) {
            matByName.mat_spino_core.color.set(c);
            setDayEmissive(matByName.mat_spino_core, c, 0.25);
            setNightEmissive(matByName.mat_spino_core, c, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.22 }
    });
    const torsoMesh = markNamedPart(makeMesh('spino_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly scutes strictly within [-0.76*halfL, +0.76*halfL]
    for (let i = 0; i < 6; i++) {
        const u = -0.74 + (i / 5) * 1.48;
        const zS = u * L.halfL;
        const sl = torsoSpec.evalAtZ(zS);
        const scute = makeMesh(
            `belly_scute_${i}`,
            makeCurvedPatch(sl.rx * 1.28, L.len * 0.15, 0.022 * S, 1.35 / S, 0.22 / S, { segX: 6, segY: 3, oval: 0.32 }),
            matBelly
        );
        scute.position.set(0, sl.botY + 0.012 * S, zS);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Static muscular scapula & haunch transition masses blended into torso
    for (const [tag, sl, zPos, sx, sy, sz] of [
        ['scapula', sFront, L.frontZ, 0.22 * S, 0.25 * S, 0.28 * S],
        ['haunch', sRear, L.rearZ, 0.25 * S, 0.30 * S, 0.34 * S]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mBlob = makeMesh(
                `spino_${tag}_${side}`,
                makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sgn > 0 ? 11 : 17 }),
                matScale
            );
            mBlob.position.set(sgn * (sl.rx * 0.72), sl.cy - sl.ry * 0.14, zPos);
            bodyPivot.add(mBlob);
            mBlob.updateMatrixWorld(true);
            torsoMesh.updateMatrixWorld(true);
            blendSeamNormals(mBlob, mBlob.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);
        }
    }

    // Iconic Spinosaurus Dorsal Sail (strictly aft of riderSeatZ by > 0.20*S)
    const sailPts = [];
    const sailSteps = 10;
    const zSpan = L.sailZEnd - L.sailZStart;
    for (let i = 0; i <= sailSteps; i++) {
        const t = i / sailSteps;
        const z = L.sailZStart + t * zSpan;
        const sl = torsoSpec.evalAtZ(z);
        const arch = Math.sin(t * Math.PI);
        const h = (0.18 * S + L.sailMaxH * Math.pow(arch, 0.72)) * (0.94 + 0.08 * Math.sin(t * Math.PI * 5));
        sailPts.push([z, sl.topY + h]);
    }
    for (let i = sailSteps; i >= 0; i--) {
        const t = i / sailSteps;
        const z = L.sailZStart + t * zSpan;
        const sl = torsoSpec.evalAtZ(z);
        sailPts.push([z, sl.topY - 0.08 * S]);
    }
    const sailMesh = markNamedPart(makeMesh(
        'spino_dorsal_sail',
        makeBeveledExtrude(sailPts, L.sailThick, 0.012 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }),
        matSail
    ));
    bodyPivot.add(sailMesh);

    mountSurfaceDecal('sail_mark_l', sailMesh, matSailDecal, [zSpan * 0.64, L.sailMaxH * 0.64], {
        face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });
    mountSurfaceDecal('sail_mark_r', sailMesh, matSailDecal, [zSpan * 0.64, L.sailMaxH * 0.64], {
        face: '-x', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });

    // 7 Sculpted Neural Spine Ribs framing the sail
    const spineCount = 7;
    for (let i = 0; i < spineCount; i++) {
        const t = 0.08 + (i / (spineCount - 1)) * 0.84;
        const z = L.sailZStart + t * zSpan;
        const sl = torsoSpec.evalAtZ(z);
        const arch = Math.sin(t * Math.PI);
        const topH = 0.20 * S + L.sailMaxH * Math.pow(arch, 0.72) + 0.045 * S;
        const sweepZ = (t - 0.5) * 0.08 * S;
        const rBase = 0.032 * S;
        const spine = makeMesh(
            `sail_spine_${i}`,
            makeTaperedTube(
                [[0, sl.topY - 0.06 * S, z], [0, sl.topY + topH * 0.55, z + sweepZ * 0.5], [0, sl.topY + topH, z + sweepZ]],
                [rBase, rBase * 0.74, rBase * 0.34],
                8, 6
            ),
            matBone
        );
        bodyPivot.add(spine);

        if (armorTier >= 3) {
            const cap = makeMesh(
                `sail_spine_cap_${i}`,
                makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.018 * S, 0.06 * S], [0, 0.11 * S]], 6),
                matBrass
            );
            cap.position.set(0, sl.topY + topH - 0.03 * S, z + sweepZ);
            bodyPivot.add(cap);
        }
    }

    // Neck & Elongated Crocodilian-Theropod Skull
    const headSpec = {
        headProfile: 'theropod',
        headLen: L.headLen,
        craniumW: 0.30 * S,
        craniumH: 0.27 * S,
        snoutW: 0.145 * S,
        snoutH: 0.15 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.18,
        cheekboneFlare: 0.15
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'spino_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.23 * S, rMid: 0.18 * S, rTip: 0.135 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck osteoderms & ventral throat scutes (strictly via evalNeckAt / evalNeckSurfaceAt)
    for (const [idx, u] of [0.24, 0.50, 0.74].entries()) {
        const dInfo = neckRes.evalNeckAt(u, 0.01 * S);
        const ridge = makeMesh(
            `neck_ridge_${idx}`,
            makeRoundedBox(0.055 * S, 0.08 * S, 0.11 * S, 0.018 * S, 1, 2.3, 0.72),
            matBone
        );
        ridge.position.set(...dInfo.localPos);
        ridge.rotation.x = -0.35;
        dInfo.bone.add(ridge);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const plate = makeMesh(
            `throat_plate_${idx}`,
            makeRoundedBox(0.14 * S, 0.035 * S, 0.10 * S, 0.012 * S, 1, 2.4),
            armorTier >= 2 ? matArmor : matBelly
        );
        plate.position.set(...vInfo.localPos);
        plate.rotation.x = vInfo.rotX;
        vInfo.bone.add(plate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('spino_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matScale, primary: matScale, trim: matBone, horn: matBone, teeth: matBone },
        {
            faceHost: headOffset, archetypeRole: 'theropod', irisColor: coreHex,
            pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.18,
            fangPairs: 5, attachCorrectives: true
        }
    );

    // Signature Spinosaurus Nasal Head Crest
    const crestRootA = evalCreatureHeadPoint(headSpec, 0.26, 0, -0.015 * S);
    const crestRootB = evalCreatureHeadPoint(headSpec, 0.62, 0, -0.015 * S);
    const nasalCrestPts = [
        [crestRootA[2], crestRootA[1]],
        [crestRootA[2] + 0.06 * S, crestRootA[1] + 0.11 * S * sailScale],
        [(crestRootA[2] + crestRootB[2]) * 0.5, crestRootA[1] + 0.095 * S * sailScale],
        [crestRootB[2], crestRootB[1] + 0.045 * S],
        [crestRootB[2], crestRootB[1]]
    ];
    headOffset.add(makeMesh(
        'spino_nasal_crest',
        makeBeveledExtrude(nasalCrestPts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }),
        matBone
    ));

    // Hero Asymmetric Accent #1: 3-slash battle scar across right snout (-X)
    for (let s = 0; s < 3; s++) {
        const pt = evalCreatureHeadPoint(headSpec, 0.42 + s * 0.09, -56, 0.006 * S);
        const scar = makeMesh(`snout_scar_${s}`, makeRoundedBox(0.014 * S, 0.075 * S, 0.016 * S, 0.005 * S, 1, 2.3), matScar);
        scar.position.set(...pt);
        scar.rotation.set(0.28 + s * 0.06, -0.22, -0.45);
        headOffset.add(scar);
    }

    // Cranial War-Chamfron & Alpha Brow Core
    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh(
            'spino_chamfron',
            makeConformedHeadArmor(headSpec, {
                tStart: 0.12, tEnd: 0.74, clearance: 0.014 * S,
                spanAngleDeg: 70, thickness: 0.020 * S, crestHeight: 0.022 * S
            }),
            matArmor
        )));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.24, 0, (armorTier >= 2 ? 0.066 : 0.016) * S);
    const browCore = makeMesh('spino_brow_core', makeRoundedBox(0.044 * S, 0.044 * S, 0.032 * S, 0.012 * S, 1, 2.5), matCore);
    browCore.position.set(...browPt);
    headOffset.add(browCore);

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 82, 0.016 * S);
            const cheekPlate = makeMesh(
                `head_cheek_guard_${side}`,
                makeRoundedBox(0.032 * S, 0.095 * S, 0.16 * S, 0.01 * S, 1, 2.3),
                matBrass
            );
            cheekPlate.position.set(...cheekPt);
            cheekPlate.rotation.y = sgn * 0.22;
            headOffset.add(cheekPlate);
        }
        if (faceRes && faceRes.jawHost) {
            const chinGuard = makeMesh(
                'spino_chin_guard',
                makeRoundedBox(0.11 * S, 0.045 * S, 0.22 * S, 0.014 * S, 1, 2.3),
                matArmor
            );
            chinGuard.position.set(0, -0.062 * S, L.headLen * 0.42);
            faceRes.jawHost.add(chinGuard);
        }
    }

    // 4 Muscular Digitigrade Dinosaur Legs (+X Rotation Sign Law)
    const deg = Math.PI / 180;
    const legMetrics = { front: 0, rear: 0, hock: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -5 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sl = torsoSpec.evalAtZ(zPos);
        const originY = sl.cy - sl.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);
        if (isFront) legMetrics.front = totalDrop;
        else {
            legMetrics.rear = totalDrop;
            legMetrics.hock = totalDrop * 0.22 + L.footClearY;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rTop = (isFront ? 0.145 : 0.175) * S;
            const rJoint = (isFront ? 0.095 : 0.112) * S;
            const rEnd = (isFront ? 0.072 : 0.082) * S;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop, rJoint, rEnd,
                chubbyFlare: 0.20,
                radialSeg: 10, rings: 12,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sl.rx * 0.78), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matScale, claw: matBone, pad: matBelly
            }, { scale: S * (isFront ? 1.12 : 1.24) });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 2) {
                const greave = makeMesh(
                    `greave_${prefix}${side}`,
                    makeConformedLimbCuff(leg, {
                        segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                        clearance: 0.016 * S, flareTop: 0.015 * S, flareBot: 0.008 * S, radialSeg: 10
                    }),
                    matArmor
                );
                leg.lowerAttachFrame.add(greave);

                const kneeGuard = makeMesh(
                    `knee_boss_${prefix}${side}`,
                    makeRoundedBox(rJoint * 1.45, rJoint * 1.35, 0.055 * S, 0.016 * S, 1, 2.3),
                    matBrass
                );
                kneeGuard.position.set(0, -totalDrop * 0.04, rJoint + 0.014 * S);
                leg.lowerAttachFrame.add(kneeGuard);
            }
        }
    }

    // Muscular Aquatic Propulsion Paddle Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'aquatic_propulsion', name: 'spino_tail',
        zAttach: -L.halfL * 0.80, length: L.tailLen, droopY: -0.10 * S,
        rBase: 0.24 * S, rMid: 0.15 * S, rTip: 0.055 * S,
        aspect: 1.45, boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-20, 24], y: [-38, 38] }
        });
    }

    // Aquatic Paddle Fin along mid/tip tail bones
    const tailFinMid = makeMesh(
        'spino_tail_fin_mid',
        makeBeveledExtrude(
            [[-0.48 * S, 0.04 * S], [-0.24 * S, 0.24 * S * sailScale], [0.02 * S, 0.14 * S], [0.02 * S, -0.08 * S], [-0.48 * S, -0.09 * S]],
            0.032 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 2 }
        ),
        matSail
    );
    tailFinMid.position.set(0, 0.02 * S, 0);
    tailRes.bones[1].add(tailFinMid);

    const tailFinTip = makeMesh(
        'spino_tail_fin_tip',
        makeBeveledExtrude(
            [[-0.44 * S, 0.02 * S], [-0.20 * S, 0.22 * S * sailScale], [0.04 * S, 0.12 * S], [0.04 * S, -0.09 * S], [-0.22 * S, -0.14 * S]],
            0.026 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }
        ),
        matSail
    );
    tailRes.tipBone.add(tailFinTip);

    if (armorTier >= 2) {
        const tailBand = makeMesh(
            'tail_armor_band',
            makeRoundedBox(0.28 * S, 0.34 * S, 0.16 * S, 0.035 * S, 1, 2.3),
            matArmor
        );
        tailBand.position.set(0, 0.01 * S, -0.18 * S);
        tailRes.bones[0].add(tailBand);
    }

    // Tiered War-Saddle, Conformed Barding & Hero Asymmetric Flank Gear
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh(
            'spino_war_saddle',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, {
                thickness: 0.028 * S, clearance: 0.010 * S, spanAngleDeg: 118
            }),
            matLeather
        ));
        bodyPivot.add(saddlePad);

        // Pommel & cantle frame clear of rider seat
        const pommel = makeMesh('saddle_pommel', makeRoundedBox(0.24 * S, 0.11 * S, 0.07 * S, 0.022 * S, 1, 2.3), matBrass);
        pommel.position.set(0, sMid.topY + 0.055 * S, L.saddleZ + 0.17 * S);
        bodyPivot.add(pommel);

        // Hero Asymmetric Accent #2: Right-flank expedition bedroll
        buildSaddleBedroll('spino_bedroll_r', torsoSpec, { cloth: matSail, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        // Armored Sail-Base Bolster Plates & Shoulder Pauldrons
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frBolster = torsoSpec.evalSurfaceFrameAt(-0.14 * S, sgn * 0.42, 0.016 * S);
            const bolster = makeMesh(
                `sail_bolster_${side}`,
                makeRoundedBox(0.055 * S, 0.18 * S, zSpan * 0.72, 0.016 * S, 1, 2.3),
                matArmor
            );
            bolster.position.set(...frBolster.pos);
            bolster.rotation.z = -sgn * 0.36;
            bodyPivot.add(bolster);

            const frPauldron = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.06 * S, sgn * 1.05, 0.018 * S);
            const pauldron = markNamedPart(makeMesh(
                `spino_pauldron_${side}`,
                makeCurvedPatch(0.38 * S, 0.32 * S, 0.028 * S, 1.4 / S, 0.9 / S, { segX: 6, segY: 4, oval: 0.28 }),
                matArmor
            ));
            pauldron.position.set(...frPauldron.pos);
            pauldron.rotation.y = sgn * Math.PI * 0.5;
            pauldron.rotation.z = -sgn * 0.22;
            bodyPivot.add(pauldron);

            for (let rv = -1; rv <= 1; rv++) {
                const rivet = makeMesh(`pauldron_rivet_${side}_${rv + 1}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5 }), matBrass);
                rivet.position.set(
                    frPauldron.pos[0] + sgn * 0.032 * S,
                    frPauldron.pos[1] + 0.06 * S,
                    frPauldron.pos[2] + rv * 0.095 * S
                );
                bodyPivot.add(rivet);
            }
        }

        // Left-flank asymmetric war trophy shield with circular Alpha Claw decal
        const rShield = 0.21 * S;
        const frShield = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, 1.18, 0.022 * S);
        const shieldMesh = makeMesh(
            'spino_flank_shield_l',
            makeLatheProfile([[0, -0.024 * S], [rShield, -0.024 * S], [rShield * 0.94, 0.024 * S], [0, 0.032 * S]], 16),
            matBrass
        );
        shieldMesh.position.set(...frShield.pos);
        shieldMesh.rotation.z = -Math.PI * 0.5 - 0.16;
        bodyPivot.add(shieldMesh);
        mountSurfaceDecal('flank_shield_emblem', shieldMesh, matShieldDecal, [rShield * 1.72, rShield * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, parent: shieldMesh
        });
    }

    if (armorTier >= 3) {
        // Sovereign chest-prow ram plate & localized glowing alpha core nodes
        const prowPt = torsoSpec.evalSurfaceAt(L.halfL * 0.80, Math.PI * 0.82, 0.012 * S);
        const chestRam = markNamedPart(makeMesh(
            'spino_chest_ram',
            makeRoundedBox(0.36 * S, 0.24 * S, 0.16 * S, 0.038 * S, 1, 2.3, 0.82),
            matArmor
        ));
        chestRam.position.set(0, prowPt[1] + 0.08 * S, prowPt[2] + 0.04 * S);
        chestRam.rotation.x = 0.35;
        bodyPivot.add(chestRam);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const nodePt = torsoSpec.evalSurfaceAt(-0.14 * S, sgn * 0.46, 0.052 * S);
            const coreNode = makeMesh(`alpha_core_node_${side}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6 }), matCore);
            coreNode.position.set(...nodePt);
            bodyPivot.add(coreNode);

            const flankPlatePt = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.08 * S, sgn * 1.15, 0.018 * S);
            const haunchPlate = makeMesh(
                `haunch_plate_${side}`,
                makeCurvedPatch(0.36 * S, 0.28 * S, 0.026 * S, 1.3 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.24 }),
                matArmor
            );
            haunchPlate.position.set(...flankPlatePt.pos);
            haunchPlate.rotation.y = sgn * Math.PI * 0.5;
            haunchPlate.rotation.z = -sgn * (0.14 + (rand() - 0.5) * 0.04);
            bodyPivot.add(haunchPlate);
        }
    }

    // Standard Sockets & Stirrup Pivots
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.038 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.36 * S, 0.085 * S, 0.012 * S, 1, 2.5), armorTier >= 2 ? matBrass : matLeather);
        strap.position.set(0, -0.19 * S, 0);
        stPivot.add(strap);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.36 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.08 * S, -0.02 * S, L.headLen * 0.64], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.06 * S), sMid.cy + 0.04 * S, L.saddleZ - 0.24 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.16, 0, 0.08 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset, [0, 0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders
    addAutoCollider(torsoMesh, { name: 'col_spino_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_spino_head', type: 'box', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_spino_tail', type: 'capsule', parentNode: tailRes.tailPivot, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legMetrics.front + legMetrics.rear) * 0.5).toFixed(4)),
            frontLegLength: Number(legMetrics.front.toFixed(4)),
            rearLegLength: Number(legMetrics.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(legMetrics.hock.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.38 * S).toFixed(4))
        }
    });
}