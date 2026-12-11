// Asset: wandering_merchant_pack_mule | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature | Pivot: bottom-center
// Wandering merchant pack mule with long upright ears, sawbuck pack-saddle, merchant panniers, bedroll & swinging lantern.

export const meta = {
    id: 'wandering_merchant_pack_mule',
    name: 'Wandering Merchant Pack Mule',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_carrier'],
    sceneTags: ['mount', 'mule', 'merchant', 'caravan', 'pack_animal', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'caravan_dun', options: ['caravan_dun', 'bazaar_dapple', 'night_smuggler'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.24, max: 1.54, step: 0.06 },
        earLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        cargoTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Caravan Pack Mule', values: { colorway: 'caravan_dun', accentColor: '', bodyLength: 1.38, earLength: 1.0, cargoTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unladen Trail Mule', values: { colorway: 'caravan_dun', accentColor: '', bodyLength: 1.24, earLength: 0.9, cargoTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bazaar Hauler', values: { colorway: 'bazaar_dapple', accentColor: '', bodyLength: 1.54, earLength: 1.15, cargoTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Night Courier', values: { colorway: 'night_smuggler', accentColor: '#FF9E2C', bodyLength: 1.40, earLength: 1.05, cargoTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Saddled Mule', values: { colorway: 'bazaar_dapple', accentColor: '#00E5FF', bodyLength: 1.34, earLength: 1.1, cargoTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wandering_merchant_npc', 'caravan_supply_wagon', 'bazaar_spice_stall', 'brass_travel_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        makeStrutBetween, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        createCreatureTorsoSpec, blendSeamNormals, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['caravan_dun', 'bazaar_dapple', 'night_smuggler'], 'caravan_dun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.24, 1.54, 1.38);
    const earLength = clamp(options.earLength, 0.85, 1.2, 1.0);
    const cargoTier = clampInt(options.cargoTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earLength, cargoTier, nightMode, scale: S });

    const PALETTES = {
        caravan_dun: { coat: '#8E7358', belly: '#D9C8B2', mane: '#33261E', blanket: '#B83A3A', blanketTrim: '#D4A24C', leather: '#5A3A22', wood: '#8C5B32', brass: '#D4A24C', iron: '#3C424A', glow: '#FF9E2C' },
        bazaar_dapple: { coat: '#8B9098', belly: '#DDE1E6', mane: '#2A2D34', blanket: '#2C6C6E', blanketTrim: '#E0AE48', leather: '#6A4426', wood: '#9C6B3F', brass: '#DFA947', iron: '#434A54', glow: '#FFAA3B' },
        night_smuggler: { coat: '#4A4340', belly: '#877C76', mane: '#1F1B1A', blanket: '#3B365E', blanketTrim: '#C9963E', leather: '#3C271C', wood: '#664326', brass: '#C79642', iron: '#2F353D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.caravan_dun;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.32 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.45 * S,
        headPitch: 0.82,
        neckH: 0.50 * S,
        neckFwd: 0.33 * S,
        earLen: 0.24 * earLength * S,
        cargoTier
    });

    const matCoat = makeMat('mat_mule_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_mule_belly', 'organic_skin', { color: pal.belly, roughness: 0.66, metalness: 0.02 });
    const matMane = makeMat('mat_mule_mane', 'cloth_accent', { color: pal.mane, roughness: 0.84, metalness: 0.02 });
    const matBlanket = makeMat('mat_mule_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matTrimCloth = makeMat('mat_mule_trim_cloth', 'cloth_accent', { color: pal.blanketTrim, roughness: 0.82, metalness: 0.04 });
    const matLeather = makeMat('mat_mule_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_mule_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_mule_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_mule_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84 });
    const matHoof = makeMat('mat_mule_hoof', 'stone_mineral', { color: '#352D28', roughness: 0.78, metalness: 0.04, microKind: 'horn_bone' });
    const matRope = makeMat('mat_mule_rope', 'cloth_accent', { color: '#C9AE7E', roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#FFF2D6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_merchant_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2518';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#F6D77E';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.moveTo(cx - r * 0.46, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.46, cy - r * 0.24);
        ctx.stroke();
        for (const sx of [-1, 1]) {
            const px = cx + sx * r * 0.42;
            ctx.beginPath();
            ctx.moveTo(px, cy - r * 0.24);
            ctx.lineTo(px - r * 0.14, cy + r * 0.14);
            ctx.lineTo(px + r * 0.14, cy + r * 0.14);
            ctx.closePath();
            ctx.stroke();
        }
        ctx.fillStyle = '#E0B24C';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', cx, cy + r * 0.72, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.caravan_dun;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mule_coat) matByName.mat_mule_coat.color.set(p.coat);
        if (matByName.mat_mule_belly) matByName.mat_mule_belly.color.set(p.belly);
        if (matByName.mat_mule_mane) matByName.mat_mule_mane.color.set(p.mane);
        if (matByName.mat_mule_blanket) matByName.mat_mule_blanket.color.set(p.blanket);
        if (matByName.mat_mule_trim_cloth) matByName.mat_mule_trim_cloth.color.set(p.blanketTrim);
        if (matByName.mat_mule_leather) matByName.mat_mule_leather.color.set(p.leather);
        if (matByName.mat_mule_wood) matByName.mat_mule_wood.color.set(p.wood);
        if (matByName.mat_mule_brass) matByName.mat_mule_brass.color.set(p.brass);
        if (matByName.mat_mule_iron) matByName.mat_mule_iron.color.set(p.iron);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.98, 0.03 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.10, bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.10, flankTuck: 0.06, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('mule_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.016 * S, 1.65, 0.35, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('mule_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, L.saddleZ);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`mule_scapula_${side}`, makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.62, scaleY: 1.05, scaleZ: 1.12, seed: sgn > 0 ? 11 : 17 }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy - 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.09 * S);

        const haunch = makeMesh(`mule_haunch_${side}`, makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.66, scaleY: 1.08, scaleZ: 1.18, seed: sgn > 0 ? 23 : 29 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.70), sRear.cy - 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.10 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.205 * S, craniumH: 0.225 * S,
        snoutW: 0.122 * S, snoutH: 0.124 * S, snoutDrop: 0.032 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'mule_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.125 * S, rTip: 0.094 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.18;
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const tuft = makeMesh(`mule_mane_tuft_${i}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.072 * S, 0.014 * S, 1, 2.3, 0.62), matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.28 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
        info.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mule_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, nostril: matLeather }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    const muzzlePatch = makeMesh('mule_muzzle_patch', makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.85, seed: 31 }), matBelly);
    muzzlePatch.position.set(0, -0.026 * S, L.headLen * 0.72);
    headOffset.add(muzzlePatch);

    const forelock = makeMesh('mule_forelock', makeRoundedBox(0.044 * S, 0.036 * S, 0.078 * S, 0.014 * S, 1, 2.2, 0.55), matMane);
    forelock.position.set(...evalCreatureHeadPoint(headSpec, 0.24, 0, 0.008 * S));
    forelock.rotation.x = 0.25;
    headOffset.add(forelock);

    const earOuterGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.015 * S], [0.036 * S, L.earLen * 0.34],
        [0.030 * S, L.earLen * 0.74], [0.012 * S, L.earLen * 0.94], [0, L.earLen]
    ], 10, [0.95, 1.0, 0.44]);
    const earInnerGeo = makeLatheProfile([
        [0, 0.02 * S], [0.020 * S, L.earLen * 0.32],
        [0.018 * S, L.earLen * 0.72], [0.006 * S, L.earLen * 0.90], [0, L.earLen * 0.94]
    ], 8, [0.82, 1.0, 0.28]);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalCreatureHeadPoint(headSpec, 0.14, sgn * 36, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earRoot, {
            role: 'ear_flick', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 22], z: sgn > 0 ? [-18, 28] : [-28, 18] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.16, sgn * -0.24], [0, 0, 0], { isPreview: false });
        earOff.add(makeMesh(`mule_ear_outer_${side}`, earOuterGeo, matCoat));
        const innerEar = makeMesh(`mule_ear_inner_${side}`, earInnerGeo, matBelly);
        innerEar.position.set(0, 0.004 * S, 0.009 * S);
        earOff.add(innerEar);
    }

    const nosebandPts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const p = evalCreatureHeadPoint(headSpec, 0.68, (ang * 180) / Math.PI, 0.008 * S);
        nosebandPts.push(p);
    }
    headOffset.add(makeMesh('halter_noseband', makeTaperedTube(nosebandPts, 0.011 * S, 16, 6, { profile: 'strap', aspect: 0.5, closed: true }), matLeather));

    const crownPts = [
        evalCreatureHeadPoint(headSpec, 0.22, -72, 0.009 * S),
        evalCreatureHeadPoint(headSpec, 0.20, -35, 0.010 * S),
        evalCreatureHeadPoint(headSpec, 0.19, 0, 0.010 * S),
        evalCreatureHeadPoint(headSpec, 0.20, 35, 0.010 * S),
        evalCreatureHeadPoint(headSpec, 0.22, 72, 0.009 * S)
    ];
    headOffset.add(makeMesh('halter_browband', makeTaperedTube(crownPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 0.55 }), matLeather));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pTop = evalCreatureHeadPoint(headSpec, 0.22, sgn * 72, 0.008 * S);
        const pMid = evalCreatureHeadPoint(headSpec, 0.48, sgn * 78, 0.009 * S);
        const pBot = evalCreatureHeadPoint(headSpec, 0.68, sgn * 82, 0.009 * S);
        headOffset.add(makeMesh(`halter_cheek_${side}`, makeTaperedTube([pTop, pMid, pBot], 0.0095 * S, 8, 6, { profile: 'strap', aspect: 0.5 }), matLeather));
        const ring = makeMesh(`halter_ring_${side}`, makeRoundedBox(0.014 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.4), matBrass);
        ring.position.set(pBot[0] + sgn * 0.006 * S, pBot[1], pBot[2]);
        headOffset.add(ring);
    }

    if (cargoTier >= 3) {
        const browMedallion = makeMesh('halter_medallion', makeLatheProfile([
            [0, 0], [0.028 * S, 0.003 * S], [0.026 * S, 0.011 * S], [0, 0.014 * S]
        ], 12), matBrass);
        browMedallion.position.set(...evalCreatureHeadPoint(headSpec, 0.28, 0, 0.012 * S));
        browMedallion.rotation.x = Math.PI * 0.5;
        headOffset.add(browMedallion);
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.07 * S;
    let rearLegLen = L.hipY - 0.07 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.062 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.105 * S, rJoint: 0.068 * S, rEnd: 0.052 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S * 0.94 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (isFront && cargoTier >= 2) {
                const wrap = makeMesh(`fetlock_wrap_${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.86, clearance: 0.011 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
                }), matLeather);
                leg.lowerAttachFrame.add(wrap);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'mule_tail',
        points: [[0, 0, 0], [0, -0.15 * S, -0.13 * S], [0, -0.36 * S, -0.16 * S]],
        radii: [0.032 * S, 0.022 * S, 0.018 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('mule_tail_tuft', makeLatheProfile([
        [0, 0.01 * S], [0.026 * S, -0.02 * S], [0.044 * S, -0.09 * S], [0.028 * S, -0.17 * S], [0, -0.20 * S]
    ], 10), matMane);
    tailRes.tipBone.add(tailTuft);

    if (cargoTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('pack_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matBlanket)));
        bodyPivot.add(makeMesh('pack_blanket_trim', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.27 * S, L.saddleZ + 0.25 * S, {
            thickness: 0.012 * S, clearance: 0.018 * S, spanAngleDeg: 100
        }), matTrimCloth));

        for (const [tag, zArch] of [['front', L.saddleZ + 0.19 * S], ['rear', L.saddleZ - 0.19 * S]]) {
            const pts = [];
            for (let i = -3; i <= 3; i++) {
                const ang = (i / 3) * 1.15;
                pts.push(torsoSpec.evalSurfaceAt(zArch, ang, 0.038 * S));
            }
            bodyPivot.add(makeMesh(`sawbuck_arch_${tag}`, makeTaperedTube(pts, 0.022 * S, 12, 8, { profile: 'rect', aspect: 0.8 }), matWood));
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pF = torsoSpec.evalSurfaceAt(L.saddleZ + 0.22 * S, sgn * 0.72, 0.036 * S);
            const pR = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, sgn * 0.72, 0.036 * S);
            makeStrutBetween(`sawbuck_rail_${side}`, pF, pR, 0.020 * S, matWood, { embed: 0.012 * S, parent: bodyPivot });
        }

        const cinchPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            cinchPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.09 * S, ang, 0.024 * S));
        }
        bodyPivot.add(makeMesh('pack_cinch_girth', makeTaperedTube(cinchPts, 0.015 * S, 20, 6, { profile: 'strap', aspect: 0.45, closed: true }), matLeather));
    }

    if (cargoTier >= 2) {
        const pW = 0.18 * S, pH = 0.29 * S, pD = 0.36 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.01 * S, sgn * 1.24, pW * 0.5 - 0.018 * S);
            const bagGroup = makeOffsetGroup(bodyPivot, `pannier_group_${side}`, [0, 0, sgn * -0.14], frame.pos);
            const chestMesh = markNamedPart(makeMesh(`merchant_pannier_${side}`, makeRoundedBox(pW, pH, pD, 0.022 * S, 2, 2.3), matLeather));
            bagGroup.add(chestMesh);

            const lid = makeMesh(`pannier_lid_${side}`, makeRoundedBox(pW + 0.016 * S, 0.055 * S, pD + 0.016 * S, 0.016 * S, 2, 2.3), matWood);
            lid.position.set(0, pH * 0.5 - 0.01 * S, 0);
            bagGroup.add(lid);

            for (const zBand of [-pD * 0.28, pD * 0.28]) {
                const band = makeMesh(`pannier_band_${side}_${zBand > 0 ? 'f' : 'r'}`, makeRoundedBox(pW + 0.020 * S, pH + 0.012 * S, 0.028 * S, 0.006 * S, 1, 2.4), matBrass);
                band.position.set(0, 0.004 * S, zBand);
                bagGroup.add(band);
            }

            const clasp = makeMesh(`pannier_clasp_${side}`, makeRoundedBox(0.024 * S, 0.048 * S, 0.044 * S, 0.007 * S, 1, 2.4), matBrass);
            clasp.position.set(sgn * (pW * 0.5 + 0.008 * S), pH * 0.28, 0);
            bagGroup.add(clasp);

            mountSurfaceDecal(`pannier_emblem_${side}`, chestMesh, matGuildDecal, [0.13 * S, 0.13 * S], {
                face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, -0.025 * S], conformToSurface: 'auto'
            });

            if (side === 'r') {
                const ropePts = [];
                for (let i = 0; i <= 12; i++) {
                    const a = (i / 12) * Math.PI * 2;
                    ropePts.push([0, Math.sin(a) * 0.062 * S, Math.cos(a) * 0.062 * S]);
                }
                const rope = makeMesh('merchant_rope_coil_r', makeTaperedTube(ropePts, 0.016 * S, 16, 6, { closed: true }), matRope);
                rope.position.set(-pW * 0.5 - 0.014 * S, 0.02 * S, pD * 0.34);
                rope.rotation.y = 0.28;
                bagGroup.add(rope);
            }
        }

        buildSaddleBedroll('mule_bedroll_r', torsoSpec, { cloth: matBlanket, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const armBase = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0.85, 0.036 * S);
        const armMid = [armBase[0] + 0.11 * S, armBase[1] + 0.22 * S, armBase[2] + 0.08 * S];
        const armTip = [armBase[0] + 0.16 * S, armBase[1] + 0.19 * S, armBase[2] + 0.18 * S];
        bodyPivot.add(makeMesh('lantern_hook_arm', makeTaperedTube([armBase, armMid, armTip], [0.013 * S, 0.011 * S, 0.009 * S], 10, 6), matIron));

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', bodyPivot, [armTip[0], armTip[1] - 0.012 * S, armTip[2]], {
            role: 'hanging_lantern', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-24, 24] },
            idleMotion: { swayAmpDeg: 5, swayHz: 0.7 }
        }));
        const capGeo = makeLatheProfile([
            [0, 0], [0.018 * S, -0.012 * S], [0.056 * S, -0.042 * S], [0.062 * S, -0.055 * S], [0, -0.055 * S]
        ], 10);
        lanternPivot.add(makeMesh('lantern_cap', capGeo, matBrass));

        const glassGeo = makeLatheProfile([
            [0, -0.052 * S], [0.048 * S, -0.055 * S], [0.054 * S, -0.105 * S], [0.042 * S, -0.155 * S], [0, -0.158 * S]
        ], 10);
        lanternPivot.add(makeMesh('lantern_glass', glassGeo, matGlass, false));

        const flame = makeMesh('lantern_flame_core', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.8, scaleY: 1.4, scaleZ: 0.8, seed: 41 }), matGlow, false);
        flame.position.set(0, -0.105 * S, 0);
        lanternPivot.add(flame);

        const lBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.152 * S], [0.050 * S, -0.155 * S], [0.046 * S, -0.178 * S], [0, -0.182 * S]
        ], 10), matBrass);
        lanternPivot.add(lBase);
    }

    if (cargoTier >= 3) {
        buildSaddleBedroll('mule_bazaar_carpet', torsoSpec, { cloth: matTrimCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.32 * S, placement: 'cantle_transverse', radius: 0.064 * S, parent: bodyPivot
        });

        const scrollFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.25 * S, 1.18, 0.044 * S);
        const scrollGrp = makeOffsetGroup(bodyPivot, 'scroll_tube_group_l', [0.18, 0, -0.25], scrollFrame.pos);
        const scrollTube = makeMesh('merchant_scroll_case', makeLatheProfile([
            [0, -0.12 * S], [0.036 * S, -0.12 * S], [0.036 * S, 0.12 * S], [0, 0.12 * S]
        ], 10), matLeather);
        scrollTube.rotation.x = Math.PI * 0.5;
        scrollGrp.add(scrollTube);
        for (const zCap of [-0.115 * S, 0.115 * S]) {
            const endCap = makeMesh(`scroll_cap_${zCap > 0 ? 'f' : 'r'}`, makeRoundedBox(0.078 * S, 0.078 * S, 0.024 * S, 0.012 * S, 1, 2.4), matBrass);
            endCap.position.set(0, 0, zCap);
            scrollGrp.add(endCap);
        }

        const kettleFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, -1.42, 0.068 * S);
        const kettle = makeMesh('merchant_copper_kettle', makeLatheProfile([
            [0, -0.058 * S], [0.048 * S, -0.054 * S], [0.068 * S, -0.010 * S],
            [0.054 * S, 0.038 * S], [0.036 * S, 0.052 * S], [0, 0.056 * S]
        ], 12), matBrass);
        kettle.position.set(...kettleFrame.pos);
        kettle.rotation.set(0.12, 0, 0.22);
        bodyPivot.add(kettle);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, cargoTier >= 1 ? 0.038 * S : 0.016 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.07 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (cargoTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.24 * S, 0.030 * S, 0.005 * S, 1, 2.3), matLeather);
            strap.position.set(0, -0.12 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.088 * S, 0.082 * S, 0.010 * S, 1, 2.6), matIron);
            iron.position.set(0, -0.27 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.31 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.038 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.12 * S), sMid.cy, L.saddleZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_mule_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_mule_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.31 * S).toFixed(4))
        }
    });
}