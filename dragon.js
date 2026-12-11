// Asset: dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature (Winged Bat-Dragon)
// Zeroed Rest Pose · Unified Hybrid Skeleton · 5 Presets · 4-View Polish

export const meta = {
    id: 'dragon',
    name: 'Ember Winged Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'flying_mount', 'equippable_sockets'],
    sceneTags: ['dragon', 'mount', 'fantasy', 'winged', 'quadruped', 'fire'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ember', options: ['crimson_ember', 'jade_imperial', 'obsidian_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.36, max: 1.76, step: 0.08 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Ember Drake', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.56, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Wyrm', values: { colorway: 'jade_imperial', accentColor: '', bodyLength: 1.36, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Elder Dragon', values: { colorway: 'crimson_ember', accentColor: '#FF9E2C', bodyLength: 1.76, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Void Dragon', values: { colorway: 'obsidian_void', accentColor: '#00E5FF', bodyLength: 1.60, hornOrCrestScale: 1.10, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Sky Courser', values: { colorway: 'jade_imperial', accentColor: '#FF9E2C', bodyLength: 1.64, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragon_rider_knight', 'dragonscale_lance', 'volcanic_roost_pedestal', 'fire_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ember', 'jade_imperial', 'obsidian_void'], 'crimson_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.76, 1.56);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_ember: {
            scales: '#B02E38', belly: '#DFB67E', membrane: '#D9643A', horn: '#E4D4B4',
            leather: '#5A3A22', cloth: '#3A4659', armor: '#D4A24C', dark: '#2E2324', ember: '#FF9E2C'
        },
        jade_imperial: {
            scales: '#2A7A58', belly: '#E2D09A', membrane: '#58A87A', horn: '#EAE0C8',
            leather: '#5C3C24', cloth: '#9E2F3B', armor: '#DFB352', dark: '#1E2C26', ember: '#FFBE3B'
        },
        obsidian_void: {
            scales: '#2C3240', belly: '#5C6578', membrane: '#4A3A68', horn: '#B8C2D0',
            leather: '#352A30', cloth: '#252B3B', armor: '#8E9BAC', dark: '#181B22', ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.34 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingShoulderZ: bodyLength * 0.24 * S,
        saddleZ: -0.04 * S,
        headLen: 0.46 * S,
        neckH: 0.58 * S,
        neckFwd: 0.38 * S,
        hornScale: hornOrCrestScale,
        wingHumerusLen: 0.44 * S,
        wingRadiusLen: 0.52 * S,
        wingManusLen: 0.56 * S,
        wingFold: 0.18
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.48, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_dragon_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.66, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkTrim = makeMat('mat_dragon_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.02
    });
    const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_dragon_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = '#2B1F1C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.10);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ember;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_dark) matByName.mat_dragon_dark.color.set(p.dark);
        if (matByName.mat_dragon_ember) {
            matByName.mat_dragon_ember.color.set(g);
            setDayEmissive(matByName.mat_dragon_ember, g, 0.35);
            setNightEmissive(matByName.mat_dragon_ember, g, 1.55);
        }
    });

    // ---- 1. Root Body Pivot & 3-Zone Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.92, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    // Sculpted static scapula & haunch muscle masses on bodyPivot
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`dragon_scapula_${side}`, makeSmoothBlob(0.145 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.28, seed: 11 + sgn
        }), matScales);
        scap.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);

        const haunch = makeMesh(`dragon_haunch_${side}`, makeSmoothBlob(0.16 * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.75, scaleY: 1.18, scaleZ: 1.32, seed: 23 + sgn
        }), matScales);
        haunch.position.set(sgn * (sRear.rx * 0.68), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
    }

    // Ventral belly scutes strictly inside [-0.76 * halfL, +0.72 * halfL]
    for (let i = 0; i < 6; i++) {
        const zScute = L.halfL * (0.66 - i * 0.27);
        const s = torsoSpec.evalAtZ(zScute);
        const scuteW = s.rx * 1.32;
        const scuteL = L.len * 0.135;
        const scute = makeMesh(`dragon_belly_scute_${i + 1}`, makeCurvedPatch(scuteW, scuteL, 0.018 * S, 1.35, 0.35, {
            segX: 6, segY: 3, oval: 0.25
        }), matBelly);
        scute.position.set(0, s.botY + 0.012 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
    }

    // Dorsal torso ridge spines — strictly excluded from rider seat clearance |z - saddleZ| <= 0.18 * S
    const torsoSpineZs = [L.halfL * 0.62, L.halfL * 0.42, L.saddleZ - 0.30 * S, L.saddleZ - 0.46 * S, L.saddleZ - 0.62 * S];
    torsoSpineZs.forEach((zSp, idx) => {
        if (Math.abs(zSp - L.saddleZ) <= 0.18 * S) return;
        const s = torsoSpec.evalAtZ(zSp);
        const hSp = (idx < 2 ? 0.115 : 0.105 - (idx - 2) * 0.012) * S * L.hornScale;
        const spMesh = makeMesh(`dragon_dorsal_spine_${idx + 1}`, makeTaperedTube(
            [[0, -0.02 * S, 0], [0, hSp * 0.55, -hSp * 0.28], [0, hSp, -hSp * 0.72]],
            [0.028 * S, 0.018 * S, 0.004 * S], 6, 6, { profile: 'round' }
        ), matHorn);
        spMesh.position.set(0, s.topY - 0.006 * S, zSp);
        spMesh.rotation.z = (rand() - 0.5) * 0.04;
        bodyPivot.add(spMesh);
    });

    // ---- 2. Skinned Neck, Dorsal Mane Spines, Ventral Throat Scutes & Draconic Head ----
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.20 * S,
        snoutW: 0.128 * S,
        snoutH: 0.106 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.034 * S,
        cheekboneFlare: 0.028 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52, rMid: 0.138 * S, rTip: 0.102 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    for (const nb of neckRes.bones) {
        registerJoint(nb, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-15, 15] } });
    }

    // Neck dorsal spines via evalNeckAt & ventral throat plates via evalNeckSurfaceAt
    [0.20, 0.44, 0.68, 0.88].forEach((u, idx) => {
        const info = neckRes.evalNeckAt(u, 0.004 * S);
        const hSp = (0.095 - idx * 0.010) * S * L.hornScale;
        const nSp = makeMesh(`dragon_neck_spine_${idx + 1}`, makeTaperedTube(
            [[0, -0.018 * S, 0], [0, hSp * 0.55, -hSp * 0.32], [0, hSp, -hSp * 0.78]],
            [0.024 * S, 0.014 * S, 0.003 * S], 5, 6, { profile: 'round' }
        ), matHorn);
        nSp.position.set(...info.localPos);
        info.bone.add(nSp);
    });

    [0.18, 0.40, 0.62, 0.80].forEach((u, idx) => {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const plate = makeMesh(`dragon_throat_scute_${idx + 1}`, makeCurvedPatch(
            info.radius * 1.45, 0.095 * S, 0.014 * S, 1.4, 0.25, { segX: 6, segY: 3, oval: 0.2 }
        ), matBelly);
        plate.position.set(...info.localPos);
        plate.rotation.x = info.rotX;
        info.bone.add(plate);
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matHorn, horn: matHorn, nostril: matDarkTrim, gum: matDarkTrim, teeth: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: emberHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2,
        jawOpenRatio: nightMode ? 0.24 : 0.08
    });

    // Swept draconic primary horns + cheek frill horns + asymmetric battle brass horn ring on Left horn
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.18, sgn * 38, -0.015 * S);
        const hLen = (side === 'r' ? 0.34 : 0.38) * S * L.hornScale;
        const hornPts = [
            [0, 0, 0],
            [sgn * hLen * 0.26, hLen * 0.28, -hLen * 0.42],
            [sgn * hLen * 0.40, hLen * 0.48, -hLen * 0.92],
            [sgn * hLen * 0.34, hLen * 0.62, -hLen * 1.24]
        ];
        const horn = markNamedPart(makeMesh(`dragon_horn_${side}`, makeTaperedTube(
            hornPts, [0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S], 8, 7, { profile: 'round' }
        ), matHorn));
        horn.position.set(...hRoot);
        headOffset.add(horn);

        if (side === 'l') {
            const band = makeMesh('dragon_horn_band_l', makeRoundedBox(0.062 * S, 0.062 * S, 0.032 * S, 0.018 * S, 1, 2.4), matArmor);
            band.position.set(
                hRoot[0] + sgn * hLen * 0.20,
                hRoot[1] + hLen * 0.22,
                hRoot[2] - hLen * 0.34
            );
            band.rotation.set(0.52, -0.45, 0.18);
            headOffset.add(band);
        }

        const cRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, -0.012 * S);
        const cLen = 0.17 * S * L.hornScale;
        const cheekHorn = makeMesh(`dragon_cheek_horn_${side}`, makeTaperedTube(
            [[0, 0, 0], [sgn * cLen * 0.45, -cLen * 0.08, -cLen * 0.55], [sgn * cLen * 0.52, -cLen * 0.02, -cLen * 1.0]],
            [0.022 * S, 0.013 * S, 0.003 * S], 6, 6, { profile: 'round' }
        ), matHorn);
        cheekHorn.position.set(...cRoot);
        headOffset.add(cheekHorn);
    }

    // Forehead ember gem proud of chamfron clearance
    const gemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 2 ? 0.038 : 0.010) * S);
    const browGem = markNamedPart(makeMesh('dragon_brow_ember', makeRoundedBox(0.036 * S, 0.044 * S, 0.024 * S, 0.010 * S, 1, 2.4), matEmber));
    browGem.position.set(...gemPt);
    browGem.rotation.x = -0.35;
    headOffset.add(browGem);

    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('dragon_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.74, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 72, crestHeight: 0.010 * S
        }), matArmor));
        headOffset.add(chamfron);
    }

    // ---- 3. Articulated Bat-Dragon Wings (makeBackMountWingChain + makeSkinnedWingMembrane) ----
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.78), sWing.topY - 0.045 * S, L.wingShoulderZ],
            flankAnchorInHub: [sgn * (sMid.rx * 0.84), sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S],
            humerusLength: L.wingHumerusLen,
            radiusLength: L.wingRadiusLen,
            manusLength: L.wingManusLen,
            foldAmount: L.wingFold
        });

        // Leading-edge wing arm bones (exact chain endpoints)
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.042 * S], matScales, {
            embedA: 0.035 * S, embedB: 0.018 * S, radialSeg: 7, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.040 * S, 0.028 * S], matScales, {
            embedA: 0.018 * S, embedB: 0.015 * S, radialSeg: 7, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.026 * S, 0.012 * S], matScales, {
            embedA: 0.014 * S, embedB: 0.008 * S, radialSeg: 6, parent: chain.wristHost
        });

        // Curved thumb claw at wrist apex
        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube(
            [[0, 0, 0], [sgn * 0.045 * S, 0.08 * S, 0.06 * S], [sgn * 0.055 * S, 0.11 * S, 0.12 * S]],
            [0.022 * S, 0.014 * S, 0.003 * S], 6, 6, { profile: 'round' }
        ), matHorn);
        chain.wristHost.add(thumbClaw);

        // Finger spars skipping isLeadingEdge (prevents duplicate manus spar)
        chain.fingerSparsInWrist.forEach((spar, fIdx) => {
            if (spar.isLeadingEdge) return;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.016 * S, 0.007 * S], matHorn, {
                embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 6, parent: chain.wristHost
            });
        });

        // Continuous skinned bat-dragon membrane
        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            segU: 10, segV: 6, curvesInRootBoneSpace: true,
            parent: bodyPivot, receiveShadow: false
        });

        if (side === 'l') {
            wingSpanEst = Math.abs(chain.jointPositionsInHub[3][0]) * 2;
        }

        // Heavy brass wing-root pauldron guards on Grand/Tier 3
        if (armorTier >= 3) {
            const wGuard = makeMesh(`wing_pauldron_${side}`, makeCurvedPatch(0.18 * S, 0.14 * S, 0.018 * S, 1.8, 0.8, {
                segX: 6, segY: 3, oval: 0.35
            }), matArmor);
            wGuard.position.set(sgn * (sWing.rx * 0.82), sWing.topY - 0.015 * S, L.wingShoulderZ + 0.02 * S);
            wGuard.rotation.set(-0.35, sgn * 1.15, 0);
            bodyPivot.add(wGuard);
        }
    }

    // ---- 4. Quadruped Digitigrade Legs (+X Rotation Sign Law) & Reptile Talons ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? 4 : -22;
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
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.125) * S,
                rJoint: 0.074 * S,
                rEnd: 0.058 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.76), originY, zPos],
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

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.05 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greave = makeMesh(`leg_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                }), matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // ---- 5. Skinned Dragon Tail, Ridge Spikes & Spade Tip ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        points: [[0, 0, 0], [0, -0.08 * S, -0.36 * S], [0, -0.14 * S, -0.76 * S], [0, -0.06 * S, -1.12 * S]],
        radii: [0.135 * S, 0.092 * S, 0.056 * S, 0.024 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const tb of tailRes.bones) {
        registerJoint(tb, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    // Tail ridge spikes on bones[0] & bones[1]
    [0, 1].forEach((bIdx) => {
        const tSp = makeMesh(`dragon_tail_spine_${bIdx + 1}`, makeTaperedTube(
            [[0, 0, 0], [0, 0.075 * S * L.hornScale, -0.04 * S], [0, 0.105 * S * L.hornScale, -0.10 * S]],
            [0.022 * S, 0.013 * S, 0.003 * S], 5, 6, { profile: 'round' }
        ), matHorn);
        tSp.position.set(0, (0.072 - bIdx * 0.022) * S, -0.06 * S);
        tailRes.bones[bIdx].add(tSp);
    });

    // Sculpted diamond arrow spade on tailRes.tipBone at [0, 0, 0]
    const spadePts = [
        [0, 0.02 * S],
        [0.085 * S * L.hornScale, -0.08 * S],
        [0.036 * S * L.hornScale, -0.14 * S],
        [0, -0.26 * S * L.hornScale],
        [-0.036 * S * L.hornScale, -0.14 * S],
        [-0.085 * S * L.hornScale, -0.08 * S]
    ];
    const tailSpade = markNamedPart(makeMesh('dragon_tail_spade', makeBeveledExtrude(spadePts, 0.022 * S, 0.006 * S, {
        axis: 'y', bevelSegments: 2
    }), matHorn));
    tailRes.tipBone.add(tailSpade);

    // ---- 6. Riding Tack, Conformed Saddle, Breastplate, Bedroll & Asymmetric Satchel ----
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('dragon_saddle_pad', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, { thickness: 0.022 * S, clearance: 0.008 * S }
        ), matLeather));
        bodyPivot.add(saddlePad);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.022 * S);
        const cantle = makeMesh('dragon_saddle_cantle', makeRoundedBox(0.26 * S, 0.11 * S, 0.055 * S, 0.018 * S, 2, 2.3), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.038 * S, cantlePt[2]);
        cantle.rotation.x = -0.32;
        bodyPivot.add(cantle);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.022 * S);
        const pommel = makeMesh('dragon_saddle_pommel', makeRoundedBox(0.20 * S, 0.09 * S, 0.052 * S, 0.016 * S, 2, 2.3), matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.032 * S, pommelPt[2]);
        pommel.rotation.x = 0.24;
        bodyPivot.add(pommel);

        // Hero Asymmetry: Conformed rolled expedition bedroll on right flank
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matArmor
        }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric leather saddlebag pouch on left flank with heraldic crest decal
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, Math.PI * 0.48, 0.022 * S);
        const bagGroup = K.makeGroup('dragon_saddlebag_l_grp');
        bagGroup.position.set(...bagFrame.pos);
        bagGroup.rotation.set(0, 0, -0.22);
        const bagBody = markNamedPart(makeMesh('dragon_saddlebag_l', makeRoundedBox(0.08 * S, 0.16 * S, 0.19 * S, 0.020 * S, 2, 2.4), matLeather));
        bagGroup.add(bagBody);
        const bagFlap = makeMesh('dragon_saddlebag_flap_l', makeRoundedBox(0.086 * S, 0.065 * S, 0.196 * S, 0.014 * S, 1, 2.4), matArmor);
        bagFlap.position.set(0.004 * S, 0.048 * S, 0);
        bagGroup.add(bagFlap);
        mountSurfaceDecal('dragon_bag_crest_decal', bagBody, matCrestDecal, [0.10 * S, 0.10 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: bagGroup
        });
        bodyPivot.add(bagGroup);
    }

    if (armorTier >= 2) {
        // Pectoral armored breastplate with ember core medallion
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.68);
        const breastplate = markNamedPart(makeMesh('dragon_breastplate', makeCurvedPatch(
            sChest.rx * 1.48, 0.24 * S, 0.024 * S, 1.45, 0.75, { segX: 8, segY: 4, oval: 0.30 }
        ), matArmor));
        breastplate.position.set(0, sChest.cy - 0.05 * S, L.halfL * 0.72);
        breastplate.rotation.x = 0.48;
        bodyPivot.add(breastplate);

        const chestCore = makeMesh('dragon_chest_ember', makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.55 }), matEmber);
        chestCore.position.set(0, sChest.cy - 0.045 * S, L.halfL * 0.75);
        bodyPivot.add(chestCore);
    }

    // ---- 7. Strongly-Bound Sockets & Swinging Stirrups ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.038 * S, 0.006 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.032 * S, 0.08 * S, 0.092 * S, 0.012 * S, 1, 2.6), matArmor);
        iron.position.set(0, -0.30 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.32 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    const bagSocketFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, Math.PI * 0.48, 0.065 * S);
    addSocket('saddlebag_l', bodyPivot, bagSocketFrame.pos, [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawPivot) {
        const mouthPos = faceRes.jawMouthAnchorLocal || [0, 0.02 * S, L.headLen * 0.58];
        addSocket('mouth_fx', faceRes.jawPivot, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    } else {
        addSocket('mouth_fx', headOffset, [0, -0.04 * S, L.headLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // ---- 8. Analytical Colliders & Finalize ----
    addAutoCollider(animGroup, { name: 'col_dragon_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            stirrupDropY: Number((0.32 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}