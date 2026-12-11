// Asset: spectral_bone_steed_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Spectral Bone-Steed Necro-Mount — Hybrid-skinned quadruped mount with bone ribcage, spectral mane & tiered barding.

export const meta = {
    id: 'spectral_bone_steed_mount',
    name: 'Spectral Bone-Steed Necro-Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'steed', 'undead', 'necromancer', 'spectral', 'skeleton', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soulfire_bone', options: ['soulfire_bone', 'abyssal_obsidian', 'ashen_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.38, max: 1.70, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Soulfire Warsteed',
            values: { colorway: 'soulfire_bone', accentColor: '', bodyLength: 1.54, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Skeletal Pony',
            values: { colorway: 'ashen_relic', accentColor: '', bodyLength: 1.38, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cathedral Dread Charger',
            values: { colorway: 'abyssal_obsidian', accentColor: '', bodyLength: 1.70, hornOrCrestScale: 1.30, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Wraith Steed',
            values: { colorway: 'soulfire_bone', accentColor: '#00E5FF', bodyLength: 1.56, hornOrCrestScale: 1.10, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Relic Outrider',
            values: { colorway: 'ashen_relic', accentColor: '#FF3B6B', bodyLength: 1.60, hornOrCrestScale: 0.90, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['necro_knight_rider', 'soul_reaper_lance', 'cursed_crypt_gate', 'spectral_soul_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeRoundedBox, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        blendSeamNormals, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soulfire_bone', 'abyssal_obsidian', 'ashen_relic'], 'soulfire_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.70, 1.54);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.70, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        soulfire_bone: {
            hide: '#252838',
            bone: '#D8D1C0',
            iron: '#39404D',
            brass: '#A88952',
            leather: '#43322D',
            cloth: '#2C3848',
            soul: '#00E5FF'
        },
        abyssal_obsidian: {
            hide: '#1C1A29',
            bone: '#B9B5C2',
            iron: '#2C2F3A',
            brass: '#9E7848',
            leather: '#35262B',
            cloth: '#3D233B',
            soul: '#8B5CF6'
        },
        ashen_relic: {
            hide: '#333130',
            bone: '#E4DAC6',
            iron: '#4C4A46',
            brass: '#C49A52',
            leather: '#543C2E',
            cloth: '#583238',
            soul: '#39E58C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.soulfire_bone;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.34 * S,
        hipY: 0.92 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.01 * S,
        headLen: 0.49 * S,
        neckH: 0.58 * S,
        neckFwd: 0.37 * S,
        headPitch: 0.84,
        crestScale: hornOrCrestScale
    });

    const matHide = makeMat('mat_necro_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.62, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matBone = makeMat('mat_necro_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_necro_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_necro_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLeather = makeMat('mat_necro_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_necro_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSoul = makeMat('mat_necro_soul', 'emissive_core', {
        color: soulHex, roughness: 0.14, metalness: 0.12,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.38,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_necro_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1E2230';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = soulHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.10, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - r * 0.17, cy + r * 0.10, r * 0.34, r * 0.24);
        ctx.fillStyle = '#151822';
        ctx.beginPath();
        ctx.arc(cx - r * 0.13, cy - r * 0.10, r * 0.09, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.13, cy - r * 0.10, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = soulHex;
        ctx.beginPath();
        ctx.arc(cx - r * 0.13, cy - r * 0.10, r * 0.045, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.13, cy - r * 0.10, r * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.20,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.15,
        nightEmissive: soulHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soulfire_bone;
        const sHex = rHex(applied.accentColor, p.soul);
        if (matByName.mat_necro_hide) matByName.mat_necro_hide.color.set(p.hide);
        if (matByName.mat_necro_bone) matByName.mat_necro_bone.color.set(p.bone);
        if (matByName.mat_necro_iron) matByName.mat_necro_iron.color.set(p.iron);
        if (matByName.mat_necro_brass) matByName.mat_necro_brass.color.set(p.brass);
        if (matByName.mat_necro_leather) matByName.mat_necro_leather.color.set(p.leather);
        if (matByName.mat_necro_cloth) matByName.mat_necro_cloth.color.set(p.cloth);
        if (matByName.mat_necro_soul) {
            matByName.mat_necro_soul.color.set(sHex);
            setDayEmissive(matByName.mat_necro_soul, sHex, 0.38);
            setNightEmissive(matByName.mat_necro_soul, sHex, 1.45);
        }
        if (matByName.mat_necro_sigil_decal) {
            setDayEmissive(matByName.mat_necro_sigil_decal, sHex, 0.15);
            setNightEmissive(matByName.mat_necro_sigil_decal, sHex, 0.85);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.16, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('steed_torso_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, scaleX: 0.65, scaleY: 1.18, scaleZ: 1.05, amp: 0.06 });
        const scapMesh = makeMesh(`scapula_mass_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.16, scaleZ: 1.12, amp: 0.06 });
        const haunchMesh = makeMesh(`haunch_mass_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.78), sRear.cy + 0.03 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.05 * S);
    }

    const ribZs = [0.28, 0.16, 0.04, -0.08, -0.20].map((f) => f * L.halfL);
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const rRib = (0.017 - i * 0.0012) * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pts = [];
            const angs = [0.22, 0.65, 1.15, 1.65, 2.15, 2.55];
            for (const a of angs) {
                pts.push(torsoSpec.evalSurfaceAt(rz - (a - 0.22) * 0.025 * S, sgn * a, 0.008 * S));
            }
            const ribGeo = makeTaperedTube(pts, [rRib * 0.9, rRib * 1.15, rRib * 1.05, rRib * 0.92, rRib * 0.78, rRib * 0.65], {
                tubularSeg: 10, radialSeg: 6, profile: 'd_trim'
            });
            bodyPivot.add(makeMesh(`rib_bone_${i + 1}_${side}`, ribGeo, matBone));
        }
    }

    const sternumGeo = makeCurvedPatch(0.18 * S, 0.56 * S, 0.022 * S, 2.2, 0.4, { segX: 6, segY: 3, oval: 0.35 });
    const sternumMesh = makeMesh('sternum_keel_bone', sternumGeo, matBone);
    sternumMesh.position.set(0, sFront.botY + 0.012 * S, L.frontZ * 0.42);
    sternumMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(sternumMesh);

    const soulCoreGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, scaleX: 1.55, scaleY: 0.95, scaleZ: 1.35, amp: 0.12 });
    const soulCoreMesh = markNamedPart(makeMesh('ribcage_soul_core', soulCoreGeo, matSoul, false));
    soulCoreMesh.position.set(0, sFront.cy - 0.03 * S, L.frontZ * 0.38);
    bodyPivot.add(soulCoreMesh);

    const dorsalSpineZs = [L.saddleZ + 0.24 * S, L.saddleZ + 0.36 * S, L.saddleZ - 0.26 * S, L.saddleZ - 0.38 * S];
    for (let i = 0; i < dorsalSpineZs.length; i++) {
        const dz = dorsalSpineZs[i];
        if (Math.abs(dz) > L.halfL * 0.80) continue;
        const spPt = torsoSpec.evalSurfaceAt(dz, 0, -0.008 * S);
        const spH = (0.052 + (i % 2) * 0.014) * S * L.crestScale;
        const spGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.012 * S], [0.012 * S, spH * 0.65], [0, spH]], 6);
        const spMesh = makeMesh(`dorsal_vertebra_${i + 1}`, spGeo, matBone);
        spMesh.position.set(...spPt);
        spMesh.rotation.x = -0.32;
        bodyPivot.add(spMesh);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.205 * S,
        craniumH: 0.225 * S,
        snoutW: 0.112 * S,
        snoutH: 0.116 * S,
        snoutDrop: 0.036 * S,
        browRidge: 0.16,
        orbitIndent: 0.14,
        cheekboneFlare: 0.12
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'steed_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.155 * S,
        rMid: 0.122 * S,
        rTip: 0.092 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneUs = [0.20, 0.36, 0.52, 0.68, 0.84];
    for (let i = 0; i < maneUs.length; i++) {
        const u = maneUs[i];
        const info = neckRes.evalNeckAt(u, -0.008 * S);
        const finLen = (0.11 + Math.sin(u * Math.PI) * 0.065) * S * L.crestScale;
        const manePts = [
            [0, 0, 0],
            [0, finLen * 0.42, -finLen * 0.55],
            [0, finLen * 0.58, -finLen * 1.15]
        ];
        const maneGeo = makeTaperedTube(manePts, [0.026 * S, 0.020 * S, 0.006 * S], {
            tubularSeg: 6, radialSeg: 5, profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0]
        });
        const maneMesh = makeMesh(`spectral_mane_plume_${i + 1}`, maneGeo, i % 2 === 0 ? matSoul : matBone, i % 2 !== 0);
        maneMesh.position.set(...info.localPos);
        info.bone.add(maneMesh);
    }

    for (const [idx, u] of [0.26, 0.50, 0.74].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const plateGeo = makeRoundedBox(0.088 * S, 0.062 * S, 0.022 * S, 0.008 * S, 1, 2.4);
        const plateMesh = makeMesh(`throat_bone_plate_${idx + 1}`, plateGeo, matBone);
        plateMesh.position.set(...tInfo.localPos);
        plateMesh.rotation.x = tInfo.rotX;
        tInfo.bone.add(plateMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('steed_skull_head', makeCreatureHeadLoft(headSpec), matBone));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBone, trim: matIron, nostril: matHide
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        irisColor: soulHex,
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 50, -0.008 * S);
        const earGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.018 * S], [0.020 * S, 0.075 * S], [0, 0.125 * S]], 6, [0.75, 1, 1.05]);
        const earMesh = makeMesh(`steed_ear_${side}`, earGeo, matBone);
        earMesh.position.set(...earPt);
        earMesh.rotation.set(-L.headPitch * 0.78, sgn * 0.18, -sgn * 0.22);
        headOffset.add(earMesh);

        const hornBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 34, -0.008 * S);
        const hLen = 0.22 * S * L.crestScale;
        const hornPts = [
            [0, 0, 0],
            [sgn * hLen * 0.26, hLen * 0.42, -hLen * 0.36],
            [sgn * hLen * 0.34, hLen * 0.86, -hLen * 0.78],
            [sgn * hLen * 0.18, hLen * 1.15, -hLen * 0.62]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.024 * S, 0.019 * S, 0.012 * S, 0.004 * S], { tubularSeg: 8, radialSeg: 6 });
        const hornMesh = makeMesh(`spectral_horn_${side}`, hornGeo, matBone);
        hornMesh.position.set(...hornBase);
        headOffset.add(hornMesh);

        const bitRingGeo = makeLatheProfile([[0, -0.008 * S], [0.028 * S, -0.008 * S], [0.028 * S, 0.008 * S], [0, 0.008 * S]], 8);
        const bitRing = makeMesh(`bridle_ring_${side}`, bitRingGeo, matIron);
        bitRing.position.set(sgn * (headSpec.snoutW * 0.56), -0.036 * S, L.headLen * 0.68);
        bitRing.rotation.z = Math.PI * 0.5;
        headOffset.add(bitRing);
    }

    const noseBandPt = evalCreatureHeadPoint(headSpec, 0.72, 0, 0.004 * S);
    const noseBandGeo = makeRoundedBox(headSpec.snoutW * 1.16, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4);
    const noseBand = makeMesh('bridle_noseband', noseBandGeo, matLeather);
    noseBand.position.set(0, noseBandPt[1] - 0.02 * S, noseBandPt[2]);
    headOffset.add(noseBand);

    const browGemPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.016 * S);
    const browGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.35, amp: 0.05 });
    const browGem = markNamedPart(makeMesh('steed_brow_rune', browGemGeo, matSoul, false));
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.34, tEnd: 0.90, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.014 * S, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('steed_chamfron', chamfronGeo, matIron)));
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0.84 * S;
    let rearLegLen = 0.84 * S;
    let hockHeight = 0.28 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeight = totalDrop * 0.22 * Math.cos(a3) + 0.06 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matBone, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S,
                rJoint: 0.068 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matIron, claw: matSoul
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.74,
                    clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greaveMesh = makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matIron);
                leg.lowerAttachFrame.add(greaveMesh);
            }

            const fetlockGeo = makeLatheProfile([
                [0, -0.018 * S], [0.058 * S, -0.018 * S], [0.064 * S, 0], [0.056 * S, 0.018 * S], [0, 0.018 * S]
            ], 8);
            const fetlockMesh = makeMesh(`fetlock_band_${prefix}${side}`, fetlockGeo, armorTier >= 2 ? matBrass : matLeather);
            fetlockMesh.position.set(0, -totalDrop * 0.06, 0);
            leg.ankleAttachFrame.add(fetlockMesh);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'steed_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.16 * S, -0.18 * S], [0, -0.44 * S, -0.26 * S], [0, -0.68 * S, -0.22 * S]],
        radii: [0.048 * S, 0.070 * S, 0.054 * S, 0.016 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }
    const tailClaspGeo = makeLatheProfile([[0, -0.02 * S], [0.056 * S, -0.02 * S], [0.056 * S, 0.02 * S], [0, 0.02 * S]], 8);
    const tailClasp = makeMesh('tail_bone_clasp', tailClaspGeo, matBrass);
    tailRes.bones[0].add(tailClasp);
    const tailWispGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, scaleX: 0.72, scaleY: 1.65, scaleZ: 0.85, amp: 0.14 });
    const tailWisp = makeMesh('tail_soul_wisp', tailWispGeo, matSoul, false);
    tailRes.tipBone.add(tailWisp);

    if (armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('steed_necro_saddle', saddleGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.024 * S);
        const pommelGeo = makeRoundedBox(0.18 * S, 0.085 * S, 0.055 * S, 0.016 * S, 1, 2.3, 0.82);
        const pommelMesh = makeMesh('saddle_pommel_arch', pommelGeo, matIron);
        pommelMesh.position.set(pommelPt[0], pommelPt[1] + 0.022 * S, pommelPt[2]);
        pommelMesh.rotation.x = 0.25;
        bodyPivot.add(pommelMesh);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.026 * S);
        const cantleGeo = makeRoundedBox(0.24 * S, 0.115 * S, 0.058 * S, 0.018 * S, 1, 2.3, 1.15);
        const cantleMesh = makeMesh('saddle_cantle_arch', cantleGeo, matIron);
        cantleMesh.position.set(cantlePt[0], cantlePt[1] + 0.036 * S, cantlePt[2]);
        cantleMesh.rotation.x = -0.28;
        bodyPivot.add(cantleMesh);

        buildSaddleBedroll('steed_shroud_roll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.44, 0.020 * S);
        const pouchGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.155 * S, 0.014 * S, 1, 2.3);
        const pouchMesh = markNamedPart(makeMesh('reliquary_satchel_l', pouchGeo, matLeather));
        pouchMesh.position.set(...pouchFrame.pos);
        pouchMesh.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouchMesh);

        const vialFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.44, 0.058 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.05 * S], [0.022 * S, -0.045 * S], [0.026 * S, 0], [0.014 * S, 0.04 * S], [0, 0.048 * S]
        ], 8);
        const vialMesh = makeMesh('soul_vial_accent_l', vialGeo, matSoul, false);
        vialMesh.position.set(...vialFrame.pos);
        bodyPivot.add(vialMesh);
    }

    if (armorTier >= 2) {
        const peytralGeo = makeCurvedPatch(0.38 * S, 0.24 * S, 0.024 * S, 2.0, 0.6, { segX: 8, segY: 4, oval: 0.25 });
        const peytralMesh = markNamedPart(makeMesh('steed_peytral_plate', peytralGeo, matIron));
        peytralMesh.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.88);
        bodyPivot.add(peytralMesh);

        const bossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S], [0, 0.022 * S]], 12);
        const bossMesh = makeMesh('peytral_sigil_medallion', bossGeo, matBrass);
        bossMesh.position.set(0, sFront.cy - 0.01 * S, L.halfL * 0.90);
        bossMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bossMesh);

        mountSurfaceDecal('peytral_sigil_decal', bossMesh, matCrestDecal, [0.105 * S, 0.105 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const crupperGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.12 * S, L.rearZ + 0.10 * S, {
            thickness: 0.018 * S, clearance: 0.010 * S, spanAngleDeg: 108
        });
        bodyPivot.add(makeMesh('steed_crupper_barding', crupperGeo, matCloth));
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.42, 0.014 * S);
            const shGeo = makeRoundedBox(0.036 * S, 0.22 * S, 0.24 * S, 0.012 * S, 1, 2.3);
            const shMesh = makeMesh(`shoulder_barding_${side}`, shGeo, matIron);
            shMesh.position.set(...shFrame.pos);
            shMesh.rotation.set(...shFrame.rotLongitudinal);
            bodyPivot.add(shMesh);

            const flFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * Math.PI * 0.40, 0.016 * S);
            const flGeo = makeRoundedBox(0.034 * S, 0.20 * S, 0.24 * S, 0.012 * S, 1, 2.3);
            const flMesh = makeMesh(`flank_barding_${side}`, flGeo, matIron);
            flMesh.position.set(...flFrame.pos);
            flMesh.rotation.set(...flFrame.rotLongitudinal);
            bodyPivot.add(flMesh);

            const brazierAnchor = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 0.55, 0.024 * S);
            const brazierTop = [brazierAnchor[0] + sgn * 0.06 * S, brazierAnchor[1] + 0.14 * S, brazierAnchor[2] - 0.04 * S];
            makeStrutBetween(`censor_post_${side}`, brazierAnchor, brazierTop, [0.014 * S, 0.012 * S], matIron, {
                embed: 0.016 * S, parent: bodyPivot
            });
            const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.016 * S], [0.044 * S, 0.052 * S], [0, 0.042 * S]], 8);
            const cupMesh = makeMesh(`soul_censor_cup_${side}`, cupGeo, matBrass);
            cupMesh.position.set(...brazierTop);
            bodyPivot.add(cupMesh);
            const flameGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, amp: 0.12 });
            const flameMesh = makeMesh(`soul_censor_flame_${side}`, flameGeo, matSoul, false);
            flameMesh.position.set(brazierTop[0], brazierTop[1] + 0.062 * S, brazierTop[2]);
            bodyPivot.add(flameMesh);
        }

        const collarPt = torsoSpec.evalSurfaceAt(L.halfL * 0.62, 0, 0.012 * S);
        const collarGeo = makeRoundedBox(0.26 * S, 0.08 * S, 0.10 * S, 0.016 * S, 1, 2.3);
        const collarMesh = makeMesh('cathedral_neck_collar', collarGeo, matIron);
        collarMesh.position.set(...collarPt);
        collarMesh.rotation.x = 0.35;
        bodyPivot.add(collarMesh);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.034 * S : 0.012 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDrop = 0.36 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapMesh = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.28 * S, 0.032 * S, 0.005 * S, 1, 2.4), matLeather);
        strapMesh.position.set(0, -0.14 * S, 0);
        stPivot.add(strapMesh);

        const ironMesh = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.088 * S, 0.012 * S, 1, 2.6), matIron);
        ironMesh.position.set(0, -0.31 * S, 0);
        stPivot.add(ironMesh);

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * (headSpec.snoutW * 0.62), -0.036 * S, L.headLen * 0.68], [0, 0, 0], {
            accepts: ['reins_anchor']
        });

        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.25 * S, sgn * Math.PI * 0.45, 0.055 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_steed_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_steed_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            hockHeight: Number(hockHeight.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(stirrupDrop.toFixed(4))
        }
    });
}