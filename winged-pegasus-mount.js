// Asset: winged_pegasus_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Winged Pegasus mount with 3-joint avian wings, articulated primary fan pivots, and tiered barding.
// Hybrid quadruped_creature rig with equine craniofacial sculpt, conformed tack, and 5 studio presets.

export const meta = {
    id: 'winged_pegasus_mount',
    name: 'Winged Pegasus with Articulated Primaries',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flight'],
    sceneTags: ['pegasus', 'mount', 'winged_horse', 'fantasy', 'quadruped', 'avian_wings'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_ivory', options: ['celestial_ivory', 'dawn_gold', 'starlight_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.06 },
        wingFold: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.80, step: 0.04 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Celestial Pegasus',
            values: { colorway: 'celestial_ivory', accentColor: '', bodyLength: 1.50, wingFold: 0.12, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Folded Foal',
            values: { colorway: 'celestial_ivory', accentColor: '', bodyLength: 1.34, wingFold: 0.72, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Solar War Pegasus',
            values: { colorway: 'dawn_gold', accentColor: '', bodyLength: 1.66, wingFold: 0.0, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Astral Night Steed',
            values: { colorway: 'starlight_obsidian', accentColor: '#00E5FF', bodyLength: 1.52, wingFold: 0.18, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sky Courser',
            values: { colorway: 'dawn_gold', accentColor: '#FF9E2C', bodyLength: 1.56, wingFold: 0.56, armorTier: 1, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['celestial_valkyrie_rider', 'olympian_sun_lance', 'cloud_sanctuary_stable', 'gilded_sky_chariot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_ivory', 'dawn_gold', 'starlight_obsidian'], 'celestial_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const wingFold = clamp(options.wingFold, 0.0, 0.80, 0.12);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        celestial_ivory: {
            coat: '#F3EFE6', belly: '#FFF9EE', mane: '#D6DEE8', primaryFeather: '#FAFBFD',
            covertFeather: '#DCE6F2', tipFeather: '#D4A24C', leather: '#5E3D26',
            cloth: '#2F6FD6', armor: '#D8AC4E', hoof: '#5C544B', iris: '#2F6FD6', gem: '#00E5FF'
        },
        dawn_gold: {
            coat: '#EBD3A8', belly: '#FFF4DC', mane: '#FFF5E0', primaryFeather: '#FFF8EB',
            covertFeather: '#E8C582', tipFeather: '#C95A3B', leather: '#6B3E22',
            cloth: '#C93B4B', armor: '#E2B448', hoof: '#4F3E30', iris: '#D97724', gem: '#FF9E2C'
        },
        starlight_obsidian: {
            coat: '#2E3444', belly: '#434B60', mane: '#6E7FA3', primaryFeather: '#3A4359',
            covertFeather: '#536080', tipFeather: '#89C8F0', leather: '#33282B',
            cloth: '#4F3B8C', armor: '#B8C4D0', hoof: '#222630', iris: '#00E5FF', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.34 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingShoulderZ: bodyLength * 0.25 * S,
        saddleZ: -0.02 * S,
        headLen: 0.48 * S,
        headPitch: 0.84,
        neckH: 0.58 * S,
        neckFwd: 0.36 * S,
        wingHumerusLen: 0.44 * S,
        wingRadiusLen: 0.52 * S,
        wingManusLen: 0.42 * S,
        wingSpan: (0.30 * 2 + (0.44 + 0.52 + 0.42) * 2 * (1 - wingFold * 0.52)) * S
    });

    const matCoat = makeMat('mat_pegasus_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_pegasus_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matMane = makeMat('mat_pegasus_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherMain = makeMat('mat_pegasus_feather_main', 'primary_surface', {
        color: pal.primaryFeather, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
    });
    const matFeatherCovert = makeMat('mat_pegasus_feather_covert', 'secondary_trim', {
        color: pal.covertFeather, roughness: 0.62, metalness: 0.04, aoMode: 'warm'
    });
    const matFeatherTip = makeMat('mat_pegasus_feather_tip', 'secondary_trim', {
        color: pal.tipFeather, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.58,
        emissive: gemHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matLeather = makeMat('mat_pegasus_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_pegasus_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_pegasus_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHoof = makeMat('mat_pegasus_hoof', 'stone_mineral', {
        color: pal.hoof, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone'
    });
    const matGem = makeMat('mat_pegasus_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_pegasus_sun_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.armor;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.14) * w * 0.14, cy + Math.sin(ang - 0.14) * w * 0.14);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.35, cy + Math.sin(ang) * w * 0.35);
            ctx.lineTo(cx + Math.cos(ang + 0.14) * w * 0.14, cy + Math.sin(ang + 0.14) * w * 0.14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pegasus_coat) matByName.mat_pegasus_coat.color.set(p.coat);
        if (matByName.mat_pegasus_belly) matByName.mat_pegasus_belly.color.set(p.belly);
        if (matByName.mat_pegasus_mane) matByName.mat_pegasus_mane.color.set(p.mane);
        if (matByName.mat_pegasus_feather_main) matByName.mat_pegasus_feather_main.color.set(p.primaryFeather);
        if (matByName.mat_pegasus_feather_covert) matByName.mat_pegasus_feather_covert.color.set(p.covertFeather);
        if (matByName.mat_pegasus_feather_tip) {
            matByName.mat_pegasus_feather_tip.color.set(p.tipFeather);
            setDayEmissive(matByName.mat_pegasus_feather_tip, '#000000', 0.0);
            setNightEmissive(matByName.mat_pegasus_feather_tip, g, 0.42);
        }
        if (matByName.mat_pegasus_leather) matByName.mat_pegasus_leather.color.set(p.leather);
        if (matByName.mat_pegasus_cloth) matByName.mat_pegasus_cloth.color.set(p.cloth);
        if (matByName.mat_pegasus_armor) matByName.mat_pegasus_armor.color.set(p.armor);
        if (matByName.mat_pegasus_hoof) matByName.mat_pegasus_hoof.color.set(p.hoof);
        if (matByName.mat_pegasus_gem) {
            matByName.mat_pegasus_gem.color.set(g);
            setDayEmissive(matByName.mat_pegasus_gem, g, 0.22);
            setNightEmissive(matByName.mat_pegasus_gem, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('pegasus_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    const bellyPatch = makeMesh('pegasus_belly_countershade', makeCurvedPatch(sMid.rx * 1.15, L.halfL * 1.12, 0.014 * S, 1.8, 0.35, { segX: 6, segY: 3, oval: 0.72 }), matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.016 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.12, seed: sgn > 0 ? 11 : 17 });
        const haunch = makeMesh(`pegasus_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.02 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.08 * S);

        const scapulaGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.10, scaleZ: 1.05, seed: sgn > 0 ? 23 : 29 });
        const scapula = makeMesh(`pegasus_scapula_${side}`, scapulaGeo, matCoat);
        scapula.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.03 * S, L.frontZ - 0.03 * S);
        bodyPivot.add(scapula);
        blendSeamNormals(scapula, null, torsoMesh, null, 0.08 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.23 * S,
        snoutW: 0.112 * S,
        snoutH: 0.118 * S,
        snoutDrop: 0.036 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'pegasus_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.132 * S,
        rTip: 0.096 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneUs = [0.14, 0.28, 0.44, 0.60, 0.74];
    for (const [idx, u] of maneUs.entries()) {
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const lockLen = (0.19 - idx * 0.014) * S;
        const lockGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.035 * S, -lockLen * 0.45], [0, -0.03 * S, -lockLen]],
            [0.038 * S, 0.044 * S, 0.010 * S],
            8, 6, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0] }
        );
        const lock = makeMesh(`pegasus_mane_lock_${idx + 1}`, lockGeo, matMane);
        lock.position.set(...info.localPos);
        lock.rotation.x = -0.25 + idx * 0.06;
        info.bone.add(lock);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('pegasus_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMane, horn: matArmor
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        irisColor: pal.iris,
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    const forelockGeo = makeTaperedTube(
        [[0, 0, 0], [0.015 * S, 0.03 * S, 0.08 * S], [0.025 * S, -0.01 * S, 0.16 * S]],
        [0.032 * S, 0.028 * S, 0.008 * S],
        8, 6, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] }
    );
    const forelock = makeMesh('pegasus_forelock', forelockGeo, matMane);
    forelock.position.set(...evalCreatureHeadPoint(headSpec, 0.16, 0, -0.006 * S));
    headOffset.add(forelock);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.14, sgn * 48, -0.010 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 22], z: [-18, 18] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [-L.headPitch * 0.78, sgn * 0.18, sgn * 0.16] });
        const earGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.018 * S], [0.030 * S, 0.055 * S], [0.016 * S, 0.105 * S], [0, 0.132 * S]
        ], 10, [0.72, 1.0, 1.15]);
        earOff.add(makeMesh(`pegasus_ear_${side}`, earGeo, matCoat));
    }

    if (armorTier >= 1) {
        const nosebandGeo = makeTaperedTube([
            [0.062 * S, -0.028 * S, L.headLen * 0.62],
            [0, 0.052 * S, L.headLen * 0.66],
            [-0.062 * S, -0.028 * S, L.headLen * 0.62],
            [0, -0.068 * S, L.headLen * 0.60],
            [0.062 * S, -0.028 * S, L.headLen * 0.62]
        ], 0.011 * S, 12, 6, { closed: true, profile: 'strap' });
        headOffset.add(makeMesh('pegasus_bridle_noseband', nosebandGeo, matLeather));
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekStrap = makeTaperedTube([
                [sgn * 0.062 * S, -0.028 * S, L.headLen * 0.62],
                [sgn * 0.095 * S, 0.025 * S, L.headLen * 0.34],
                [sgn * 0.072 * S, 0.088 * S, L.headLen * 0.08]
            ], 0.010 * S, 8, 6, { profile: 'strap' });
            headOffset.add(makeMesh(`pegasus_bridle_cheek_${side}`, cheekStrap, matLeather));
            const bitRing = makeMesh(`pegasus_bit_ring_${side}`, makeRoundedBox(0.014 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.5), matArmor);
            bitRing.position.set(sgn * 0.068 * S, -0.035 * S, L.headLen * 0.68);
            headOffset.add(bitRing);
        }
    }

    if (armorTier >= 2) {
        const chamfron = makeMesh('pegasus_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.80, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.012 * S, crestHeight: 0.014 * S
        }), matArmor);
        headOffset.add(chamfron);
    }

    const browGemOffset = armorTier >= 2 ? 0.044 * S : 0.010 * S;
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, browGemOffset);
    const browGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.72, scaleZ: 1.25 });
    const browGem = makeMesh('pegasus_brow_gem', browGemGeo, matGem);
    browGem.position.set(...browGemPt);
    headOffset.add(browGem);

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const plumeGeo = makeFeatherGeo(0.14 * S, 0.036 * S, 0.010 * S, { side, style: 'seraphim_mecha', droop: 0.015 * S });
            const plume = makeMesh(`pegasus_diadem_wing_${side}`, plumeGeo, matArmor);
            plume.position.set(sgn * 0.045 * S, browGemPt[1] + 0.014 * S, browGemPt[2] - 0.04 * S);
            plume.rotation.set(-0.55, sgn * 0.55, sgn * 0.28);
            headOffset.add(plume);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -10 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.108 * S,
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
                primary: matCoat, claw: matHoof
            }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlockGeo = makeFeatherGeo(0.11 * S, 0.036 * S, 0.010 * S, { side, style: 'avian_organic', droop: 0.02 * S });
            const fetlock = makeMesh(`fetlock_plume_${prefix}${side}`, fetlockGeo, matFeatherMain);
            fetlock.position.set(0, -totalDrop * 0.10, -0.032 * S);
            fetlock.rotation.set(Math.PI * 0.78, 0, 0);
            leg.ankleBone.add(fetlock);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`shin_greave_${prefix}${side}`, greaveGeo, matArmor));
            }
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            drapeMode: 'horizontal',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.74), sWing.topY - 0.065 * S, L.wingShoulderZ],
            humerusLength: L.wingHumerusLen,
            radiusLength: L.wingRadiusLen,
            manusLength: L.wingManusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const primaryFanPivot = markNamedPart(makeBonePivot(`wing_primaries_${side}_pivot`, chain.wristHost, [0, 0, 0], {
            role: 'wing_primary_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 25], z: [-18, 22] }
        }));

        buildAvianWingPlumage(chain, {
            primary: matFeatherMain,
            covert: matFeatherCovert,
            tip: matFeatherTip,
            frame: matCoat
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6,
            featherThickness: 0.012 * S,
            chordScale: 1.06,
            includeLeadingArm: true,
            primaryHost: primaryFanPivot
        });

        const shoulderSocket = makeMesh(`wing_root_muscle_${side}`, makeSmoothBlob(0.088 * S, {
            wSeg: 8, hSeg: 6, scaleX: 0.82, scaleY: 0.88, scaleZ: 1.25
        }), matCoat);
        shoulderSocket.position.set(0, 0, 0);
        chain.shoulderHost.add(shoulderSocket);

        if (armorTier >= 2) {
            const pauldron = makeMesh(`wing_pauldron_${side}`, makeCurvedPatch(0.18 * S, 0.16 * S, 0.016 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.7 }), matArmor);
            pauldron.position.set(sgn * 0.06 * S, 0.068 * S, 0.01 * S);
            pauldron.rotation.set(-Math.PI * 0.42, 0, -sgn * 0.25);
            chain.shoulderHost.add(pauldron);

            const wingGem = makeMesh(`wing_rune_gem_${side}`, makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, scaleY: 0.65 }), matGem);
            wingGem.position.set(sgn * 0.06 * S, 0.086 * S, 0.02 * S);
            chain.shoulderHost.add(wingGem);
        }

        if (armorTier >= 3) {
            const wristGuard = makeMesh(`wing_carpal_guard_${side}`, makeRoundedBox(0.11 * S, 0.036 * S, 0.085 * S, 0.010 * S, 1, 2.4), matArmor);
            wristGuard.position.set(sgn * 0.03 * S, 0.032 * S, 0.03 * S);
            chain.wristHost.add(wristGuard);
        }

        addAutoCollider(chain.shoulderHost, { name: `col_pegasus_wing_${side}`, type: 'box', parentNode: chain.shoulderHost, layer: 'creature', pad: 0.02 * S });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'pegasus_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.12 * S, -0.22 * S], [0, -0.40 * S, -0.34 * S], [0, -0.66 * S, -0.28 * S]],
        radii: [0.048 * S, 0.084 * S, 0.064 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    for (const [idx, yStep] of [-0.008 * S, 0.008 * S].entries()) {
        const tailPlume = makeMesh(`pegasus_tail_plume_${idx + 1}`, makeFeatherGeo(0.24 * S, 0.068 * S, 0.012 * S, {
            side: idx === 0 ? 'l' : 'r', style: 'plume_phoenix', droop: 0.04 * S
        }), matMane);
        tailPlume.position.set(0, yStep, 0);
        tailPlume.rotation.set(Math.PI * 0.62, idx === 0 ? 0.16 : -0.16, 0);
        tailRes.tipBone.add(tailPlume);
    }
    if (armorTier >= 2) {
        const tailClasp = makeMesh('pegasus_tail_clasp', makeRoundedBox(0.088 * S, 0.068 * S, 0.072 * S, 0.014 * S, 1, 2.4), matArmor);
        tailClasp.position.set(0, 0.01 * S, -0.04 * S);
        tailRes.bones[0].add(tailClasp);
    }

    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('pegasus_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 112
        }), matCloth));
        bodyPivot.add(saddlePad);

        const saddleSeat = makeMesh('pegasus_saddle_leather', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.16 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.020 * S, clearance: 0.026 * S, spanAngleDeg: 86
        }), matLeather);
        bodyPivot.add(saddleSeat);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.15 * S, 0, 0.052 * S);
        const pommel = makeMesh('pegasus_saddle_pommel', makeRoundedBox(0.18 * S, 0.065 * S, 0.055 * S, 0.016 * S, 1, 2.4), matLeather);
        pommel.position.set(...pommelPt);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.062 * S);
        const cantle = makeMesh('pegasus_saddle_cantle', makeRoundedBox(0.22 * S, 0.085 * S, 0.058 * S, 0.018 * S, 1, 2.4), matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);

        buildSaddleBedroll('pegasus_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, Math.PI * 0.44, 0.026 * S);
        const satchel = makeMesh('pegasus_satchel_l', makeRoundedBox(0.085 * S, 0.16 * S, 0.18 * S, 0.022 * S, 1, 2.4), matLeather);
        satchel.position.set(...bagFrame.pos);
        satchel.rotation.set(0, 0, -0.26);
        bodyPivot.add(satchel);

        const satchelBuckle = makeMesh('pegasus_satchel_buckle_l', makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.4), matArmor);
        satchelBuckle.position.set(bagFrame.pos[0] + 0.042 * S, bagFrame.pos[1] - 0.01 * S, bagFrame.pos[2]);
        bodyPivot.add(satchelBuckle);
    }

    if (armorTier >= 2) {
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.78, Math.PI * 0.92, 0.012 * S);
        const peytral = markNamedPart(makeMesh('pegasus_peytral', makeCurvedPatch(0.36 * S, 0.22 * S, 0.018 * S, 2.1, 1.1, { segX: 8, segY: 4, oval: 0.78 }), matArmor));
        peytral.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.88);
        peytral.rotation.x = 0.24;
        bodyPivot.add(peytral);

        const medallion = makeMesh('pegasus_chest_medallion', makeLatheProfile([
            [0, -0.012 * S], [0.068 * S, -0.012 * S], [0.072 * S, 0.006 * S], [0.064 * S, 0.016 * S], [0, 0.016 * S]
        ], 16), matArmor);
        medallion.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.91);
        medallion.rotation.x = Math.PI * 0.5 + 0.24;
        bodyPivot.add(medallion);
        mountSurfaceDecal('pegasus_sun_crest_decal', medallion, matCrestDecal, [0.116 * S, 0.116 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const chestGem = makeMesh('pegasus_chest_gem', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.65 }), matGem);
        chestGem.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.935);
        bodyPivot.add(chestGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`pegasus_peytral_strap_${side}`, [sgn * 0.14 * S, sFront.cy - 0.02 * S, L.halfL * 0.84], [sgn * (sMid.rx * 0.92), sMid.cy + 0.06 * S, L.saddleZ + 0.14 * S], [0.014 * S, 0.012 * S], matLeather, { parent: bodyPivot });
        }
        void chestFrame;
    }

    if (armorTier >= 3) {
        const croupArmor = makeMesh('pegasus_croup_barding', makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.saddleZ - 0.24 * S, {
            thickness: 0.018 * S, clearance: 0.014 * S, spanAngleDeg: 116
        }), matArmor);
        bodyPivot.add(croupArmor);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.056 * S : 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, 0.28 * S, 0.032 * S, 0.005 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.034 * S, 0.095 * S, 0.092 * S, 0.010 * S, 1, 2.5), matArmor);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.072 * S, -0.038 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addSocket('head_top', headOffset, [0, 0.145 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_pegasus_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4)),
            wingSpan: Number(L.wingSpan.toFixed(4))
        }
    });
}