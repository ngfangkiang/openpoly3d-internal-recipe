// Asset: leopard | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Lithe savanna leopard with feline craniofacial loft, 3-zone countershading, rosette decals, digitigrade paws, and sweeping S-curve tail.

export const meta = {
    id: 'leopard',
    name: 'Savanna Leopard',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets'],
    sceneTags: ['leopard', 'big_cat', 'feline', 'savanna', 'wildlife', 'predator', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'savanna_gold', options: ['savanna_gold', 'snow_leopard', 'black_panther'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.02, max: 1.34, step: 0.04 },
        tailLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.12, step: 0.05 },
        gearTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Savanna Gold', values: { colorway: 'savanna_gold', accentColor: '', bodyLength: 1.18, tailLength: 0.92, gearTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Cub Stalker', values: { colorway: 'savanna_gold', accentColor: '', bodyLength: 1.02, tailLength: 0.72, gearTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Snow Leopard', values: { colorway: 'snow_leopard', accentColor: '#00E5FF', bodyLength: 1.34, tailLength: 1.12, gearTier: 2, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Black Panther', values: { colorway: 'black_panther', accentColor: '#00E5FF', bodyLength: 1.22, tailLength: 0.98, gearTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Alpine Snow Ghost', values: { colorway: 'snow_leopard', accentColor: '#FF9E2C', bodyLength: 1.10, tailLength: 1.08, gearTier: 0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['acacia_savanna_tree', 'savanna_rock_outcrop', 'african_lion', 'gazelle_antelope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['savanna_gold', 'snow_leopard', 'black_panther'], 'savanna_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.02, 1.34, 1.18);
    const tailLength = clamp(options.tailLength, 0.72, 1.12, 0.92);
    const gearTier = clampInt(options.gearTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailLength, gearTier, nightMode, scale: S });

    const PALETTES = {
        savanna_gold: {
            coat: '#D99B43', belly: '#F4E5C8', dark: '#2E2219', rosetteInner: '#A86B24',
            earInner: '#D69984', claw: '#EDE4D3', leather: '#5A3A22', metal: '#D4A24C',
            eye: '#FF9E2C', gem: '#FF9E2C'
        },
        snow_leopard: {
            coat: '#D5D8DC', belly: '#F2F4F7', dark: '#3E4550', rosetteInner: '#98A1AE',
            earInner: '#C9A8A8', claw: '#E6E9EE', leather: '#4B505C', metal: '#B8C4D0',
            eye: '#7CE0FF', gem: '#00E5FF'
        },
        black_panther: {
            coat: '#262932', belly: '#373C47', dark: '#13151B', rosetteInner: '#1B1E26',
            earInner: '#5E4B52', claw: '#D4CFC7', leather: '#3B2820', metal: '#C69546',
            eye: '#32E685', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.savanna_gold;
    const gemHex = resolveHex(accentColor, pal.gem);
    const eyeHex = resolveHex(accentColor, pal.eye);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        tailLen: tailLength * S,
        chestRx: 0.205 * S,
        chestRy: 0.225 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.33 * S,
        neckH: 0.25 * S,
        neckFwd: 0.24 * S,
        headLen: 0.32 * S,
        craniumW: 0.175 * S,
        craniumH: 0.165 * S,
        snoutW: 0.095 * S,
        snoutH: 0.088 * S,
        snoutDrop: 0.018 * S,
        gearTier
    });

    const matCoat = makeMat('mat_leopard_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_leopard_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_leopard_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.02
    });
    const matEarInner = makeMat('mat_leopard_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.62, metalness: 0.02
    });
    const matClaw = makeMat('mat_leopard_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_leopard_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_leopard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_leopard_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const rosetteMat = makeCanvasDecal('mat_leopard_rosettes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const spots = [
            [0.20, 0.22, 0.085], [0.42, 0.18, 0.095], [0.66, 0.24, 0.088], [0.82, 0.34, 0.072],
            [0.16, 0.46, 0.080], [0.35, 0.44, 0.105], [0.58, 0.48, 0.102], [0.78, 0.58, 0.082],
            [0.24, 0.72, 0.086], [0.48, 0.74, 0.094], [0.70, 0.78, 0.078], [0.32, 0.88, 0.055],
            [0.56, 0.30, 0.068], [0.85, 0.18, 0.052], [0.12, 0.66, 0.050]
        ];
        for (let i = 0; i < spots.length; i++) {
            const [ux, uy, rad] = spots[i];
            const cx = ux * w;
            const cy = uy * h;
            const rOuter = rad * w;
            ctx.fillStyle = pal.rosetteInner;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = pal.dark;
            ctx.lineWidth = Math.max(4, rOuter * 0.34);
            ctx.lineCap = 'round';
            const arcs = 3;
            const baseAng = i * 1.15;
            for (let a = 0; a < arcs; a++) {
                const startA = baseAng + (a * Math.PI * 2) / arcs;
                ctx.beginPath();
                ctx.arc(cx, cy, rOuter * 0.82, startA, startA + 1.35);
                ctx.stroke();
            }
        }
    }, { width: 256, height: 256, transparent: true, alphaTest: 0.35, roughness: 0.58, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.savanna_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_leopard_coat) matByName.mat_leopard_coat.color.set(p.coat);
        if (matByName.mat_leopard_belly) matByName.mat_leopard_belly.color.set(p.belly);
        if (matByName.mat_leopard_dark) matByName.mat_leopard_dark.color.set(p.dark);
        if (matByName.mat_leopard_ear_inner) matByName.mat_leopard_ear_inner.color.set(p.earInner);
        if (matByName.mat_leopard_claw) matByName.mat_leopard_claw.color.set(p.claw);
        if (matByName.mat_leopard_leather) matByName.mat_leopard_leather.color.set(p.leather);
        if (matByName.mat_leopard_metal) matByName.mat_leopard_metal.color.set(p.metal);
        if (matByName.mat_leopard_gem) {
            matByName.mat_leopard_gem.color.set(g);
            setDayEmissive(matByName.mat_leopard_gem, g, 0.22);
            setNightEmissive(matByName.mat_leopard_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.032 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.035,
        sternalKeel: 0.09,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('leopard_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatch = makeMesh(
        'leopard_belly_patch',
        makeCurvedPatch(sMid.rx * 1.18, L.len * 0.64, 0.016 * S, 1.45, 0.25, { segX: 6, segY: 3, oval: 0.85 }),
        matBelly
    );
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`leopard_scapula_${side}`, makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.65, scaleY: 1.12, scaleZ: 1.05, amp: 0.04 }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.025 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.05 * S);

        const haunch = makeMesh(`leopard_haunch_${side}`, makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.18, scaleZ: 1.16, amp: 0.04 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.015 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);
    }

    mountSurfaceDecal('leopard_rosette_decal_l', torsoMesh, rosetteMat, [L.len * 0.54, L.chestRy * 1.15], {
        face: '+x', surfaceOffset: 0.0048, conformToSurface: 'auto', offsetUV: [-0.03 * S, 0.01 * S], parent: bodyPivot
    });
    mountSurfaceDecal('leopard_rosette_decal_r', torsoMesh, rosetteMat, [L.len * 0.54, L.chestRy * 1.15], {
        face: '-x', surfaceOffset: 0.0048, conformToSurface: 'auto', offsetUV: [0.03 * S, 0.01 * S], parent: bodyPivot
    });
    mountSurfaceDecal('leopard_rosette_decal_top', torsoMesh, rosetteMat, [L.chestRx * 1.15, L.len * 0.52], {
        face: '+y', surfaceOffset: 0.0048, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.014 * S,
        cheekboneFlare: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'leopard_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.125 * S,
        rMid: 0.108 * S,
        rTip: 0.088 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 2; i++) {
        const u = 0.25 + i * 0.36;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const throatBib = makeMesh(`leopard_throat_fur_${i}`, makeSmoothBlob(0.056 * S, { wSeg: 8, hSeg: 6, scaleX: 1.12, scaleY: 0.55, scaleZ: 1.25 }), matBelly);
        throatBib.position.set(...info.localPos);
        throatBib.rotation.x = info.rotX;
        info.bone.add(throatBib);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('leopard_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat,
        primary: matCoat,
        trim: matDark,
        horn: matClaw,
        teeth: matClaw
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: eyeHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2,
        browFierceness: 0.42
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.008 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-26, 26] }
        }));
        const earOuter = makeMesh(`leopard_ear_outer_${side}`, makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.88, scaleY: 1.05, scaleZ: 0.44 }), matDark);
        earOuter.position.set(sgn * 0.012 * S, 0.026 * S, -0.004 * S);
        earOuter.rotation.set(-0.18, sgn * 0.28, -sgn * 0.26);
        earPivot.add(earOuter);

        const earInner = makeMesh(`leopard_ear_inner_${side}`, makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 0.90, scaleZ: 0.30 }), matEarInner);
        earInner.position.set(sgn * 0.014 * S, 0.025 * S, 0.006 * S);
        earInner.rotation.set(-0.18, sgn * 0.28, -sgn * 0.26);
        earPivot.add(earInner);

        const earSpot = makeMesh(`leopard_ear_spot_${side}`, makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, scaleX: 0.95, scaleY: 0.85, scaleZ: 0.35 }), matBelly);
        earSpot.position.set(sgn * 0.010 * S, 0.028 * S, -0.018 * S);
        earSpot.rotation.set(-0.18, sgn * 0.28, -sgn * 0.26);
        earPivot.add(earSpot);

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 78, -0.006 * S);
        const cheekRuff = makeMesh(`leopard_cheek_ruff_${side}`, makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.82, scaleZ: 1.18 }), matBelly);
        cheekRuff.position.set(...cheekPt);
        cheekRuff.rotation.y = sgn * 0.22;
        headOffset.add(cheekRuff);

        const browPt = evalCreatureHeadPoint(headSpec, 0.42, sgn * 24, 0.002 * S);
        const browSpot = makeMesh(`leopard_brow_mark_${side}`, makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, scaleX: 0.7, scaleY: 0.5, scaleZ: 1.4 }), matDark);
        browSpot.position.set(...browPt);
        headOffset.add(browSpot);
    }

    const scarPt = evalCreatureHeadPoint(headSpec, 0.56, 36, 0.003 * S);
    const browScar = makeMesh('leopard_brow_scar_l', makeRoundedBox(0.006 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.2), matEarInner);
    browScar.position.set(...scarPt);
    browScar.rotation.set(0.25, 0.35, -0.42);
    headOffset.add(browScar);

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    const legRefs = {};
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.074 : 0.082) * S,
                rJoint: 0.052 * S,
                rEnd: 0.040 * S,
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
            legRefs[`${prefix}${side}`] = leg;
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matClaw, pad: matDark
            }, { scale: S * 0.86 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'leopard_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.14 * S, -L.tailLen * 0.30],
            [0, -0.22 * S, -L.tailLen * 0.68],
            [0, -0.06 * S, -L.tailLen]
        ],
        radii: [0.044 * S, 0.038 * S, 0.034 * S, 0.030 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 35], y: [-45, 45] } });
        const rBand = (0.041 - i * 0.004) * S;
        const ringGeo = makeLatheProfile([
            [0, -0.016 * S], [rBand, -0.014 * S], [rBand * 1.06, 0], [rBand, 0.014 * S], [0, 0.016 * S]
        ], 10);
        const ringMesh = makeMesh(`leopard_tail_ring_${i}`, ringGeo, matDark);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, -0.01 * S, -0.04 * S);
        b.add(ringMesh);
    }
    const tailTip = makeMesh('leopard_tail_tip', makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.35 }), matDark);
    tailRes.tipBone.add(tailTip);

    if (gearTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.32, 0);
        const rCollar = collarInfo.radius * 1.08;
        const collarPts = [];
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            collarPts.push([
                collarInfo.localPos[0] + Math.sin(ang) * rCollar,
                collarInfo.localPos[1] + Math.cos(ang) * rCollar * 1.05,
                collarInfo.localPos[2]
            ]);
        }
        const collarMesh = markNamedPart(makeMesh('leopard_tracker_collar', makeTaperedTube(collarPts, 0.016 * S, 16, 8, { closed: true, profile: 'strap', aspect: 0.65 }), matLeather));
        collarInfo.bone.add(collarMesh);

        const tagInfo = neckRes.evalNeckSurfaceAt(0.32, Math.PI * 0.78, 0.014 * S);
        const medGeo = makeLatheProfile([
            [0, -0.006 * S], [0.026 * S, -0.006 * S], [0.028 * S, 0], [0.026 * S, 0.006 * S], [0, 0.006 * S]
        ], 12);
        const medallion = markNamedPart(makeMesh('leopard_collar_medallion', medGeo, matMetal));
        medallion.position.set(...tagInfo.localPos);
        medallion.rotation.set(tagInfo.rotX + Math.PI * 0.5, 0.35, 0);
        tagInfo.bone.add(medallion);

        const gemGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0 });
        const gemMesh = makeMesh('leopard_collar_gem', gemGeo, matGem);
        gemMesh.position.set(0, 0.007 * S, 0);
        medallion.add(gemMesh);

        const fangGeo = makeLatheProfile([
            [0, 0], [0.009 * S, -0.006 * S], [0.006 * S, -0.024 * S], [0, -0.042 * S]
        ], 8);
        const fangCharm = makeMesh('leopard_fang_charm', fangGeo, matClaw);
        fangCharm.position.set(0.028 * S, -0.012 * S, 0.006 * S);
        fangCharm.rotation.z = 0.25;
        medallion.add(fangCharm);
    }

    if (gearTier >= 2) {
        const browArmor = markNamedPart(makeMesh('leopard_brow_armor', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.66, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 68, crestHeight: 0.008 * S
        }), matMetal));
        headOffset.add(browArmor);

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.032 * S);
        const browGem = makeMesh('leopard_brow_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.007 * S, 1, 2.4), matGem);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * 1.12, 0.004 * S);
            const pauldron = makeMesh(`leopard_shoulder_plate_${side}`, makeCurvedPatch(0.14 * S, 0.12 * S, 0.014 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.9 }), matMetal);
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(pauldron);

            const legF = legRefs[`f${side}`];
            const cuffGeo = makeConformedLimbCuff(legF, { segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
            legF.lowerAttachFrame.add(makeMesh(`leopard_foreleg_cuff_${side}`, cuffGeo, matLeather));
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(0, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.58, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.02 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_leopard_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_leopard_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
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
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.22 + 0.052 * S).toFixed(4))
        }
    });
}