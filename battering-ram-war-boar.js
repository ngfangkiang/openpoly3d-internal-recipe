// Asset: battering_ram_war_boar | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Low-slung barrel-chested war-boar mount with conformed battering-ram chamfron, upward curved tusks,
// articulated jaw & ears, 3-bone digitigrade legs with hooves/greaves, war-saddle, bedroll & flank siege gear.

export const meta = {
    id: 'battering_ram_war_boar',
    name: 'Battering-Ram Armored War-Boar',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'siege_ram'],
    sceneTags: ['mount', 'boar', 'war_boar', 'battering_ram', 'armored', 'siege', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_russet', options: ['ironclad_russet', 'obsidian_siege', 'frost_tusker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.38, max: 1.72, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironclad War-Boar',
            values: { colorway: 'ironclad_russet', accentColor: '', bodyLength: 1.54, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Bristle Boar',
            values: { colorway: 'ironclad_russet', accentColor: '', bodyLength: 1.38, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Dreadnought Boar',
            values: { colorway: 'obsidian_siege', accentColor: '', bodyLength: 1.72, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Ember-Forge Ram',
            values: { colorway: 'obsidian_siege', accentColor: '#FF5A1F', bodyLength: 1.56, hornOrCrestScale: 1.1, armorTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Frost-Clan Scout Boar',
            values: { colorway: 'frost_tusker', accentColor: '#00E5FF', bodyLength: 1.60, hornOrCrestScale: 1.2, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['dwarf_siege_rider', 'war_boar_pike', 'siege_camp_palisade', 'ironbound_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSmoothBlob,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_russet', 'obsidian_siege', 'frost_tusker'], 'ironclad_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.72, 1.54);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ironclad_russet: {
            hide: '#5C3B28', belly: '#8C654A', bristle: '#281C16', tusk: '#EFE4CC',
            armor: '#4A525E', brass: '#D4A24C', leather: '#5A3A22', cloth: '#A8323E',
            rune: '#FF8C24', eye: '#E07A1F'
        },
        obsidian_siege: {
            hide: '#2D2A32', belly: '#4C4652', bristle: '#17151C', tusk: '#E5DBC6',
            armor: '#363C47', brass: '#C98F3A', leather: '#3B2820', cloth: '#7A2430',
            rune: '#FF5A1F', eye: '#FF6B2B'
        },
        frost_tusker: {
            hide: '#6E7580', belly: '#A8B0BC', bristle: '#3A414C', tusk: '#F2EFE6',
            armor: '#7B8A9C', brass: '#D8B464', leather: '#4D3B2C', cloth: '#2B5E9E',
            rune: '#00E5FF', eye: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_russet;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.37 * S,
        chestRy: 0.39 * S,
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: -0.02 * S,
        headLen: 0.52 * S,
        craniumW: 0.29 * S,
        craniumH: 0.27 * S,
        snoutW: 0.175 * S,
        snoutH: 0.165 * S,
        neckH: 0.15 * S,
        neckFwd: 0.23 * S,
        tuskScale: hornOrCrestScale * S,
        crestScale: hornOrCrestScale * S,
        rRivet: 0.011 * S,
        rShield: 0.13 * S
    });

    const matHide = makeMat('mat_boar_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_boar_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBristle = makeMat('mat_boar_bristle', 'cloth_accent', {
        color: pal.bristle, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTusk = makeMat('mat_boar_tusk', 'organic_skin', {
        color: pal.tusk, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matArmor = makeMat('mat_boar_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_boar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_boar_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_boar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_boar_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_boar_emblem', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.tusk, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.tusk;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.62);
        ctx.quadraticCurveTo(w * 0.26, h * 0.36, w * 0.42, h * 0.28);
        ctx.quadraticCurveTo(w * 0.35, h * 0.46, w * 0.40, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.70, h * 0.62);
        ctx.quadraticCurveTo(w * 0.74, h * 0.36, w * 0.58, h * 0.28);
        ctx.quadraticCurveTo(w * 0.65, h * 0.46, w * 0.60, h * 0.62);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_russet;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_boar_hide) matByName.mat_boar_hide.color.set(p.hide);
        if (matByName.mat_boar_belly) matByName.mat_boar_belly.color.set(p.belly);
        if (matByName.mat_boar_bristle) matByName.mat_boar_bristle.color.set(p.bristle);
        if (matByName.mat_boar_tusk) matByName.mat_boar_tusk.color.set(p.tusk);
        if (matByName.mat_boar_armor) matByName.mat_boar_armor.color.set(p.armor);
        if (matByName.mat_boar_brass) matByName.mat_boar_brass.color.set(p.brass);
        if (matByName.mat_boar_leather) matByName.mat_boar_leather.color.set(p.leather);
        if (matByName.mat_boar_cloth) matByName.mat_boar_cloth.color.set(p.cloth);
        if (matByName.mat_boar_rune) {
            matByName.mat_boar_rune.color.set(g);
            setDayEmissive(matByName.mat_boar_rune, g, 0.24);
            setNightEmissive(matByName.mat_boar_rune, g, 1.45);
        }
    });

    // ---- 1. Root Pivot & Muscular War-Boar Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.90, 0.84, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.07,
        sternalKeel: 0.15,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('boar_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Static muscular scapula & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.24, seed: sgn > 0 ? 11 : 17 });
        const scapMesh = makeMesh(`boar_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.05 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.09 * S);

        const haunchGeo = makeSmoothBlob(0.175 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.74, scaleY: 1.08, scaleZ: 1.22, seed: sgn > 0 ? 23 : 29 });
        const haunchMesh = makeMesh(`boar_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.66), sRear.cy + 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.09 * S);
    }

    // Ventral countershading belly patch (strictly inside [-0.76*halfL, +0.76*halfL])
    for (let i = 0; i < 3; i++) {
        const zB = (-0.50 + i * 0.50) * L.halfL;
        const sB = torsoSpec.evalAtZ(zB);
        const bellyPatch = makeMesh(
            `boar_belly_patch_${i}`,
            makeCurvedPatch(sB.rx * 1.18, L.halfL * 0.52, 0.016 * S, 1.45 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.65 }),
            matBelly
        );
        bellyPatch.position.set(0, sB.botY + 0.012 * S, zB);
        bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyPatch);
    }

    // Dorsal bristle ridge ahead of saddle (strictly outside |z - saddleZ| <= 0.14 * S)
    for (let i = 0; i < 4; i++) {
        const zC = L.saddleZ + (0.24 + i * 0.11) * S;
        if (zC > L.halfL * 0.84) break;
        const pt = torsoSpec.evalSurfaceAt(zC, 0, -0.012 * S);
        const hSpike = (0.095 + (i % 2) * 0.022) * L.crestScale;
        const tuft = makeMesh(
            `boar_dorsal_bristle_${i}`,
            makeBeveledExtrude(
                [[-0.048 * S, 0], [0.056 * S, 0], [0.015 * S, hSpike], [-0.032 * S, hSpike * 0.78]],
                0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }
            ),
            matBristle
        );
        tuft.position.set(pt[0], pt[1], pt[2]);
        tuft.rotation.set(0, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
        bodyPivot.add(tuft);
    }

    // ---- 2. Bull-Neck, War-Boar Skull, Snout, Tusks & Battering-Ram Chamfron ----
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.045 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'boar_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.24 * S, rMid: 0.21 * S, rTip: 0.175 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck bristle mane using evalNeckAt
    for (let i = 0; i < 3; i++) {
        const u = 0.20 + i * 0.26;
        const nInfo = neckRes.evalNeckAt(u, -0.008 * S);
        const hMane = (0.105 - i * 0.012) * L.crestScale;
        const mane = makeMesh(
            `boar_neck_bristle_${i}`,
            makeBeveledExtrude(
                [[-0.045 * S, 0], [0.052 * S, 0], [0.014 * S, hMane], [-0.030 * S, hMane * 0.72]],
                0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }
            ),
            matBristle
        );
        mane.position.set(...nInfo.localPos);
        nInfo.bone.add(mane);
    }

    // Ventral neck gorget plates when armorTier >= 2 using evalNeckSurfaceAt(u, Math.PI, offset)
    if (armorTier >= 2) {
        for (let i = 0; i < 2; i++) {
            const u = 0.28 + i * 0.32;
            const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.010 * S);
            const gorget = makeMesh(
                `boar_throat_gorget_${i}`,
                makeCurvedPatch(0.24 * S, 0.105 * S, 0.018 * S, 2.0 / S, 0.4 / S, { segX: 6, segY: 3 }),
                matArmor
            );
            gorget.position.set(...vInfo.localPos);
            gorget.rotation.set(vInfo.rotX + Math.PI * 0.5, 0, 0);
            vInfo.bone.add(gorget);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-35, 35], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('boar_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matBristle, horn: matTusk, nostril: matBristle, trimDark: matLeather, teeth: matTusk
    }, {
        faceHost: headOffset, archetypeRole: 'canine_fox', irisColor: pal.eye,
        pupilShape: 'round', browFierceness: 0.82, hasArticulatedJaw: true, jawOpenRatio: 0.0, fangPairs: 1
    });

    // Sculpted boar rostral snout disc
    const snoutPt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.012 * S);
    const snoutDisc = markNamedPart(makeMesh(
        'boar_snout_disc',
        makeLatheProfile([
            [0, 0], [0.068 * S, 0.004 * S], [0.084 * S, 0.018 * S], [0.082 * S, 0.044 * S],
            [0.066 * S, 0.058 * S], [0, 0.060 * S]
        ], 14, [1.14, 1.0, 0.88]),
        matBelly
    ));
    snoutDisc.position.set(0, snoutPt[1] - 0.012 * S, snoutPt[2] - 0.010 * S);
    snoutDisc.rotation.set(Math.PI * 0.5, 0, 0);
    headOffset.add(snoutDisc);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostril = makeMesh(`boar_nostril_${side}`, makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.6 }), matBristle);
        nostril.position.set(sgn * 0.032 * S, snoutPt[1] - 0.008 * S, snoutPt[2] + 0.042 * S);
        headOffset.add(nostril);
    }

    // Articulated boar ears (asymmetric notch & brass ring on right ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.22, sgn * 52, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 22], z: [-22, 22] }
        }));
        const earPts = side === 'r'
            ? [[-0.038 * S, 0], [0.040 * S, 0], [0.046 * S, 0.075 * S], [0.022 * S, 0.092 * S], [0.034 * S, 0.115 * S], [0.004 * S, 0.155 * S], [-0.032 * S, 0.088 * S]]
            : [[-0.038 * S, 0], [0.040 * S, 0], [0.048 * S, 0.082 * S], [0.004 * S, 0.162 * S], [-0.034 * S, 0.088 * S]];
        const earMesh = makeMesh(`boar_ear_${side}`, makeBeveledExtrude(earPts, 0.015 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matHide);
        earMesh.rotation.set(-0.22, sgn * 0.42, -sgn * 0.34);
        earPivot.add(earMesh);
        if (side === 'r') {
            const earRing = makeMesh('boar_ear_ring_r', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12), matBrass);
            earRing.position.set(0.032 * S, 0.082 * S, 0.012 * S);
            earRing.rotation.set(0.3, 0.8, 0);
            earPivot.add(earRing);
        }
    }

    // Massive upward-curving war-boar tusks + upper whet-tusks + optional steel ram-tusk blades
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskBase = evalCreatureHeadPoint(headSpec, 0.72, sgn * 116, -0.018 * S);
        const tS = L.tuskScale;
        const tuskPts = [
            [tuskBase[0], tuskBase[1] - 0.018 * S, tuskBase[2]],
            [tuskBase[0] + sgn * 0.085 * tS, tuskBase[1] - 0.012 * tS, tuskBase[2] + 0.075 * tS],
            [tuskBase[0] + sgn * 0.155 * tS, tuskBase[1] + 0.055 * tS, tuskBase[2] + 0.135 * tS],
            [tuskBase[0] + sgn * 0.140 * tS, tuskBase[1] + 0.175 * tS, tuskBase[2] + 0.155 * tS],
            [tuskBase[0] + sgn * 0.095 * tS, tuskBase[1] + 0.255 * tS, tuskBase[2] + 0.125 * tS]
        ];
        const tuskMesh = markNamedPart(makeMesh(
            `boar_tusk_${side}`,
            makeTaperedTube(tuskPts, [0.034 * tS, 0.030 * tS, 0.024 * tS, 0.015 * tS, 0.004 * tS], 14, 10),
            matTusk
        ));
        headOffset.add(tuskMesh);

        // Smaller upper whet-tusk
        const upPts = [
            [tuskBase[0], tuskBase[1] + 0.016 * S, tuskBase[2] - 0.025 * S],
            [tuskBase[0] + sgn * 0.058 * tS, tuskBase[1] + 0.012 * tS, tuskBase[2] + 0.015 * tS],
            [tuskBase[0] + sgn * 0.082 * tS, tuskBase[1] + 0.052 * tS, tuskBase[2] + 0.022 * tS]
        ];
        headOffset.add(makeMesh(`boar_upper_tusk_${side}`, makeTaperedTube(upPts, [0.020 * tS, 0.014 * tS, 0.004 * tS], 8, 8), matTusk));

        if (armorTier >= 1) {
            const band = makeMesh(`boar_tusk_band_${side}`, new THREE.TorusGeometry(0.030 * tS, 0.008 * S, 6, 10), matBrass);
            band.position.set(tuskPts[1][0], tuskPts[1][1], tuskPts[1][2]);
            band.rotation.set(0.55, sgn * 0.65, 0);
            headOffset.add(band);
        }
        if (armorTier >= 2) {
            const bladePts = [
                [tuskPts[1][0] + sgn * 0.012 * S, tuskPts[1][1], tuskPts[1][2] + 0.016 * S],
                [tuskPts[2][0] + sgn * 0.022 * S, tuskPts[2][1] + 0.010 * S, tuskPts[2][2] + 0.028 * S],
                [tuskPts[3][0] + sgn * 0.016 * S, tuskPts[3][1] + 0.018 * S, tuskPts[3][2] + 0.022 * S],
                [tuskPts[4][0] + sgn * 0.005 * S, tuskPts[4][1] + 0.020 * S, tuskPts[4][2] + 0.010 * S]
            ];
            headOffset.add(makeMesh(
                `boar_tusk_blade_${side}`,
                makeTaperedTube(bladePts, [0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S], 10, 6, { profile: 'blade_lock' }),
                matArmor
            ));
        }
    }

    // Battering-Ram Chamfron & Siege Ram Prow (armorTier >= 1 light browband, >= 2 full ram, >= 3 dreadnought ram)
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, (armorTier >= 2 ? 0.044 : 0.016) * S);
    if (armorTier === 1) {
        const browBand = makeMesh(
            'boar_brow_band',
            makeConformedHeadArmor(headSpec, { tStart: 0.24, tEnd: 0.56, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 68, crestHeight: 0.010 * S }),
            matArmor
        );
        headOffset.add(browBand);
    }
    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh(
            'boar_ram_chamfron',
            makeConformedHeadArmor(headSpec, {
                tStart: 0.06, tEnd: 0.88, clearance: 0.013 * S, thickness: 0.020 * S, spanAngleDeg: 74, crestHeight: 0.026 * S
            }),
            matArmor
        ));
        headOffset.add(chamfron);

        // Heavy Battering-Ram Wedge Prow bolted along nasal bridge
        const ramStart = evalCreatureHeadPoint(headSpec, 0.30, 0, 0.024 * S);
        const ramTip = evalCreatureHeadPoint(headSpec, 0.96, 0, 0.022 * S);
        const ramLen = (ramTip[2] - ramStart[2]) + 0.14 * L.crestScale;
        const ramProw = markNamedPart(makeMesh(
            'boar_battering_ram_prow',
            makeBeveledExtrude(
                [
                    [-ramLen * 0.45, -0.028 * S],
                    [ramLen * 0.48, -0.042 * S],
                    [ramLen * 0.58, 0.016 * S],
                    [ramLen * 0.36, 0.082 * S],
                    [-ramLen * 0.38, 0.064 * S]
                ],
                0.155 * S, 0.016 * S, { axis: 'x', bevelSegments: 2, creaseDeg: 36 }
            ),
            matArmor
        ));
        ramProw.position.set(0, (ramStart[1] + ramTip[1]) * 0.5 + 0.018 * S, (ramStart[2] + ramTip[2]) * 0.5 + 0.045 * S);
        ramProw.rotation.set(0.18, 0, 0);
        headOffset.add(ramProw);

        // Brass siege bumper cap & rivets on ram prow
        const ramCap = makeMesh(
            'boar_ram_brass_cap',
            makeRoundedBox(0.172 * S, 0.092 * S, 0.068 * S, 0.016 * S, 2, 2.3),
            matBrass
        );
        ramCap.position.set(0, ramTip[1] + 0.012 * S, ramTip[2] + 0.072 * S);
        ramCap.rotation.set(0.18, 0, 0);
        headOffset.add(ramCap);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rivet = makeMesh(`boar_ram_rivet_${side}`, makeSmoothBlob(L.rRivet * 1.35, { wSeg: 6, hSeg: 5 }), matBrass);
            rivet.position.set(sgn * 0.072 * S, ramStart[1] + 0.036 * S, ramStart[2] + 0.065 * S);
            headOffset.add(rivet);
        }

        if (armorTier >= 3) {
            // Dreadnought flanged cheek-guards & twin ram horns
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const cheekPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, 0.014 * S);
                const cheekGuard = makeMesh(
                    `boar_cheek_guard_${side}`,
                    makeCurvedPatch(0.15 * S, 0.14 * S, 0.018 * S, 1.8 / S, 0.8 / S, { segX: 6, segY: 3 }),
                    matArmor
                );
                cheekGuard.position.set(...cheekPt);
                cheekGuard.rotation.set(0.12, sgn * Math.PI * 0.48, 0);
                headOffset.add(cheekGuard);
            }
            const ramSpike = makeMesh(
                'boar_ram_crest_blade',
                makeBeveledExtrude(
                    [[-0.08 * S, 0], [0.14 * S, 0], [0.18 * S, 0.065 * L.crestScale], [-0.04 * S, 0.052 * L.crestScale]],
                    0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }
                ),
                matBrass
            );
            ramSpike.position.set(0, ramStart[1] + 0.078 * S, ramStart[2] + 0.095 * S);
            ramSpike.rotation.set(0.18, 0, 0);
            headOffset.add(ramSpike);
        }
    }

    // Localized glowing forge-rune gem on forehead (clear above chamfron!)
    const browRune = makeMesh('boar_brow_rune', makeRoundedBox(0.042 * S, 0.048 * S, 0.028 * S, 0.010 * S, 2, 2.4), matRune);
    browRune.position.set(0, browPt[1] + (armorTier >= 2 ? 0.046 : 0.012) * S, browPt[2] + (armorTier >= 2 ? 0.032 : 0.014) * S);
    headOffset.add(browRune);

    // ---- 3. 3-Bone Digitigrade Quadruped Legs, Hooves & Greaves ----
    const deg = Math.PI / 180;
    const legLengths = { front: L.hipY - 0.06 * S, rear: L.hipY - 0.06 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) legLengths.front = totalDrop;
        else legLengths.rear = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.132 : 0.126) * S,
                rJoint: 0.086 * S,
                rEnd: 0.064 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matHide, claw: matBristle
            }, { scale: S * 1.12 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 3 && isFront) {
                const greave = makeMesh(
                    `boar_greave_${prefix}${side}`,
                    makeConformedLimbCuff(leg, {
                        segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78,
                        clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
                    }),
                    matArmor
                );
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // ---- 4. Curly Tufted War-Boar Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'boar_tail',
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -0.14 * S],
            [0, -0.16 * S, -0.22 * S],
            [0, -0.10 * S, -0.28 * S]
        ],
        radii: [0.038 * S, 0.026 * S, 0.020 * S, 0.014 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('boar_tail_tuft', makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 0.85, scaleZ: 1.65 }), matBristle);
    tailTuft.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTuft);
    if (armorTier >= 2) {
        const tailRing = makeMesh('boar_tail_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 10), matBrass);
        tailRing.position.set(0, 0, 0.02 * S);
        tailRes.tipBone.add(tailRing);
    }

    // ---- 5. War-Saddle, Barding, Clan Shield, Bedroll & Siege Gear ----
    if (armorTier === 0) {
        const girth = makeMesh(
            'boar_girth_strap',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.06 * S, L.saddleZ + 0.06 * S, { spanAngleDeg: 135, thickness: 0.014 * S, clearance: 0.008 * S }),
            matLeather
        );
        bodyPivot.add(girth);
    } else {
        const blanket = markNamedPart(makeMesh(
            'boar_saddle_blanket',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, { spanAngleDeg: 120, thickness: 0.016 * S, clearance: 0.008 * S }),
            matCloth
        ));
        bodyPivot.add(blanket);

        const saddle = markNamedPart(makeMesh(
            'boar_war_saddle',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.20 * S, { spanAngleDeg: 92, thickness: 0.024 * S, clearance: 0.024 * S }),
            matLeather
        ));
        bodyPivot.add(saddle);

        // Armored cantle & pommel strictly outside |z - saddleZ| <= 0.14 * S
        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.036 * S);
        const cantle = makeMesh(
            'boar_saddle_cantle',
            makeCurvedPatch(0.32 * S, 0.13 * S, 0.028 * S, 1.8 / S, 0.4 / S, { segX: 6, segY: 3 }),
            armorTier >= 2 ? matArmor : matLeather
        );
        cantle.position.set(0, cantlePt[1] + 0.045 * S, cantlePt[2]);
        cantle.rotation.set(-0.28, 0, 0);
        bodyPivot.add(cantle);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.036 * S);
        const pommel = makeMesh(
            'boar_saddle_pommel',
            makeRoundedBox(0.24 * S, 0.095 * S, 0.052 * S, 0.016 * S, 2, 2.4),
            armorTier >= 2 ? matBrass : matLeather
        );
        pommel.position.set(0, pommelPt[1] + 0.032 * S, pommelPt[2]);
        pommel.rotation.set(0.24, 0, 0);
        bodyPivot.add(pommel);

        // Hero Asymmetric Accent #1 (Right Flank): Conformed expedition bedroll
        buildSaddleBedroll('boar_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2 (Left Flank): Ironbound war-satchel hugged to flank
        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.26 * S, 1.02, 0.045 * S - 0.014 * S);
        const satchel = markNamedPart(makeMesh(
            'boar_war_satchel_l',
            makeRoundedBox(0.095 * S, 0.165 * S, 0.21 * S, 0.018 * S, 2, 2.4),
            matLeather
        ));
        satchel.position.set(...satchelFrame.pos);
        satchel.rotation.set(...satchelFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        const satchelClasp = makeMesh('boar_satchel_clasp_l', makeRoundedBox(0.032 * S, 0.042 * S, 0.038 * S, 0.008 * S, 1, 2.4), matBrass);
        satchelClasp.position.set(satchelFrame.pos[0] + 0.045 * S, satchelFrame.pos[1] - 0.015 * S, satchelFrame.pos[2]);
        bodyPivot.add(satchelClasp);
    }

    // Heavy Barding Plates (armorTier >= 2)
    if (armorTier >= 2) {
        // Chest peytral breastplate
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.72, 0, 0.014 * S);
        const peytral = markNamedPart(makeMesh(
            'boar_chest_peytral',
            makeCurvedPatch(L.chestRx * 1.48, 0.24 * S, 0.022 * S, 1.65 / S, 0.5 / S, { segX: 6, segY: 3 }),
            matArmor
        ));
        peytral.position.set(0, sFront.cy - 0.08 * S, L.halfL * 0.86);
        peytral.rotation.set(0.35, 0, 0);
        bodyPivot.add(peytral);

        const peytralTrim = makeMesh('boar_peytral_boss', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, scaleZ: 0.55 }), matBrass);
        peytralTrim.position.set(0, sFront.cy - 0.06 * S, L.halfL * 0.89 + 0.012 * S);
        bodyPivot.add(peytralTrim);

        // Rear croup barding plate (polishes back_34 & top_down)
        const croupBarding = markNamedPart(makeMesh(
            'boar_croup_barding',
            makeConformedSaddlePad(torsoSpec, -L.halfL * 0.74, L.saddleZ - 0.24 * S, { spanAngleDeg: 112, thickness: 0.020 * S, clearance: 0.016 * S }),
            matArmor
        ));
        bodyPivot.add(croupBarding);

        // Left & Right heavy shoulder/flank barding plates
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fFront = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.12, 0.016 * S);
            const shoulderPlate = markNamedPart(makeMesh(
                `boar_shoulder_barding_${side}`,
                makeCurvedPatch(0.32 * S, 0.24 * S, 0.022 * S, 1.5 / S, 0.7 / S, { segX: 6, segY: 3 }),
                matArmor
            ));
            shoulderPlate.position.set(...fFront.pos);
            shoulderPlate.rotation.set(0.08, sgn * Math.PI * 0.48, -sgn * 0.16);
            bodyPivot.add(shoulderPlate);

            const rimBar = makeMesh(`boar_shoulder_trim_${side}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.28 * S, 0.008 * S, 1, 2.4), matBrass);
            rimBar.position.set(fFront.pos[0] + sgn * 0.016 * S, fFront.pos[1] - 0.085 * S, fFront.pos[2]);
            bodyPivot.add(rimBar);

            // Clan heraldic round shield boss on left shoulder barding
            if (side === 'l') {
                const shieldGeo = makeLatheProfile([
                    [0, 0], [L.rShield, 0.004 * S], [L.rShield * 0.96, 0.024 * S], [L.rShield * 0.86, 0.032 * S], [0, 0.034 * S]
                ], 16);
                const shieldMesh = markNamedPart(makeMesh('boar_clan_shield_l', shieldGeo, matBrass));
                shieldMesh.position.set(fFront.pos[0] + 0.020 * S, fFront.pos[1] + 0.012 * S, fFront.pos[2] + 0.01 * S);
                shieldMesh.rotation.set(0, 0, -Math.PI * 0.5);
                bodyPivot.add(shieldMesh);

                mountSurfaceDecal('boar_clan_emblem_decal', shieldMesh, matShieldDecal, [L.rShield * 1.62, L.rShield * 1.62], {
                    face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: shieldMesh
                });
            }

            // Tier 3 Siege Dreadnought: Flank ember-brazier lantern pods
            if (armorTier >= 3) {
                const podBase = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.06 * S, sgn * 0.82, 0.020 * S);
                const podPos = [podBase.pos[0] + sgn * 0.095 * S, podBase.pos[1] + 0.115 * S, podBase.pos[2]];
                makeStrutBetween(`boar_brazier_strut_${side}`, podBase.pos, podPos, [0.018 * S, 0.014 * S], matArmor, { embed: 0.018 * S, parent: bodyPivot });

                const brazierCup = makeMesh(
                    `boar_brazier_cup_${side}`,
                    makeLatheProfile([
                        [0, -0.055 * S], [0.042 * S, -0.048 * S], [0.062 * S, 0.0],
                        [0.056 * S, 0.055 * S], [0.040 * S, 0.062 * S], [0, 0.060 * S]
                    ], 12),
                    matArmor
                );
                brazierCup.position.set(...podPos);
                bodyPivot.add(brazierCup);

                const emberCore = makeMesh(`boar_brazier_ember_${side}`, makeSmoothBlob(0.040 * S, { wSeg: 8, hSeg: 6, scaleY: 1.2 }), matRune);
                emberCore.position.set(podPos[0], podPos[1] + 0.052 * S, podPos[2]);
                bodyPivot.add(emberCore);
            }
        }
        // Keep chestFrame reference clean
        void chestFrame;
    }

    // ---- 6. Mandatory Mounts Sockets, Swinging Stirrups & Colliders ----
    const seatOffset = (armorTier >= 1 ? 0.050 : 0.022) * S;
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, seatOffset);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.028 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.24 * S, 0.042 * S, 0.006 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.12 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, 2.6), matBrass);
        iron.position.set(0, -0.26 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.29 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        addSocket(`bridle_${side}`, headOffset, [sgn * 0.095 * S, -0.025 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.04 * S), sRear.cy + 0.06 * S, L.saddleZ - 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.62, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawHost) || headOffset, [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_boar_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_boar_ram_head', type: 'box', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legLengths.front + legLengths.rear) * 0.5).toFixed(4)),
            frontLegLength: Number(legLengths.front.toFixed(4)),
            rearLegLength: Number(legLengths.rear.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.29 * S).toFixed(4))
        }
    });
}