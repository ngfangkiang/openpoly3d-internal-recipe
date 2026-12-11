// Asset: frost_drake_ice_wyrm | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Frost-Drake Ice Wyrm with Hinged Jaw, Articulated Bat-Dragon Wings & Glacial Spines

export const meta = {
    id: 'frost_drake_ice_wyrm',
    name: 'Frost-Drake Ice Wyrm with Hinged Jaw',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'hinged_jaw_breath'],
    sceneTags: ['dragon', 'drake', 'wyrm', 'frost', 'ice', 'kaiju', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cobalt', options: ['glacial_cobalt', 'arctic_ivory', 'abyssal_permafrost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.44, max: 1.96, step: 0.06 },
        frostArmorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        jawOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Frost-Drake', values: { colorway: 'glacial_cobalt', accentColor: '', bodyLength: 1.68, frostArmorTier: 2, jawOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hatchling Ice Wyrm', values: { colorway: 'glacial_cobalt', accentColor: '', bodyLength: 1.44, frostArmorTier: 0, jawOpen: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Permafrost Wyrm', values: { colorway: 'abyssal_permafrost', accentColor: '#7BE8FF', bodyLength: 1.96, frostArmorTier: 3, jawOpen: 0.45, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Frost-Breath Roar', values: { colorway: 'glacial_cobalt', accentColor: '#00E5FF', bodyLength: 1.74, frostArmorTier: 2, jawOpen: 0.85, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Ivory Stalker', values: { colorway: 'arctic_ivory', accentColor: '#66D9FF', bodyLength: 1.62, frostArmorTier: 1, jawOpen: 0.40, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glacial_runeblade', 'frost_shard_projectile', 'nordic_ice_shrine', 'arctic_dragon_rider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, makeConformedHeadArmor,
        buildCreatureNeck, buildCreatureTail, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeConformedLimbCuff, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cobalt', 'arctic_ivory', 'abyssal_permafrost'], 'glacial_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.44, 1.96, 1.68);
    const frostArmorTier = clampInt(options.frostArmorTier, 0, 3, 2);
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, frostArmorTier, jawOpen, nightMode, scale: S });

    const PALETTES = {
        glacial_cobalt: {
            scale: '#2B5B84', belly: '#B8D4E8', wing: '#3B6F9C', horn: '#DCEBF7',
            ice: '#8FD8F8', eye: '#00E5FF', gum: '#2D3A52', core: '#00E5FF'
        },
        arctic_ivory: {
            scale: '#D9E6F2', belly: '#F2F7FC', wing: '#9AB8D4', horn: '#7B93AB',
            ice: '#AEE8FF', eye: '#FF9E2C', gum: '#3E4859', core: '#4DD8FF'
        },
        abyssal_permafrost: {
            scale: '#1E2D42', belly: '#6E8BA6', wing: '#293E5C', horn: '#9EB8CF',
            ice: '#5EC4F0', eye: '#7BE8FF', gum: '#212A3B', core: '#38E8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cobalt;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingZ: bodyLength * 0.19 * S,
        saddleZ: -0.06 * S,
        headLen: 0.54 * S,
        neckH: 0.56 * S,
        neckFwd: 0.42 * S,
        tailLen: 1.38 * S,
        humerusLen: 0.42 * S,
        radiusLen: 0.56 * S,
        manusLen: 0.62 * S,
        wingSpan: (0.34 + 0.42 + 0.56 + 0.62) * 2 * S,
        frostArmorTier
    });

    const matScale = makeMat('mat_drake_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.44, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_drake_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matWing = makeMat('mat_drake_wing', 'cloth_accent', {
        color: pal.wing, roughness: 0.72, metalness: 0.02, side: THREE.DoubleSide, aoMode: 'cool'
    });
    const matHorn = makeMat('mat_drake_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIce = makeMat('mat_drake_ice', 'primary_surface', {
        color: pal.ice, roughness: 0.16, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matCore = makeMat('mat_drake_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFrostRune = makeCanvasDecal('mat_drake_frost_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.38;
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x2 = cx + Math.cos(a) * rad;
            const y2 = cy + Math.sin(a) * rad;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(a) * rad * 0.62;
            const by = cy + Math.sin(a) * rad * 0.62;
            for (const s of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(a + s * 0.72) * rad * 0.24, by + Math.sin(a + s * 0.72) * rad * 0.24);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#E8FAFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cobalt;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_drake_scale) matByName.mat_drake_scale.color.set(p.scale);
        if (matByName.mat_drake_belly) matByName.mat_drake_belly.color.set(p.belly);
        if (matByName.mat_drake_wing) matByName.mat_drake_wing.color.set(p.wing);
        if (matByName.mat_drake_horn) matByName.mat_drake_horn.color.set(p.horn);
        if (matByName.mat_drake_ice) matByName.mat_drake_ice.color.set(p.ice);
        if (matByName.mat_drake_core) {
            matByName.mat_drake_core.color.set(c);
            setDayEmissive(matByName.mat_drake_core, c, 0.35);
            setNightEmissive(matByName.mat_drake_core, c, 1.45);
        }
        if (matByName.mat_drake_frost_rune) {
            setDayEmissive(matByName.mat_drake_frost_rune, c, 0.18);
            setNightEmissive(matByName.mat_drake_frost_rune, c, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('drake_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Ventral belly scutes strictly inside [-0.76 * halfL, +0.76 * halfL]
    for (let i = 0; i < 6; i++) {
        const zPos = (-0.68 + i * 0.27) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteW = sl.rx * 1.18;
        const scuteL = L.len * 0.125;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.014 * S, 1.35 / S, 0.28 / S, { segX: 6, segY: 3, oval: 0.22 });
        const scute = makeMesh(`drake_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.008 * S, zPos);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Static shoulder & haunch muscle masses with seam normal blending
    for (const [tag, zPos, sl, rBlob] of [['shoulder', L.frontZ, sFront, 0.16 * S], ['haunch', L.rearZ, sRear, 0.175 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.18, seed: sgn > 0 ? 11 : 17 });
            const muscle = makeMesh(`drake_${tag}_mass_${side}`, blobGeo, matScale);
            muscle.position.set(sgn * (sl.rx * 0.74), sl.cy - sl.ry * 0.08, zPos);
            bodyPivot.add(muscle);
            blendSeamNormals(muscle, null, torsoMesh, null, 0.07 * S);
        }
    }

    // Sternum Frost Core (standard energy_core joint)
    const coreAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.58, Math.PI, -0.006 * S);
    const corePivot = markNamedPart(makeBonePivot('core_pivot', bodyPivot, coreAnchor, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.075 * S], [0.052 * S, -0.015 * S], [0.046 * S, 0.032 * S], [0, 0.082 * S]
    ], 6, [1.0, 1.0, 0.65])), 0.18, 0.45);
    const coreCrystal = markNamedPart(makeMesh('drake_frost_heart_core', coreGeo, matCore));
    coreCrystal.rotation.x = Math.PI * 0.36;
    corePivot.add(coreCrystal);

    // Dorsal crystalline spine ridge (strictly clear of riderSeatZ +/- 0.14 * S)
    const spineFracs = [-0.72, -0.50, 0.24, 0.44, 0.64];
    for (let i = 0; i < spineFracs.length; i++) {
        const zSp = spineFracs[i] * L.halfL;
        if (Math.abs(zSp - L.saddleZ) <= 0.14 * S) continue;
        const frame = torsoSpec.evalSurfaceFrameAt(zSp, 0, -0.014 * S);
        const hSp = (0.095 + (i % 2) * 0.032 + frostArmorTier * 0.022) * S;
        const rSp = (0.028 + frostArmorTier * 0.005) * S;
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rSp, hSp * 0.24], [rSp * 0.68, hSp * 0.68], [0, hSp]
        ], 5, [0.58, 1.0, 1.18])), 0.16, 0.42);
        const spine = makeMesh(`drake_dorsal_spine_${i + 1}`, spGeo, frostArmorTier >= 1 ? matIce : matHorn);
        spine.position.set(...frame.pos);
        spine.rotation.set(-0.42, 0, 0);
        bodyPivot.add(spine);
    }

    // Hero Asymmetry #1: Right-shoulder glacier ice spire cluster (tier >= 1)
    if (frostArmorTier >= 1) {
        const rFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, -Math.PI * 0.28, -0.014 * S);
        const clusterSpecs = [
            { dx: 0, dy: 0, dz: 0, h: 0.16 * S, r: 0.038 * S, rx: -0.35, rz: 0.48 },
            { dx: -0.03 * S, dy: -0.02 * S, dz: -0.05 * S, h: 0.12 * S, r: 0.030 * S, rx: -0.52, rz: 0.62 },
            { dx: -0.01 * S, dy: 0.02 * S, dz: 0.04 * S, h: 0.10 * S, r: 0.025 * S, rx: -0.18, rz: 0.36 }
        ];
        for (let i = 0; i < clusterSpecs.length; i++) {
            const cs = clusterSpecs[i];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [cs.r, cs.h * 0.28], [cs.r * 0.62, cs.h * 0.72], [0, cs.h]
            ], 5)), 0.18, 0.45);
            const shard = makeMesh(`drake_shoulder_glacier_r_${i + 1}`, cGeo, i === 0 && frostArmorTier >= 3 ? matCore : matIce);
            shard.position.set(rFrame.pos[0] + cs.dx, rFrame.pos[1] + cs.dy, rFrame.pos[2] + cs.dz);
            shard.rotation.set(cs.rx, 0, cs.rz);
            bodyPivot.add(shard);
        }
    }

    // Frost rune flank decal on left torso
    mountSurfaceDecal('drake_flank_frost_rune', torsoMesh, matFrostRune, [0.16 * S, 0.16 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto',
        offsetUV: [0.06 * S, 0.02 * S], parent: bodyPivot
    });

    // Articulated 3-Bone Neck
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.016 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.022 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'drake_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: Math.max(0.165 * S, L.chestRy * 0.48), rMid: 0.132 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck ice crests via evalNeckAt (auto-targets bones[0..boneCount-2])
    const neckSpinesU = [0.22, 0.48, 0.74];
    for (let i = 0; i < neckSpinesU.length; i++) {
        const info = neckRes.evalNeckAt(neckSpinesU[i], -0.010 * S);
        const hSp = (0.075 + i * 0.015 + frostArmorTier * 0.014) * S;
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, hSp * 0.3], [0.015 * S, hSp * 0.72], [0, hSp]
        ], 5, [0.55, 1.0, 1.15])), 0.16, 0.42);
        const sp = makeMesh(`drake_neck_spine_${i + 1}`, spGeo, frostArmorTier >= 1 ? matIce : matHorn);
        sp.position.set(...info.localPos);
        sp.rotation.x = -0.58;
        info.bone.add(sp);
    }

    // Ventral neck throat scutes via evalNeckSurfaceAt(u, Math.PI, ...)
    const throatU = [0.20, 0.46, 0.72];
    for (let i = 0; i < throatU.length; i++) {
        const info = neckRes.evalNeckSurfaceAt(throatU[i], Math.PI, -0.005 * S);
        const plateGeo = makeCurvedPatch(0.13 * S, 0.095 * S, 0.012 * S, 2.1 / S, 0.2 / S, { segX: 6, segY: 3, oval: 0.2 });
        const plate = makeMesh(`drake_throat_scute_${i + 1}`, plateGeo, matBelly);
        plate.position.set(...info.localPos);
        plate.rotation.set(info.rotX, 0, 0);
        info.bone.add(plate);
    }

    // Head Pivot, Cranium & Articulated Hinged Jaw
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('drake_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScale, primary: matScale, trim: matBelly, horn: matHorn, teeth: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: pal.eye,
        pupilShape: 'slit',
        gumColor: pal.gum,
        browFierceness: 0.88,
        hasArticulatedJaw: true,
        jawOpenRatio: jawOpen,
        fangPairs: 3,
        attachCorrectives: true
    });

    // Chin ice-beard spikes & inner frost-breath glow mounted onto articulated jawHost
    const jawAttachHost = (faceRes && (faceRes.jawHost || faceRes.jawPivot)) || headOffset;
    const chinShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.022 * S, 0.03 * S], [0.012 * S, 0.075 * S], [0, 0.115 * S]
    ], 5)), 0.16, 0.45);
    const chinShard = makeMesh('drake_jaw_chin_spike', chinShardGeo, frostArmorTier >= 1 ? matIce : matHorn);
    chinShard.position.set(0, -0.055 * S, L.headLen * 0.44);
    chinShard.rotation.set(Math.PI * 0.72, 0, 0);
    jawAttachHost.add(chinShard);

    if (frostArmorTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideSpGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.016 * S, 0.024 * S], [0, 0.078 * S]
            ], 5)), 0.16, 0.45);
            const sideSp = makeMesh(`drake_jaw_barb_${side}`, sideSpGeo, matIce);
            sideSp.position.set(sgn * 0.048 * S, -0.042 * S, L.headLen * 0.30);
            sideSp.rotation.set(Math.PI * 0.68, 0, sgn * 0.36);
            jawAttachHost.add(sideSp);
        }
    }

    // Glowing frost-breath gullet orb inside open jaw
    const gulletGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.35, seed: 31 });
    const gulletCore = makeMesh('drake_frost_gullet_glow', gulletGeo, matCore);
    gulletCore.position.set(0, -0.018 * S, L.headLen * 0.18);
    jawAttachHost.add(gulletCore);

    // Swept draconic main horns (Hero Asymmetry #2: left horn tip battle-chipped)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'l';
        const rootPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 34, -0.016 * S);
        const hPts = isChipped
            ? [
                rootPt,
                [rootPt[0] + sgn * 0.055 * S, rootPt[1] + 0.078 * S, rootPt[2] - 0.12 * S],
                [rootPt[0] + sgn * 0.105 * S, rootPt[1] + 0.135 * S, rootPt[2] - 0.25 * S]
            ]
            : [
                rootPt,
                [rootPt[0] + sgn * 0.062 * S, rootPt[1] + 0.085 * S, rootPt[2] - 0.14 * S],
                [rootPt[0] + sgn * 0.125 * S, rootPt[1] + 0.165 * S, rootPt[2] - 0.31 * S],
                [rootPt[0] + sgn * 0.145 * S, rootPt[1] + 0.225 * S, rootPt[2] - 0.44 * S]
            ];
        const hRadii = isChipped
            ? [0.036 * S, 0.024 * S, 0.014 * S]
            : [0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S];
        const hornMesh = makeMesh(`drake_main_horn_${side}`, makeTaperedTube(hPts, hRadii, 12, 8), matHorn);
        headOffset.add(hornMesh);

        // Cheek frill horns
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 82, -0.012 * S);
        const cPts = [
            cheekPt,
            [cheekPt[0] + sgn * 0.055 * S, cheekPt[1] - 0.012 * S, cheekPt[2] - 0.085 * S],
            [cheekPt[0] + sgn * 0.082 * S, cheekPt[1] - 0.020 * S, cheekPt[2] - 0.165 * S]
        ];
        headOffset.add(makeMesh(`drake_cheek_horn_${side}`, makeTaperedTube(cPts, [0.022 * S, 0.014 * S, 0.004 * S], 8, 6), matIce));
    }

    // Conformed glacial head crest / chamfron (tier >= 2)
    if (frostArmorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.88, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 72, crestHeight: 0.018 * S
        });
        headOffset.add(markNamedPart(makeMesh('drake_ice_chamfron', chamfronGeo, matIce)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, 0.048 * S);
        const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.026 * S], [0.022 * S, 0], [0, 0.034 * S]
        ], 5)), 0.18, 0.45);
        const browGem = makeMesh('drake_brow_frost_gem', browGemGeo, matCore);
        browGem.position.set(...browPt);
        browGem.rotation.x = Math.PI * 0.22;
        headOffset.add(browGem);
    }

    // 4 Digitigrade Quadruped Legs with Sculpted Reptile Talons
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.128) * S,
                chubbyFlare: 0.18,
                rJoint: 0.076 * S,
                rEnd: 0.058 * S,
                radialSeg: 10,
                rings: 12,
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

            const paw = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScale, claw: matHorn, pad: matBelly
            }, { scale: S * 1.06 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (frostArmorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.76,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`drake_ice_greave_${prefix}${side}`, greaveGeo, matIce));
            }
        }
    }

    // Articulated Bat-Dragon Ice Wings (makeBackMountWingChain + makeSkinnedWingMembrane)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingChain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.66), sWing.topY - 0.05 * S, L.wingZ],
            flankAnchorInHub: [sgn * (sRear.rx * 0.70), sRear.cy + 0.02 * S, L.rearZ + 0.08 * S],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.16
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], wingChain.humerusEndLocal, [0.044 * S, 0.034 * S], matScale, {
            embed: 0.02 * S, radialSeg: 8, parent: wingChain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], wingChain.radiusEndLocal, [0.034 * S, 0.024 * S], matScale, {
            embed: 0.018 * S, radialSeg: 8, parent: wingChain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], wingChain.manusEndLocal, [0.024 * S, 0.010 * S], matHorn, {
            embed: 0.016 * S, radialSeg: 8, parent: wingChain.wristHost
        });

        // Wing thumb claw on wristHost
        const thumbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.018 * S, 0.03 * S], [0.010 * S, 0.08 * S], [0, 0.13 * S]
        ], 5)), 0.16, 0.45);
        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, thumbGeo, matHorn);
        thumbClaw.position.set(0, 0.012 * S, 0.018 * S);
        thumbClaw.rotation.set(0.68, 0, -sgn * 0.35);
        wingChain.wristHost.add(thumbClaw);

        // Finger ribs (strictly skip spar.isLeadingEdge to prevent duplicate wing_manus)
        for (let fi = 0; fi < wingChain.fingerSparsInWrist.length; fi++) {
            const spar = wingChain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fi}`, spar.start, spar.end, [0.016 * S, 0.007 * S], matHorn, {
                embed: 0.012 * S, radialSeg: 6, parent: wingChain.wristHost
            });
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, wingChain.fingerCurves, wingChain.boneChain, matWing, {
            segU: 16, segV: 8, scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, parent: bodyPivot, receiveShadow: false
        });
    }

    // Articulated 3-Bone Spiked Ice Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'drake_tail',
        length: L.tailLen, droopY: -0.14 * S,
        rBase: 0.14 * S, rMid: 0.082 * S, rTip: 0.030 * S,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    // Dorsal tail crystal fins on bones[0..1]
    for (let ti = 0; ti < 2; ti++) {
        const tSpGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.022 * S, 0.032 * S], [0.013 * S, 0.075 * S], [0, 0.105 * S]
        ], 5, [0.55, 1.0, 1.25])), 0.16, 0.42);
        const tSp = makeMesh(`drake_tail_spine_${ti + 1}`, tSpGeo, frostArmorTier >= 1 ? matIce : matHorn);
        tSp.position.set(0, (0.075 - ti * 0.022) * S, -0.16 * S);
        tSp.rotation.x = -0.55;
        tailRes.bones[ti].add(tSp);
    }

    // Sculpted glacial tail-spade / mace on tailRes.tipBone at [0, 0, 0]
    const maceScale = frostArmorTier >= 3 ? 1.32 : 1.0;
    const tailSpadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.02 * S], [0.042 * S * maceScale, 0.035 * S],
        [0.068 * S * maceScale, 0.10 * S], [0.045 * S * maceScale, 0.17 * S],
        [0, 0.25 * S * maceScale]
    ], 5, [1.18, 1.0, 0.52])), 0.18, 0.42);
    const tailSpade = markNamedPart(makeMesh('drake_tail_ice_spade', tailSpadeGeo, frostArmorTier >= 2 ? matIce : matHorn));
    tailSpade.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(tailSpade);

    // Standard Strongly-Bound Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.34, 0, 0.024 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthAnchor = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.015 * S, L.headLen * 0.68];
    addSocket('mouth_fx', jawAttachHost, mouthAnchor, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders (1-6 total)
    addAutoCollider(torsoMesh, { name: 'col_drake_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_drake_head', type: 'box', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((frontLegLen * 0.5 + rearLegLen * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            wingSpan: Number(L.wingSpan.toFixed(4))
        }
    });
}