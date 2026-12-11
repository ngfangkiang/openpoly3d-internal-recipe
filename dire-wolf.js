// Asset: dire_wolf | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// 3-zone countershaded dire wolf with articulated jaw/ears, layered mane ruff, and progressive war-wolf armor.

export const meta = {
    id: 'dire_wolf',
    name: 'Dire Wolf',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['wolf', 'dire_wolf', 'canine', 'predator', 'fantasy', 'quadruped', 'wild'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_timber', options: ['frost_timber', 'ash_shadow', 'blood_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.34, min: 1.18, max: 1.52, step: 0.06 },
        maneScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Timber Alpha', values: { colorway: 'frost_timber', accentColor: '', bodyLength: 1.34, maneScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Timber Wolf', values: { colorway: 'frost_timber', accentColor: '', bodyLength: 1.18, maneScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon War-Wolf', values: { colorway: 'blood_moon', accentColor: '', bodyLength: 1.52, maneScale: 1.30, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Ash Shadow Stalker', values: { colorway: 'ash_shadow', accentColor: '#00E5FF', bodyLength: 1.38, maneScale: 1.10, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Lone Alpha', values: { colorway: 'blood_moon', accentColor: '#FF9E2C', bodyLength: 1.44, maneScale: 1.20, armorTier: 0, nightMode: false, scale: 1.10 } }
    },
    relatedAssets: ['arctic_wolf_pup', 'nordic_wolf_rider', 'pine_forest_den', 'wolf_fang_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeCurvedPatch, makeSmoothBlob, makeBeveledExtrude, makeLatheProfile, makeRoundedBox,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_timber', 'ash_shadow', 'blood_moon'], 'frost_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.52, 1.34);
    const maneScale = clamp(options.maneScale, 0.75, 1.30, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, maneScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        frost_timber: { coat: '#68707C', dorsal: '#353B45', ventral: '#DDD5C7', leather: '#5A3A22', iron: '#4B5360', brass: '#D4A24C', claw: '#CFC6B4', rune: '#FF9E2C' },
        ash_shadow: { coat: '#2F343E', dorsal: '#1A1E26', ventral: '#7D8592', leather: '#3B2820', iron: '#6E7887', brass: '#B8C4D0', claw: '#A6ADB8', rune: '#00E5FF' },
        blood_moon: { coat: '#5C4842', dorsal: '#2D2220', ventral: '#C9B8A8', leather: '#4D2C1E', iron: '#3A414A', brass: '#D4A24C', claw: '#D4C8B4', rune: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_timber;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.29 * S,
        hipY: 0.74 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.33 * S,
        saddleZ: 0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.34 * S,
        neckFwd: 0.32 * S,
        maneScale
    });

    const matCoat = makeMat('mat_wolf_coat', 'organic_skin', { color: pal.coat, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matDorsal = makeMat('mat_wolf_dorsal', 'cloth_accent', { color: pal.dorsal, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVentral = makeMat('mat_wolf_ventral', 'organic_skin', { color: pal.ventral, roughness: 0.80, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matClaw = makeMat('mat_wolf_claw', 'secondary_trim', { color: pal.claw, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone' });
    const matIron = makeMat('mat_wolf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wolf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRune = makeMat('mat_wolf_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matPackCrest = makeCanvasDecal('mat_wolf_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#2B2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.12);
        ctx.lineTo(cx + r * 0.14, cy + r * 0.52);
        ctx.lineTo(cx, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.14, cy + r * 0.52);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.12);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35, emissive: runeHex, dayEmissiveIntensity: 0.12, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_timber;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_wolf_coat) matByName.mat_wolf_coat.color.set(p.coat);
        if (matByName.mat_wolf_dorsal) matByName.mat_wolf_dorsal.color.set(p.dorsal);
        if (matByName.mat_wolf_ventral) matByName.mat_wolf_ventral.color.set(p.ventral);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_iron) matByName.mat_wolf_iron.color.set(p.iron);
        if (matByName.mat_wolf_brass) matByName.mat_wolf_brass.color.set(p.brass);
        if (matByName.mat_wolf_claw) matByName.mat_wolf_claw.color.set(p.claw);
        if (matByName.mat_wolf_rune) {
            matByName.mat_wolf_rune.color.set(g);
            setDayEmissive(matByName.mat_wolf_rune, g, 0.20);
            setNightEmissive(matByName.mat_wolf_rune, g, 1.40);
        }
    });

    // 1. Root & 3-Zone Countershaded Muscular Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.86, 0.045 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.14, bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.16, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Dark dorsal fur mantle
    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.62, L.halfL * 0.56, {
        thickness: 0.014 * S, clearance: 0.004 * S, spanAngleDeg: 78
    });
    bodyPivot.add(markNamedPart(makeMesh('wolf_dorsal_mantle', mantleGeo, matDorsal)));

    // Warm cream ventral belly/chest countershading patches (strictly inside [-0.72*halfL, +0.72*halfL])
    for (let i = 0; i < 3; i++) {
        const zPatch = (-0.50 + i * 0.48) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPatch);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.15, L.len * 0.24, 0.012 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.72 });
        const bellyMesh = makeMesh(`wolf_ventral_patch_${i}`, bellyGeo, matVentral);
        bellyMesh.position.set(0, sl.botY + 0.004 * S, zPatch);
        bellyMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyMesh);
    }

    // Chest fur bib tufts
    for (let i = 0; i < 3; i++) {
        const ang = (i - 1) * 0.36;
        const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.70, Math.PI + ang, -0.008 * S);
        const bibGeo = makeSmoothBlob(0.068 * S * L.maneScale, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.72, seed: 31 + i });
        const bib = makeMesh(`wolf_chest_bib_${i}`, bibGeo, matVentral);
        bib.position.set(...pt);
        bib.rotation.set(0.32, ang * 0.5, (rand() - 0.5) * 0.12);
        bodyPivot.add(bib);
    }

    // Static muscular scapula & haunch masses blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.65, scaleY: 1.25, scaleZ: 1.15, seed: 11 });
        const scap = makeMesh(`wolf_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.122 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.68, scaleY: 1.22, scaleZ: 1.20, seed: 23 });
        const haunch = makeMesh(`wolf_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
    }

    // 2. Neck, Layered Dire Wolf Mane Ruff & Head
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.118 * S,
        snoutH: 0.112 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.030 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'wolf_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.175 * S, rMid: 0.145 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal hackles along neck (via evalNeckAt, never +Y on tipBone)
    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.18;
        const info = neckRes.evalNeckAt(u, 0.006 * S);
        const hSize = (0.068 - i * 0.008) * S * L.maneScale;
        const hackleGeo = makeSmoothBlob(hSize, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.78, scaleY: 1.35, scaleZ: 1.25, seed: 41 + i });
        const hackle = makeMesh(`wolf_hackle_${i}`, hackleGeo, matDorsal);
        hackle.position.set(...info.localPos);
        hackle.rotation.set(-0.42 + (rand() - 0.5) * 0.1, 0, (rand() - 0.5) * 0.12);
        info.bone.add(hackle);
    }

    // Lateral & ventral throat ruff tufts via evalNeckSurfaceAt
    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.22;
        for (const [tag, ang, matRuff] of [['l', Math.PI * 0.56, matDorsal], ['r', -Math.PI * 0.56, matDorsal], ['v', Math.PI, matVentral]]) {
            const surf = neckRes.evalNeckSurfaceAt(u, ang, -0.010 * S);
            const rTuft = (0.064 - i * 0.008) * S * L.maneScale;
            const tuftGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.20, scaleZ: 1.15, seed: 60 + i });
            const tuft = makeMesh(`wolf_ruff_${tag}_${i}`, tuftGeo, matRuff);
            tuft.position.set(...surf.localPos);
            tuft.rotation.set(surf.rotX * 0.4, 0, ang === Math.PI ? 0 : (ang > 0 ? -0.35 : 0.35));
            surf.bone.add(tuft);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wolf_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matDorsal, horn: matClaw, teeth: matClaw
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox',
        irisColor: runeHex, pupilShape: 'slit', browFierceness: 0.82,
        hasArticulatedJaw: true, fangPairs: 2, attachCorrectives: true
    });

    // Cupped articulated canine ears (thin <= 0.016*S depth) + Hero Asymmetric Accent #1 (notched right ear with brass ring)
    const earOuterPts = [[-0.044 * S, 0], [0.044 * S, 0], [0.026 * S, 0.088 * S], [0, 0.142 * S], [-0.026 * S, 0.088 * S]];
    const earInnerPts = [[-0.026 * S, 0.012 * S], [0.026 * S, 0.012 * S], [0.014 * S, 0.072 * S], [0, 0.106 * S], [-0.014 * S, 0.072 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.016 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 18], z: [-24, 24] }
        }));
        const earTilt = side === 'r' ? -0.34 : 0.22;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.24, earTilt], [0, 0, 0], { isPreview: false });
        const outerGeo = makeBeveledExtrude(earOuterPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        earOff.add(makeMesh(`wolf_ear_outer_${side}`, outerGeo, matDorsal));
        const innerGeo = makeBeveledExtrude(earInnerPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const innerEar = makeMesh(`wolf_ear_inner_${side}`, innerGeo, matVentral);
        innerEar.position.set(0, 0, 0.008 * S);
        earOff.add(innerEar);

        if (side === 'r') {
            const rEarRing = 0.013 * S;
            const ringPts = [[0, -0.004 * S], [rEarRing, -0.004 * S], [rEarRing, 0.004 * S], [0, 0.004 * S]];
            const earRing = makeMesh('wolf_ear_ring_r', makeLatheProfile(ringPts, 12), matBrass);
            earRing.position.set(-0.028 * S, 0.074 * S, 0.002 * S);
            earRing.rotation.set(Math.PI * 0.5, 0, 0.35);
            earOff.add(earRing);
        }
    }

    // Cheek fur ruffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ckPos = evalCreatureHeadPoint(headSpec, 0.34, sgn * 94, -0.010 * S);
        const ckGeo = makeSmoothBlob(0.052 * S * L.maneScale, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.35, seed: 73 + sgn });
        const ck = makeMesh(`wolf_cheek_ruff_${side}`, ckGeo, matVentral);
        ck.position.set(...ckPos);
        ck.rotation.set(0.12, sgn * 0.42, 0);
        headOffset.add(ck);
    }

    // 3. Digitigrade Quadruped Legs (Strict +X Sign Law)
    const deg = Math.PI / 180;
    const frontLegs = [];
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeight = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeight = totalDrop * 0.22 * Math.cos(a3) + 0.052 * S;
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.095 : 0.105) * S,
                rJoint: 0.064 * S,
                rEnd: 0.048 * S,
                chubbyFlare: 0.18,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matVentral, claw: matClaw, pad: matDorsal
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront) frontLegs.push({ side, leg });
        }
    }

    // 4. Bushy Skinned Wolf Tail + Cream Tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'terrestrial', name: 'wolf_tail', zAttach: -L.halfL * 0.82,
        points: [[0, 0, 0], [0, -0.04 * S, -0.22 * S], [0, -0.10 * S, -0.44 * S], [0, -0.04 * S, -0.64 * S]],
        radii: [0.056 * S, 0.088 * S * L.maneScale, 0.074 * S * L.maneScale, 0.026 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 34], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.046 * S * L.maneScale, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.85, scaleY: 0.90, scaleZ: 1.55, seed: 91 });
    const tailTip = makeMesh('wolf_tail_tip', tailTipGeo, matVentral);
    tailTip.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(tailTip);

    // 5. Progressive Structure Knob: Armor & Expedition Gear (armorTier 0..3)
    if (armorTier >= 1) {
        // Spiked leather collar with central brass/runic pack medallion
        const collarBase = neckRes.evalNeckSurfaceAt(0.18, Math.PI, 0.008 * S);
        const rCollar = collarBase.radius + 0.016 * S;
        const collarStrap = makeMesh('wolf_collar_band', makeLatheProfile([
            [rCollar - 0.014 * S, -0.024 * S], [rCollar, -0.024 * S],
            [rCollar, 0.024 * S], [rCollar - 0.014 * S, 0.024 * S]
        ], 18), matLeather);
        collarStrap.position.set(0, 0.04 * S, 0.03 * S);
        collarStrap.rotation.set(0.45, 0, 0);
        neckRes.bones[0].add(collarStrap);

        for (let i = 0; i < 5; i++) {
            const ang = ((i - 2) / 2.2) * Math.PI * 0.72;
            const spikeGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.004 * S, 0.028 * S], [0, 0.036 * S]], 8);
            const spike = makeMesh(`wolf_collar_spike_${i}`, spikeGeo, matIron);
            spike.position.set(Math.sin(ang) * (rCollar - 0.004 * S), 0, Math.cos(ang) * (rCollar - 0.004 * S));
            spike.rotation.set(Math.PI * 0.5, 0, -ang);
            collarStrap.add(spike);
        }

        const medHost = makeMesh('wolf_collar_medallion', makeLatheProfile([
            [0, -0.008 * S], [0.034 * S, -0.008 * S], [0.036 * S, 0.006 * S], [0, 0.008 * S]
        ], 14), matBrass);
        medHost.position.set(0, -0.018 * S, rCollar + 0.006 * S);
        medHost.rotation.set(Math.PI * 0.5, 0, 0);
        collarStrap.add(medHost);
        mountSurfaceDecal('wolf_collar_crest', medHost, matPackCrest, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        // Hero Asymmetric Accent #2: Conformed expedition flank roll on right flank
        buildSaddleBedroll('wolf_flank_roll_r', torsoSpec, { cloth: matLeather, strap: matDorsal, buckle: matBrass }, {
            scale: S * 0.76, zCenter: -0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        // Conformed iron chamfron + proud brow rune gem
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.76, clearance: 0.012 * S, spanAngleDeg: 70, thickness: 0.012 * S, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('wolf_chamfron', chamfronGeo, matIron)));
        const gemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.044 * S);
        const browGem = makeMesh('wolf_brow_rune', makeRoundedBox(0.028 * S, 0.018 * S, 0.034 * S, 0.006 * S, 1, 2.4), matRune);
        browGem.position.set(...gemPt);
        headOffset.add(browGem);

        // Asymmetric heavy left shoulder pauldron
        const pauldronFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ * 0.82, Math.PI * 0.36, 0.016 * S);
        const pauldronGeo = makeCurvedPatch(0.18 * S, 0.20 * S, 0.016 * S, 1.4 / S, 0.9 / S, { segX: 6, segY: 4, oval: 0.65 });
        const pauldron = markNamedPart(makeMesh('wolf_pauldron_l', pauldronGeo, matIron));
        pauldron.position.set(...pauldronFrame.pos);
        pauldron.rotation.set(0.18, Math.PI * 0.42, -0.22);
        bodyPivot.add(pauldron);

        // Foreleg iron bracer cuffs
        for (const { side, leg } of frontLegs) {
            const cuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                clearance: 0.010 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
            });
            const cuff = makeMesh(`wolf_foreleg_cuff_${side}`, cuffGeo, matIron);
            leg.lowerAttachFrame.add(cuff);
        }
    }

    if (armorTier >= 3) {
        // Full war-wolf iron barding pad (clear of rider_seat center) + stepped brass trim + croup armor
        const bardingGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.018 * S, clearance: 0.016 * S, spanAngleDeg: 108
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_war_barding', bardingGeo, matIron)));

        const trimGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.20 * S, {
            thickness: 0.010 * S, clearance: 0.036 * S, spanAngleDeg: 86
        });
        bodyPivot.add(makeMesh('wolf_barding_trim', trimGeo, matBrass));

        const croupArmorGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, -0.28 * S, {
            thickness: 0.015 * S, clearance: 0.014 * S, spanAngleDeg: 88
        });
        bodyPivot.add(markNamedPart(makeMesh('wolf_croup_armor', croupArmorGeo, matIron)));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const runeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ, sgn * Math.PI * 0.44, 0.038 * S);
            const runeBoss = makeMesh(`wolf_flank_rune_${side}`, makeRoundedBox(0.016 * S, 0.044 * S, 0.068 * S, 0.005 * S, 1, 2.4), matRune);
            runeBoss.position.set(...runeFrame.pos);
            bodyPivot.add(runeBoss);
        }
    }

    // 6. Standard Sockets & Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 3 ? 0.050 : 0.022) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_wolf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_wolf_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            riderPelvisPitchDeg: 0
        }
    });
}