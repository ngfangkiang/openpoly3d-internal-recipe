// Asset: panther | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sleek vinyl-stylized black panther with feline craniofacial rig, digitigrade paws, and tiered stalker gear.
// Supports 4 colorways, progressive gear tiers (0-3), articulated jaw/ears/tail, and night predator glow.

export const meta = {
    id: 'panther',
    name: 'Shadow Panther',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['panther', 'feline', 'big_cat', 'predator', 'jungle', 'wildlife', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_panther', options: ['obsidian_panther', 'jungle_jaguar', 'snow_leopard', 'albino_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.02, max: 1.34, step: 0.04 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Panther', values: { colorway: 'obsidian_panther', accentColor: '', bodyLength: 1.18, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub Stalker', values: { colorway: 'obsidian_panther', accentColor: '', bodyLength: 1.02, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Spirit Jaguar', values: { colorway: 'jungle_jaguar', accentColor: '', bodyLength: 1.34, gearTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Shadow', values: { colorway: 'obsidian_panther', accentColor: '#00E5FF', bodyLength: 1.2, gearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Alpine Snow Leopard', values: { colorway: 'snow_leopard', accentColor: '#FF9E2C', bodyLength: 1.26, gearTier: 0, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['jungle_jaguar_cub', 'ancient_jungle_ruin', 'savanna_lion', 'bamboo_tracker_bow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_panther', 'jungle_jaguar', 'snow_leopard', 'albino_ghost'], 'obsidian_panther');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.02, 1.34, 1.18);
    const gearTier = clampInt(options.gearTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, gearTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_panther: { coat: '#242833', belly: '#393E4D', spots: '#151821', leather: '#5A3A22', metal: '#D4A24C', scar: '#8C6C66', glow: '#6BFF4E' },
        jungle_jaguar: { coat: '#C98A3E', belly: '#F0E2C6', spots: '#2D1E13', leather: '#5A3A22', metal: '#D4A24C', scar: '#A67A68', glow: '#FF9E2C' },
        snow_leopard: { coat: '#D8D6CE', belly: '#F4F2EC', spots: '#4A4E59', leather: '#4D3B2E', metal: '#B8C4D0', scar: '#9E8580', glow: '#00E5FF' },
        albino_ghost: { coat: '#ECE9E1', belly: '#FAF8F3', spots: '#C9C4BA', leather: '#6B4932', metal: '#D4A24C', scar: '#B8958E', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_panther;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.195 * S,
        chestRy: 0.225 * S,
        hipY: 0.66 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        headLen: 0.30 * S,
        neckH: 0.24 * S,
        neckFwd: 0.22 * S,
        footClearY: 0.048 * S
    });

    const matCoat = makeMat('mat_panther_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_panther_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matSpots = makeMat('mat_panther_spots', 'secondary_trim', {
        color: pal.spots, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matLeather = makeMat('mat_panther_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_panther_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matClaw = makeMat('mat_panther_claw', 'organic_skin', {
        color: '#EAE3D2', roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matScar = makeMat('mat_panther_scar', 'cloth_accent', {
        color: pal.scar, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_panther_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalRosette = makeCanvasDecal('decal_panther_rosettes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const rosettes = [
            [0.20, 0.32, 0.075], [0.38, 0.24, 0.082], [0.56, 0.30, 0.078], [0.74, 0.28, 0.072],
            [0.26, 0.56, 0.084], [0.46, 0.50, 0.088], [0.66, 0.54, 0.080], [0.82, 0.52, 0.068],
            [0.34, 0.76, 0.068], [0.54, 0.74, 0.072], [0.72, 0.74, 0.062]
        ];
        ctx.strokeStyle = pal.spots;
        ctx.fillStyle = pal.spots;
        for (const [ux, uy, ur] of rosettes) {
            const cx = ux * w, cy = uy * h, rad = ur * Math.min(w, h);
            ctx.globalAlpha = colorway === 'obsidian_panther' ? 0.42 : 0.78;
            ctx.lineWidth = Math.max(4, rad * 0.26);
            ctx.beginPath();
            ctx.arc(cx, cy, rad * 0.82, 0.25, Math.PI * 1.15);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, rad * 0.82, Math.PI * 1.35, Math.PI * 2.05);
            ctx.stroke();
            ctx.globalAlpha = colorway === 'obsidian_panther' ? 0.25 : 0.45;
            ctx.beginPath();
            ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1.0;
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02, transparent: true, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_panther;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panther_coat) matByName.mat_panther_coat.color.set(p.coat);
        if (matByName.mat_panther_belly) matByName.mat_panther_belly.color.set(p.belly);
        if (matByName.mat_panther_spots) matByName.mat_panther_spots.color.set(p.spots);
        if (matByName.mat_panther_leather) matByName.mat_panther_leather.color.set(p.leather);
        if (matByName.mat_panther_metal) matByName.mat_panther_metal.color.set(p.metal);
        if (matByName.mat_panther_scar) matByName.mat_panther_scar.color.set(p.scar);
        if (matByName.mat_panther_glow) {
            matByName.mat_panther_glow.color.set(g);
            setDayEmissive(matByName.mat_panther_glow, g, 0.22);
            setNightEmissive(matByName.mat_panther_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.038 * S, {
        dorsalRidge: 0.045,
        sternalKeel: 0.10,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('panther_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.58, scaleY: 1.22, scaleZ: 1.18, seed: side === 'l' ? 11 : 17 });
        const scapMesh = makeMesh(`panther_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.035 * S, L.frontZ - 0.02 * S);
        scapMesh.rotation.set(0.18, sgn * 0.12, -sgn * 0.14);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.132 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.62, scaleY: 1.25, scaleZ: 1.32, seed: side === 'l' ? 23 : 29 });
        const haunchMesh = makeMesh(`panther_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy + 0.01 * S, L.rearZ + 0.01 * S);
        haunchMesh.rotation.set(-0.22, -sgn * 0.10, -sgn * 0.12);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.055 * S);
    }

    const bellyZs = [L.halfL * 0.48, 0.0, -L.halfL * 0.46];
    for (let i = 0; i < bellyZs.length; i++) {
        const z = bellyZs[i];
        const sl = torsoSpec.evalAtZ(z);
        const patchGeo = makeCurvedPatch(sl.rx * 1.18, L.len * 0.30, 0.014 * S, 3.2 / S, 0.45 / S, { segX: 6, segY: 3, oval: 0.85 });
        const patchMesh = makeMesh(`panther_belly_patch_${i}`, patchGeo, matBelly);
        patchMesh.position.set(0, sl.botY + 0.008 * S, z);
        patchMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patchMesh);
    }

    const dorsalZs = [L.halfL * 0.42, L.halfL * 0.14, -L.halfL * 0.16, -L.halfL * 0.44];
    for (let i = 0; i < dorsalZs.length; i++) {
        const z = dorsalZs[i];
        const pt = torsoSpec.evalSurfaceAt(z, 0, -0.006 * S);
        const tuftGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 0.52, scaleZ: 2.35, seed: 41 + i * 7 });
        const tuftMesh = makeMesh(`panther_dorsal_ridge_${i}`, tuftGeo, matSpots);
        tuftMesh.position.set(pt[0], pt[1], pt[2]);
        tuftMesh.rotation.set(-0.08, 0, 0);
        bodyPivot.add(tuftMesh);
    }

    for (const side of ['l', 'r']) {
        mountSurfaceDecal(`panther_flank_rosettes_${side}`, torsoMesh, decalRosette, [L.len * 0.54, L.chestRy * 1.05], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            offsetUV: [0, 0.015 * S],
            parent: bodyPivot
        });
    }

    for (let i = 0; i < 3; i++) {
        const zScar = L.frontZ - (0.045 - i * 0.028) * S;
        const fr = torsoSpec.evalSurfaceFrameAt(zScar, -1.18 + i * 0.08, -0.003 * S);
        const scarGeo = makeRoundedBox(0.008 * S, 0.072 * S, 0.009 * S, 0.003 * S, 1, 2.2);
        const scarMesh = makeMesh(`panther_shoulder_scar_${i}`, scarGeo, matScar);
        scarMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        scarMesh.rotation.set(0.32, 0.18, -0.42);
        bodyPivot.add(scarMesh);
    }

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.175 * S,
        snoutW: 0.098 * S,
        snoutH: 0.088 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.018 * S,
        cheekboneFlare: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'panther_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.115 * S,
        rMid: 0.098 * S,
        rTip: 0.082 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 2; i++) {
        const info = neckRes.evalNeckSurfaceAt(0.26 + i * 0.30, Math.PI, -0.006 * S);
        const ruffGeo = makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.12, scaleY: 0.58, scaleZ: 1.25, seed: 61 + i * 5 });
        const ruffMesh = makeMesh(`panther_throat_ruff_${i}`, ruffGeo, matBelly);
        ruffMesh.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        ruffMesh.rotation.set(info.rotX, 0, 0);
        info.bone.add(ruffMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('panther_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matCoat, primary: matCoat, trim: matSpots, horn: matClaw, teeth: matClaw },
        {
            faceHost: headOffset,
            archetypeRole: 'feline',
            irisColor: glowHex,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            fangPairs: 2,
            browFierceness: 0.72,
            attachCorrectives: true
        }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-20, 20] }
        }));
        const earOutGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.34, seed: side === 'l' ? 71 : 73 });
        const earOut = makeMesh(`panther_ear_outer_${side}`, earOutGeo, matSpots);
        earOut.position.set(sgn * 0.010 * S, 0.036 * S, -0.004 * S);
        earOut.rotation.set(-0.14, sgn * 0.26, -sgn * 0.24);
        earPivot.add(earOut);

        const earInGeo = makeSmoothBlob(0.031 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.76, scaleY: 1.05, scaleZ: 0.22, seed: side === 'l' ? 79 : 83 });
        const earIn = makeMesh(`panther_ear_inner_${side}`, earInGeo, matBelly);
        earIn.position.set(sgn * 0.011 * S, 0.034 * S, 0.005 * S);
        earIn.rotation.set(-0.14, sgn * 0.26, -sgn * 0.24);
        earPivot.add(earIn);

        if (side === 'l' && gearTier >= 1) {
            const ringPts = [];
            const rEarRing = 0.014 * S;
            for (let k = 0; k < 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rEarRing, Math.sin(a) * rEarRing, 0]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0036 * S, 10, 6, { closed: true });
            const ringMesh = makeMesh('panther_ear_ring_l', ringGeo, matMetal);
            ringMesh.position.set(0.036 * S, 0.048 * S, 0.002 * S);
            ringMesh.rotation.set(0.12, 0.65, 0.20);
            earPivot.add(ringMesh);
        }

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 76, -0.010 * S);
        const cheekGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.35, seed: side === 'l' ? 89 : 97 });
        const cheekMesh = makeMesh(`panther_cheek_ruff_${side}`, cheekGeo, matCoat);
        cheekMesh.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0.08, sgn * 0.35, -sgn * 0.18);
        headOffset.add(cheekMesh);
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeight = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);

        if (isFront) {
            frontLegLen = totalDrop;
        } else {
            rearLegLen = totalDrop;
            hockHeight = L.footClearY + totalDrop * 0.22 * Math.cos(a3);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.076 : 0.088) * S,
                rJoint: (isFront ? 0.048 : 0.052) * S,
                rEnd: 0.036 * S,
                chubbyFlare: 0.20,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matClaw, pad: matSpots
            }, { scale: S * 0.92 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (gearTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower',
                    yStartFrac: 0.48,
                    yEndFrac: 0.80,
                    clearance: 0.012 * S,
                    flareTop: 0.008 * S,
                    flareBot: 0.006 * S,
                    radialSeg: 10
                });
                const cuffMesh = makeMesh(`panther_leg_cuff_${prefix}${side}`, cuffGeo, matMetal);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'panther_tail',
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -0.24 * S],
            [0, -0.22 * S, -0.52 * S],
            [0, -0.08 * S, -0.78 * S]
        ],
        radii: [0.044 * S, 0.036 * S, 0.032 * S, 0.025 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 35], y: [-45, 45] }
        });
    }
    const tailTipGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.55, seed: 103 });
    const tailTip = makeMesh('panther_tail_tip', tailTipGeo, matSpots);
    tailRes.tipBone.add(tailTip);

    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.28, 0);
        const rCollar = collarInfo.radius + 0.014 * S;
        const collarPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            collarPts.push([Math.cos(a) * rCollar, Math.sin(a) * (rCollar * 1.06), 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap', aspect: 1.45 });
        const collarMesh = markNamedPart(makeMesh('panther_collar', collarGeo, matLeather));
        collarMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1], collarInfo.localPos[2]);
        collarMesh.rotation.set(0.35, 0, 0);
        collarInfo.bone.add(collarMesh);

        const tagMount = neckRes.evalNeckSurfaceAt(0.24, Math.PI, 0.024 * S);
        const tagFrameGeo = makeRoundedBox(0.042 * S, 0.048 * S, 0.016 * S, 0.008 * S, 1, 2.4);
        const tagFrame = makeMesh('panther_collar_tag', tagFrameGeo, matMetal);
        tagFrame.position.set(tagMount.localPos[0], tagMount.localPos[1] - 0.016 * S, tagMount.localPos[2] + 0.008 * S);
        tagFrame.rotation.set(tagMount.rotX * 0.5, 0, 0);
        tagMount.bone.add(tagFrame);

        const tagGemGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.006 * S, 1, 2.4);
        const tagGem = makeMesh('panther_collar_gem', tagGemGeo, matGlow);
        tagGem.position.set(0, 0, 0.006 * S);
        tagFrame.add(tagGem);
    }

    if (gearTier >= 2) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, -0.14 * S, 0.24 * S, {
            segZ: 10, segA: 14, spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.009 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('panther_stalker_harness', harnessGeo, matLeather)));

        const claspPt = torsoSpec.evalSurfaceAt(0.06 * S, 0, 0.028 * S);
        const claspGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.088 * S, 0.008 * S, 1, 2.4);
        const claspMesh = makeMesh('panther_harness_clasp', claspGeo, matMetal);
        claspMesh.position.set(claspPt[0], claspPt[1], claspPt[2]);
        bodyPivot.add(claspMesh);

        const pouchFr = torsoSpec.evalSurfaceFrameAt(-0.04 * S, -1.32, 0.012 * S);
        const pouchGeo = makeRoundedBox(0.044 * S, 0.082 * S, 0.115 * S, 0.014 * S, 1, 2.4);
        const pouchMesh = markNamedPart(makeMesh('panther_flank_pouch_r', pouchGeo, matLeather));
        pouchMesh.position.set(pouchFr.pos[0], pouchFr.pos[1], pouchFr.pos[2]);
        pouchMesh.rotation.set(0.06, -0.08, -0.22);
        bodyPivot.add(pouchMesh);

        const buckleGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4);
        const buckleMesh = makeMesh('panther_pouch_buckle_r', buckleGeo, matMetal);
        buckleMesh.position.set(-0.022 * S, 0.006 * S, 0);
        pouchMesh.add(buckleMesh);
    }

    if (gearTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.62, spanAngleDeg: 68, thickness: 0.010 * S, clearance: 0.012 * S, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('panther_spirit_chamfron', chamfronGeo, matMetal)));

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.040 * S);
        const browGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.4);
        const browGem = makeMesh('panther_brow_rune', browGemGeo, matGlow);
        browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
        headOffset.add(browGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFr = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, sgn * 1.12, 0.016 * S);
            const guardGeo = makeCurvedPatch(0.14 * S, 0.12 * S, 0.014 * S, 2.6 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.8 });
            const guardMesh = makeMesh(`panther_shoulder_guard_${side}`, guardGeo, matMetal);
            guardMesh.position.set(shFr.pos[0], shFr.pos[1], shFr.pos[2]);
            guardMesh.rotation.set(0.12, sgn * Math.PI * 0.5, -sgn * 0.24);
            bodyPivot.add(guardMesh);
        }

        const rTailRing = 0.038 * S;
        const tailRingPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            tailRingPts.push([Math.cos(a) * rTailRing, Math.sin(a) * rTailRing, 0]);
        }
        const tailRingGeo = makeTaperedTube(tailRingPts, 0.008 * S, 12, 6, { closed: true });
        const tailRing = makeMesh('panther_tail_band', tailRingGeo, matMetal);
        tailRes.bones[1].add(tailRing);
    }

    const seatPt = torsoSpec.evalSurfaceAt(0.02 * S, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.115 * S, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_panther_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_panther_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}