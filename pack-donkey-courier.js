// Asset: pack_donkey_courier | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Sturdy burro mount with articulated long ears, dorsal cross countershading, sawbuck pack saddle,
// woven courier panniers, wax-sealed scrolls, asymmetric canteen/bedroll, and swinging brass night lantern.

export const meta = {
    id: 'pack_donkey_courier',
    name: 'Pack Donkey Courier',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.08, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_carrier'],
    sceneTags: ['mount', 'donkey', 'courier', 'pack_animal', 'quadruped', 'merchant'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dusty_burro', options: ['dusty_burro', 'chestnut_mule', 'pied_alpine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.34, min: 1.20, max: 1.50, step: 0.06 },
        earScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        cargoTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dusty Mail Burro', values: { colorway: 'dusty_burro', accentColor: '', bodyLength: 1.34, earScale: 1.0, cargoTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unsaddled Foal', values: { colorway: 'dusty_burro', accentColor: '', bodyLength: 1.20, earScale: 0.85, cargoTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Caravan Mule', values: { colorway: 'chestnut_mule', accentColor: '', bodyLength: 1.50, earScale: 1.15, cargoTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Post Courier', values: { colorway: 'pied_alpine', accentColor: '#FF9E2C', bodyLength: 1.36, earScale: 1.05, cargoTier: 3, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Trail Pack Donkey', values: { colorway: 'chestnut_mule', accentColor: '#2F6FD6', bodyLength: 1.40, earScale: 1.25, cargoTier: 1, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['merchant_traveler_npc', 'courier_mail_satchel', 'wooden_supply_crate', 'roadside_waypost_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint, makeCreatureHeadLoft,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dusty_burro', 'chestnut_mule', 'pied_alpine'], 'dusty_burro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.20, 1.50, 1.34);
    const earScale = clamp(options.earScale, 0.85, 1.25, 1.0);
    const cargoTier = clampInt(options.cargoTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, earScale, cargoTier, nightMode, scale: S });

    const PALETTES = {
        dusty_burro: {
            coat: '#8E857B', belly: '#E8DEC9', mane: '#3B332C',
            blanket: '#C93B4B', leather: '#5E3B22', wood: '#9C6B3F',
            wicker: '#C99B58', brass: '#D4A24C', glow: '#FF9E2C'
        },
        chestnut_mule: {
            coat: '#8A5636', belly: '#EAD9BE', mane: '#2D1E16',
            blanket: '#3B8C5A', leather: '#4E2F1B', wood: '#875933',
            wicker: '#BA8B4A', brass: '#DDA84F', glow: '#FFB347'
        },
        pied_alpine: {
            coat: '#6F7782', belly: '#EFE9DC', mane: '#2B3038',
            blanket: '#2F6FD6', leather: '#4B3222', wood: '#7D5838',
            wicker: '#C49A5C', brass: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dusty_burro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.305 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.44 * S,
        headPitch: 0.80,
        neckH: 0.46 * S,
        neckFwd: 0.30 * S,
        earLen: 0.31 * S * earScale,
        rBell: 0.032 * S,
        rScroll: 0.022 * S,
        rCanteen: 0.068 * S,
        cargoTier
    });

    const matCoat = makeMat('mat_donkey_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_donkey_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_donkey_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_courier_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_courier_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_pack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWicker = makeMat('mat_pannier_wicker', 'wood_natural', {
        color: pal.wicker, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_courier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPaper = makeMat('mat_scroll_paper', 'primary_surface', {
        color: '#F5EBD6', roughness: 0.80, metalness: 0.01
    });
    const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8EAFA', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_courier_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#F5EBD6';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5EBD6';
        ctx.fillRect(cx - w * 0.19, cy - h * 0.11, w * 0.38, h * 0.22);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.19, cy - h * 0.11);
        ctx.lineTo(cx, cy + h * 0.03);
        ctx.lineTo(cx + w * 0.19, cy - h * 0.11);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.02, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POST', cx, cy - h * 0.24, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dusty_burro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_donkey_coat) matByName.mat_donkey_coat.color.set(p.coat);
        if (matByName.mat_donkey_belly) matByName.mat_donkey_belly.color.set(p.belly);
        if (matByName.mat_donkey_mane) matByName.mat_donkey_mane.color.set(p.mane);
        if (matByName.mat_courier_blanket) matByName.mat_courier_blanket.color.set(p.blanket);
        if (matByName.mat_courier_leather) matByName.mat_courier_leather.color.set(p.leather);
        if (matByName.mat_pack_wood) matByName.mat_pack_wood.color.set(p.wood);
        if (matByName.mat_pannier_wicker) matByName.mat_pannier_wicker.color.set(p.wicker);
        if (matByName.mat_courier_brass) matByName.mat_courier_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Root & 3-Zone Anatomical Donkey Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.98, 0.03 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.03, sternalKeel: 0.10, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('donkey_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Warm cream ventral belly countershading patch (strictly inside [-0.72*halfL, +0.72*halfL])
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.18, L.len * 0.56, 0.014 * S, 1.85 / S, 0.32 / S, { segX: 6, segY: 3, oval: 0.72 });
    const bellyPatch = makeMesh('donkey_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, L.saddleZ);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Classic donkey dorsal stripe & shoulder cross (embedded cleanly on back)
    const dorsalStripeGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.68, {
        segZ: 10, segA: 6, spanAngleDeg: 18, thickness: 0.006 * S, clearance: 0.002 * S
    });
    bodyPivot.add(makeMesh('donkey_dorsal_stripe', dorsalStripeGeo, matMane));
    const shoulderCrossGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.045 * S, L.frontZ + 0.045 * S, {
        segZ: 4, segA: 10, spanAngleDeg: 82, thickness: 0.006 * S, clearance: 0.002 * S
    });
    bodyPivot.add(makeMesh('donkey_shoulder_cross', shoulderCrossGeo, matMane));

    // Static scapula & haunch muscle masses on bodyPivot
    const muscleMeshes = [];
    for (const [tag, sl, zPos, sx, sy, sz] of [
        ['scapula', sFront, L.frontZ, 0.11 * S, 0.15 * S, 0.13 * S],
        ['haunch', sRear, L.rearZ, 0.125 * S, 0.165 * S, 0.15 * S]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blob = makeMesh(`donkey_${tag}_${side}`, makeSmoothBlob(1.0, {
                wSeg: 10, hSeg: 8, amp: 0.04, scaleX: sx, scaleY: sy, scaleZ: sz
            }), matCoat);
            blob.position.set(sgn * (sl.rx * 0.64), sl.cy - sl.ry * 0.12, zPos);
            bodyPivot.add(blob);
            muscleMeshes.push(blob);
        }
    }
    bodyPivot.updateMatrixWorld(true);
    for (const m of muscleMeshes) blendSeamNormals(m, null, torsoMesh, null, 0.08 * S);

    // ---- 2. Neck, Bristled Donkey Mane, Head, Articulated Long Ears & Halter ----
    const headSpec = {
        headProfile: 'equine_horse', headLen: L.headLen,
        craniumW: 0.20 * S, craniumH: 0.215 * S,
        snoutW: 0.122 * S, snoutH: 0.128 * S, snoutDrop: 0.030 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'donkey_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.155 * S, rMid: 0.125 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Short upright bristled donkey mane tufts along dorsal neck (u = 0.22..0.80, never on tipBone)
    for (let i = 0; i < 5; i++) {
        const u = 0.22 + i * 0.14;
        const info = neckRes.evalNeckAt(u, 0.012 * S);
        const tuftH = (0.068 - Math.abs(i - 2) * 0.008) * S;
        const tuft = makeMesh(`donkey_mane_tuft_${i}`, makeRoundedBox(0.036 * S, tuftH, 0.072 * S, 0.012 * S, 1, 2.3), matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.35 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.06);
        info.bone.add(tuft);
    }

    // Courier leather neck collar + hanging brass bell
    const collarInfo = neckRes.evalNeckAt(0.32, 0);
    const collarRing = makeMesh('courier_neck_collar', makeLatheProfile([
        [0.126 * S, -0.022 * S], [0.144 * S, -0.022 * S], [0.148 * S, 0], [0.144 * S, 0.022 * S], [0.126 * S, 0.022 * S]
    ], 14), matLeather);
    collarRing.position.set(...collarInfo.localPos);
    collarRing.rotation.x = 0.52;
    collarInfo.bone.add(collarRing);

    const bellAnchor = neckRes.evalNeckSurfaceAt(0.30, Math.PI, 0.012 * S);
    const bellStrap = makeMesh('courier_bell_strap', makeRoundedBox(0.026 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.3), matLeather);
    bellStrap.position.set(bellAnchor.localPos[0], bellAnchor.localPos[1] - 0.012 * S, bellAnchor.localPos[2]);
    bellAnchor.bone.add(bellStrap);
    const bellMesh = makeMesh('courier_neck_bell', makeLatheProfile([
        [0, 0.032 * S], [0.016 * S, 0.028 * S], [0.024 * S, 0.004 * S], [L.rBell, -0.024 * S], [0.026 * S, -0.028 * S], [0, -0.028 * S]
    ], 12), matBrass);
    bellMesh.position.set(bellAnchor.localPos[0], bellAnchor.localPos[1] - 0.046 * S, bellAnchor.localPos[2] + 0.006 * S);
    bellAnchor.bone.add(bellMesh);
    const bellClapper = makeMesh('courier_bell_clapper', makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6 }), matGlow);
    bellClapper.position.set(bellAnchor.localPos[0], bellAnchor.localPos[1] - 0.074 * S, bellAnchor.localPos[2] + 0.006 * S);
    bellAnchor.bone.add(bellClapper);

    // Head Pivot + Head Pitch Offset
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('donkey_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    // Pale donkey muzzle cuff & fuzzy forelock tuft
    const muzzleCuff = makeMesh('donkey_muzzle_patch', makeConformedHeadArmor(headSpec, {
        tStart: 0.78, tEnd: 0.96, segZ: 5, segA: 10, spanAngleDeg: 112, thickness: 0.006 * S, clearance: 0.002 * S
    }), matBelly);
    headOffset.add(muzzleCuff);
    const forelockPt = evalCreatureHeadPoint(headSpec, 0.18, 0, 0.008 * S);
    const forelock = makeMesh('donkey_forelock', makeSmoothBlob(1.0, {
        wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.042 * S, scaleY: 0.032 * S, scaleZ: 0.068 * S
    }), matMane);
    forelock.position.set(forelockPt[0], forelockPt[1], forelockPt[2]);
    forelock.rotation.x = 0.25;
    headOffset.add(forelock);

    // Articulated Signature Long Donkey Ears (counter-pitched against headPitch!)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, -0.012 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-25, 25] }
        }));
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-L.headPitch * 0.78, sgn * 0.16, sgn * 0.34]
        });
        const earOuter = makeMesh(`donkey_ear_outer_${side}`, makeTaperedTube([
            [0, -0.012 * S, 0],
            [sgn * 0.018 * S, L.earLen * 0.35, 0.008 * S],
            [sgn * 0.026 * S, L.earLen * 0.72, 0.014 * S],
            [sgn * 0.014 * S, L.earLen, 0.006 * S]
        ], [0.036 * S, 0.046 * S, 0.034 * S, 0.012 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.58, normalHint: [0, 0, 1]
        }), matCoat);
        earOff.add(earOuter);
        const earInner = makeMesh(`donkey_ear_inner_${side}`, makeTaperedTube([
            [0, 0.025 * S, 0.012 * S],
            [sgn * 0.014 * S, L.earLen * 0.42, 0.020 * S],
            [sgn * 0.018 * S, L.earLen * 0.76, 0.020 * S]
        ], [0.022 * S, 0.026 * S, 0.014 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
        }), matBelly);
        earOff.add(earInner);
        const earTip = makeMesh(`donkey_ear_tip_${side}`, makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, scaleX: 0.018 * S, scaleY: 0.036 * S, scaleZ: 0.014 * S
        }), matMane);
        earTip.position.set(sgn * 0.015 * S, L.earLen * 0.96, 0.006 * S);
        earOff.add(earTip);
    }

    // Leather Courier Halter (noseband + browband + brass cheek rings)
    headOffset.add(makeMesh('halter_noseband', makeConformedHeadArmor(headSpec, {
        tStart: 0.62, tEnd: 0.73, segZ: 4, segA: 10, spanAngleDeg: 82, thickness: 0.010 * S, clearance: 0.010 * S
    }), matLeather));
    headOffset.add(makeMesh('halter_browband', makeConformedHeadArmor(headSpec, {
        tStart: 0.16, tEnd: 0.25, segZ: 4, segA: 10, spanAngleDeg: 76, thickness: 0.010 * S, clearance: 0.011 * S
    }), matLeather));
    const browStud = makeMesh('halter_brow_stud', makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.008 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 10), matBrass);
    const browPt = evalCreatureHeadPoint(headSpec, 0.205, 0, 0.021 * S);
    browStud.position.set(...browPt);
    browStud.rotation.x = Math.PI * 0.5;
    headOffset.add(browStud);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.66, sgn * 86, 0.014 * S);
        const ring = makeMesh(`halter_ring_${side}`, makeLatheProfile([
            [0.012 * S, -0.004 * S], [0.022 * S, -0.004 * S], [0.022 * S, 0.004 * S], [0.012 * S, 0.004 * S]
        ], 12), matBrass);
        ring.position.set(...cheekPt);
        ring.rotation.z = Math.PI * 0.5;
        headOffset.add(ring);
        const cheekStrapA = evalCreatureHeadPoint(headSpec, 0.22, sgn * 72, 0.012 * S);
        makeStrutBetween(`halter_cheek_strap_${side}`, cheekStrapA, cheekPt, 0.008 * S, matLeather, { embed: 0.008 * S, parent: headOffset });
        addSocket(`bridle_${side}`, headOffset, [cheekPt[0] + sgn * 0.01 * S, cheekPt[1], cheekPt[2]], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    // ---- 3. Four Sturdy Digitigrade Legs + Equine Hooves ----
    const deg = Math.PI / 180;
    let frontLegLen = 0, rearLegLen = 0;
    for (const [prefix, isFront, zPos, sLeg] of [
        ['f', true, L.frontZ, sFront],
        ['r', false, L.rearZ, sRear]
    ]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: 0.102 * S, rJoint: 0.068 * S, rEnd: 0.052 * S,
                chubbyFlare: 0.18, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);
            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matMane, trim: matMane
            }, { scale: S * 0.94 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // ---- 4. Tufted Rope-Like Donkey Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'donkey_tail',
        points: [[0, 0, 0], [0, -0.15 * S, -0.11 * S], [0, -0.36 * S, -0.13 * S]],
        radii: [0.032 * S, 0.022 * S, 0.016 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailBrush = makeMesh('donkey_tail_brush', makeLatheProfile([
        [0, 0.025 * S], [0.022 * S, 0.012 * S], [0.044 * S, -0.042 * S], [0.034 * S, -0.095 * S], [0, -0.135 * S]
    ], 10), matMane);
    tailBrush.position.set(0, 0, 0);
    tailRes.tipBone.add(tailBrush);

    // ---- 5. Pack Saddle, Blanket, Stirrups, Panniers, Scrolls & Night Lantern ----
    const saddlePadTopClear = cargoTier >= 1 ? 0.052 * S : 0.016 * S;
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, saddlePadTopClear);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    // Mandatory swinging stirrups for mounts_riding
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.24 * S, 0.034 * S, 0.005 * S, 1, 2.3), matLeather);
        strap.position.set(0, -0.12 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.088 * S, 0.082 * S, 0.010 * S, 1, 2.5), matBrass);
        iron.position.set(0, -0.26 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.29 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
    }

    if (cargoTier >= 1) {
        // Woven colorful courier blanket (clearance 0.008, thickness 0.018 -> outer 0.026)
        bodyPivot.add(markNamedPart(makeMesh('courier_saddle_blanket', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S,
            { segZ: 10, segA: 14, spanAngleDeg: 118, thickness: 0.018 * S, clearance: 0.008 * S }
        ), matBlanket)));

        // Leather pack saddle pad stepped cleanly +6mm outside blanket (clearance 0.032, thickness 0.018)
        bodyPivot.add(markNamedPart(makeMesh('courier_pack_saddle', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S,
            { segZ: 8, segA: 12, spanAngleDeg: 90, thickness: 0.018 * S, clearance: 0.032 * S }
        ), matLeather)));

        // Wooden sawbuck pommel & cantle arches (strictly outside |z - saddleZ| <= 0.14*S seat clearance!)
        for (const [tag, zBow] of [['pommel', L.saddleZ + 0.175 * S], ['cantle', L.saddleZ - 0.175 * S]]) {
            const topPt = torsoSpec.evalSurfaceAt(zBow, 0, 0.042 * S);
            const leftPt = torsoSpec.evalSurfaceAt(zBow, 0.72, 0.040 * S);
            const rightPt = torsoSpec.evalSurfaceAt(zBow, -0.72, 0.040 * S);
            const arch = makeMesh(`sawbuck_${tag}_arch`, makeTaperedTube([
                rightPt,
                [rightPt[0] * 0.55, topPt[1] + 0.045 * S, zBow],
                [0, topPt[1] + 0.068 * S, zBow],
                [leftPt[0] * 0.55, topPt[1] + 0.045 * S, zBow],
                leftPt
            ], [0.020 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.020 * S], 12, 8, {
                profile: 'rect', aspect: 0.75, normalHint: [0, 0, 1]
            }), matWood);
            bodyPivot.add(arch);
            // Brass rivets on bow crest
            const cap = makeMesh(`sawbuck_${tag}_cap`, makeRoundedBox(0.052 * S, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.3), matBrass);
            cap.position.set(0, topPt[1] + 0.072 * S, zBow);
            bodyPivot.add(cap);
        }

        // Under-belly leather girth cinch & brass buckle
        const girthPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI + (i / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, ang, 0.014 * S));
        }
        bodyPivot.add(makeMesh('courier_girth_strap', makeTaperedTube(girthPts, 0.016 * S, 16, 6, {
            profile: 'strap', aspect: 0.45, closed: true, normalHint: [0, 0, 1]
        }), matLeather));
        const girthBuckle = makeMesh('courier_girth_buckle', makeRoundedBox(0.016 * S, 0.042 * S, 0.046 * S, 0.005 * S, 1, 2.3), matBrass);
        const gbPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, 1.85, 0.020 * S);
        girthBuckle.position.set(...gbPt);
        bodyPivot.add(girthBuckle);

        // Hero Asymmetric Accent #1: Conformed rolled courier bedroll behind saddle on right flank
        buildSaddleBedroll('courier_bedroll_r', torsoSpec, { cloth: matBlanket, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    // Saddlebag sockets (always exposed on bodyPivot for equippable_sockets)
    const bagFrameL = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, 1.38, 0.08 * S);
    const bagFrameR = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, -1.38, 0.08 * S);
    addSocket('saddlebag_l', bodyPivot, bagFrameL.pos, [0, Math.PI * 0.5, 0], { accepts: ['backpack', 'prop_small'] });
    addSocket('saddlebag_r', bodyPivot, bagFrameR.pos, [0, -Math.PI * 0.5, 0], { accepts: ['backpack', 'prop_small'] });

    if (cargoTier >= 2) {
        const panW = 0.165 * S, panH = 0.24 * S, panD = 0.34 * S;
        const pannierMeshes = {};
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, sgn * 1.42, panW * 0.46 - 0.016 * S);
            const basket = markNamedPart(makeMesh(`courier_pannier_${side}`, makeRoundedBox(panW, panH, panD, 0.024 * S, 2, 2.3), matWicker));
            basket.position.set(flFrame.pos[0], flFrame.pos[1] - 0.015 * S, flFrame.pos[2]);
            basket.rotation.z = sgn * -0.10;
            bodyPivot.add(basket);
            pannierMeshes[side] = basket;

            // Woven rim collar + leather hanger straps anchored into saddle
            const rim = makeMesh(`pannier_rim_${side}`, makeRoundedBox(panW + 0.018 * S, 0.032 * S, panD + 0.018 * S, 0.010 * S, 1, 2.3), matLeather);
            rim.position.set(flFrame.pos[0] + sgn * 0.008 * S, flFrame.pos[1] + panH * 0.46, flFrame.pos[2]);
            rim.rotation.z = sgn * -0.10;
            bodyPivot.add(rim);

            for (const dz of [-0.10 * S, 0.10 * S]) {
                const topAnchor = torsoSpec.evalSurfaceAt(L.saddleZ - 0.02 * S + dz, sgn * 0.65, 0.044 * S);
                const bagAnchor = [flFrame.pos[0] - sgn * 0.02 * S, flFrame.pos[1] + panH * 0.44, flFrame.pos[2] + dz];
                makeStrutBetween(`pannier_strap_${side}_${dz > 0 ? 'f' : 'r'}`, topAnchor, bagAnchor, 0.012 * S, matLeather, {
                    embed: 0.014 * S, parent: bodyPivot
                });
            }
        }

        // Courier Post Crest Decal on Left Pannier Outer Face (+X)
        mountSurfaceDecal('courier_post_crest_decal', pannierMeshes.l, matCrestDecal, [0.15 * S, 0.15 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2 (Left Pannier): 3 Parchment Scroll Tubes with Wax Seals protruding from open basket
        const lPos = pannierMeshes.l.position;
        for (let i = 0; i < 3; i++) {
            const dz = (i - 1) * 0.075 * S;
            const tiltZ = -0.16 + (i - 1) * 0.07;
            const scrollH = (0.20 + (i % 2) * 0.045) * S;
            const scroll = makeMesh(`courier_scroll_${i}`, makeLatheProfile([
                [0, 0], [L.rScroll, 0], [L.rScroll, scrollH], [L.rScroll * 0.65, scrollH], [0, scrollH]
            ], 10), matPaper);
            scroll.position.set(lPos.x + (i === 1 ? 0.018 * S : -0.012 * S), lPos.y + panH * 0.30, lPos.z + dz);
            scroll.rotation.set((i - 1) * 0.08, 0, tiltZ);
            bodyPivot.add(scroll);
            const seal = makeMesh(`courier_scroll_seal_${i}`, makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6 }), matWax);
            seal.position.set(scroll.position.x + 0.012 * S, scroll.position.y + scrollH * 0.65, scroll.position.z);
            bodyPivot.add(seal);
        }

        // Right Pannier: Buckled Express Mail Flap + Brass Clasp + Hanging Water Canteen
        const rPos = pannierMeshes.r.position;
        const flap = makeMesh('courier_mail_flap_r', makeRoundedBox(panW + 0.024 * S, 0.046 * S, panD + 0.012 * S, 0.014 * S, 1, 2.3), matLeather);
        flap.position.set(rPos.x - 0.012 * S, rPos.y + panH * 0.54, rPos.z);
        flap.rotation.z = 0.10;
        bodyPivot.add(flap);
        const clasp = makeMesh('courier_flap_clasp_r', makeRoundedBox(0.022 * S, 0.048 * S, 0.042 * S, 0.006 * S, 1, 2.3), matBrass);
        clasp.position.set(rPos.x - panW * 0.54, rPos.y + panH * 0.36, rPos.z);
        bodyPivot.add(clasp);

        // Round leather water canteen tucked against right-rear flank
        const canteenFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, -1.52, 0.036 * S);
        const canteen = makeMesh('courier_canteen_r', makeLatheProfile([
            [0, -0.028 * S], [L.rCanteen * 0.85, -0.024 * S], [L.rCanteen, 0], [L.rCanteen * 0.85, 0.024 * S], [0, 0.028 * S]
        ], 12), matLeather);
        canteen.position.set(...canteenFrame.pos);
        canteen.rotation.z = Math.PI * 0.5;
        bodyPivot.add(canteen);
        const canteenNeck = makeMesh('courier_canteen_neck_r', makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.018 * S, 0.028 * S], [0, 0.028 * S]
        ], 8), matBrass);
        canteenNeck.position.set(canteenFrame.pos[0], canteenFrame.pos[1] + L.rCanteen * 0.92, canteenFrame.pos[2]);
        bodyPivot.add(canteenNeck);

        // Rear crupper strap (back-3/4 detail)
        const cantleBack = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.044 * S);
        const rumpBack = torsoSpec.evalSurfaceAt(-L.halfL * 0.72, 0, 0.012 * S);
        makeStrutBetween('courier_crupper_strap', cantleBack, rumpBack, 0.011 * S, matLeather, { embed: 0.012 * S, parent: bodyPivot });
    }

    if (cargoTier >= 3) {
        // Rear Wooden Parcel Crate stacked behind saddle (strictly z <= saddleZ - 0.22*S so rider_seat stays clear!)
        const crateZ = L.saddleZ - 0.30 * S;
        const crateBasePt = torsoSpec.evalSurfaceAt(crateZ, 0, 0.024 * S);
        const crateW = 0.28 * S, crateH = 0.17 * S, crateD = 0.20 * S;
        const crate = markNamedPart(makeMesh('courier_rear_crate', makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 2, 2.3), matWood));
        crate.position.set(0, crateBasePt[1] + crateH * 0.44, crateZ);
        bodyPivot.add(crate);

        // Crate reinforcement bands & lashing straps
        for (const sx of [-crateW * 0.36, crateW * 0.36]) {
            const band = makeMesh(`crate_band_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, crateH + 0.016 * S, crateD + 0.016 * S, 0.006 * S, 1, 2.3), matLeather);
            band.position.set(sx, crate.position.y, crateZ);
            bodyPivot.add(band);
        }
        const crateLock = makeMesh('crate_brass_lock', makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.3), matBrass);
        crateLock.position.set(0, crate.position.y + 0.01 * S, crateZ - crateD * 0.51);
        bodyPivot.add(crateLock);

        // Swinging Brass Courier Lantern on curved iron crook extending from front-left pommel arch
        const pommelLeft = torsoSpec.evalSurfaceAt(L.saddleZ + 0.175 * S, 0.65, 0.045 * S);
        const hookTip = [pommelLeft[0] + 0.13 * S, pommelLeft[1] + 0.16 * S, pommelLeft[2] + 0.12 * S];
        const crook = makeMesh('lantern_crook_arm', makeTaperedTube([
            [pommelLeft[0] - 0.02 * S, pommelLeft[1] - 0.02 * S, pommelLeft[2]],
            [pommelLeft[0] + 0.05 * S, pommelLeft[1] + 0.12 * S, pommelLeft[2] + 0.05 * S],
            [hookTip[0], hookTip[1] + 0.03 * S, hookTip[2]],
            hookTip
        ], 0.011 * S, 12, 8), matBrass);
        bodyPivot.add(crook);

        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', bodyPivot, hookTip, {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 28], z: [-28, 28] }
        }));
        const lCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0.010 * S], [0.016 * S, 0.004 * S], [0.048 * S, -0.026 * S], [0.054 * S, -0.034 * S], [0, -0.034 * S]
        ], 10), matBrass);
        lanternPivot.add(lCap);
        const lGlass = makeMesh('lantern_glass', makeLatheProfile([
            [0, -0.032 * S], [0.038 * S, -0.034 * S], [0.042 * S, -0.075 * S], [0.034 * S, -0.118 * S], [0, -0.120 * S]
        ], 10), matGlass);
        lanternPivot.add(lGlass);
        const lCore = makeMesh('lantern_flame_core', makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, scaleX: 0.020 * S, scaleY: 0.034 * S, scaleZ: 0.020 * S
        }), matGlow);
        lCore.position.set(0, -0.076 * S, 0);
        lanternPivot.add(lCore);
        const lBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.116 * S], [0.046 * S, -0.118 * S], [0.042 * S, -0.136 * S], [0, -0.142 * S]
        ], 10), matBrass);
        lanternPivot.add(lBase);
    }

    // ---- 6. Remaining Universal Sockets & Analytical Colliders ----
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.16, 0, 0.022 * S);
    addSocket('head_top', headOffset, headTopPt, [-L.headPitch, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthPt = evalCreatureHeadPoint(headSpec, 0.96, 180, 0.016 * S);
    addSocket('mouth_fx', headOffset, mouthPt, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_donkey_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(headMesh, { name: 'col_donkey_head', type: 'sphere', parentNode: headOffset, layer: 'creature', pad: 0.01 * S });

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
            saddleStraddleWidth: Number((sMid.rx * 2 + (cargoTier >= 1 ? 0.06 * S : 0)).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.29 * S).toFixed(4))
        }
    });
}