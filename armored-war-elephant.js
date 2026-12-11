// Asset: armored_war_elephant | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Vinyl Chibi Heroic War Elephant with articulated trunk, ears, tusks, barding & siege howdah

export const meta = {
    id: 'armored_war_elephant',
    name: 'Armored War Elephant',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets', 'siege_platform'],
    sceneTags: ['mount', 'elephant', 'war_elephant', 'howdah', 'barding', 'quadruped', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_crimson',
            options: ['imperial_crimson', 'jade_dynasty', 'obsidian_siege']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.88, min: 1.68, max: 2.12, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial War Elephant',
            values: { colorway: 'imperial_crimson', accentColor: '', bodyLength: 1.88, tuskScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unarmored Bull',
            values: { colorway: 'imperial_crimson', accentColor: '', bodyLength: 1.68, tuskScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Siege Howdah',
            values: { colorway: 'jade_dynasty', accentColor: '', bodyLength: 2.12, tuskScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Siege Vanguard',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bodyLength: 1.94, tuskScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ceremonial Caparison',
            values: { colorway: 'jade_dynasty', accentColor: '#00E5FF', bodyLength: 1.82, tuskScale: 1.1, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['war_elephant_mahout', 'siege_ballista_turret', 'imperial_war_banner', 'bronze_war_drum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeCurvedPatch, makeSubdividedSheet, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'jade_dynasty', 'obsidian_siege'], 'imperial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.68, 2.12, 1.88);
    const tuskScale = clamp(options.tuskScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        imperial_crimson: {
            hide: '#6E747D', belly: '#8C9199', cloth: '#B8323E', trim: '#D4A24C',
            steel: '#5A636E', wood: '#7D512D', leather: '#52341F', ivory: '#F2E7D0', glow: '#FF9E2C'
        },
        jade_dynasty: {
            hide: '#7B7E78', belly: '#9CA096', cloth: '#2B6E57', trim: '#DEC068',
            steel: '#68767A', wood: '#6E4726', leather: '#4D3321', ivory: '#F5EDD8', glow: '#00E5FF'
        },
        obsidian_siege: {
            hide: '#484D56', belly: '#626873', cloth: '#3B2848', trim: '#C8923E',
            steel: '#3A414A', wood: '#4D3525', leather: '#33231A', ivory: '#E8DEC8', glow: '#FF6B2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.45 * S,
        chestRy: 0.49 * S,
        hipY: 1.02 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.02 * S,
        neckH: 0.22 * S,
        neckFwd: 0.26 * S,
        headLen: 0.56 * S,
        craniumW: 0.43 * S,
        craniumH: 0.47 * S,
        snoutW: 0.22 * S,
        snoutH: 0.22 * S,
        tuskLen: 0.58 * tuskScale * S,
        footPadH: 0.085 * S,
        stirrupDrop: 0.46 * S,
        howdahW: 0.72 * S,
        howdahL: 0.84 * S,
        howdahRailH: 0.30 * S,
        canopyH: 0.66 * S
    });

    const matHide = makeMat('mat_elephant_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.82, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_elephant_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.86, metalness: 0.01, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_elephant_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_elephant_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_elephant_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matSteel = makeMat('mat_elephant_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_elephant_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matIvory = makeMat('mat_elephant_ivory', 'secondary_trim', {
        color: pal.ivory, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHair = makeMat('mat_elephant_hair', 'cloth_accent', {
        color: '#2A2726', roughness: 0.88, metalness: 0.01
    });
    const matGlow = makeMat('mat_elephant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_elephant_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: pal.ivory, transparentBg: false
        });
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, { size: 256, roughness: 0.55, metalness: 0.18, transparent: false });

    const decalShield = makeCanvasDecal('decal_elephant_shield', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.steel, primaryColor: pal.trim, accentColor: pal.cloth, transparentBg: false
        });
    }, { size: 256, roughness: 0.42, metalness: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elephant_hide) matByName.mat_elephant_hide.color.set(p.hide);
        if (matByName.mat_elephant_belly) matByName.mat_elephant_belly.color.set(p.belly);
        if (matByName.mat_elephant_cloth) matByName.mat_elephant_cloth.color.set(p.cloth);
        if (matByName.mat_elephant_brass) matByName.mat_elephant_brass.color.set(p.trim);
        if (matByName.mat_elephant_steel) matByName.mat_elephant_steel.color.set(p.steel);
        if (matByName.mat_elephant_wood) matByName.mat_elephant_wood.color.set(p.wood);
        if (matByName.mat_elephant_leather) matByName.mat_elephant_leather.color.set(p.leather);
        if (matByName.mat_elephant_glow) {
            matByName.mat_elephant_glow.color.set(g);
            setDayEmissive(matByName.mat_elephant_glow, g, 0.22);
            setNightEmissive(matByName.mat_elephant_glow, g, 1.45);
        }
    });

    // ---- 1. Torso & Muscular Massing ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.90, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.025,
        sternalKeel: 0.07,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.04, flankTuck: 0.04, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('elephant_torso', torsoSpec.makeTorsoGeo({
        tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(18, 12)
    }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Light ventral countershading belly patch
    const bellyPatchGeo = makeCurvedPatch(L.chestRx * 1.15, L.len * 0.60, 0.018 * S, 1.45, 0.32, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('elephant_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.018 * S, L.saddleZ);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    // Static shoulder & haunch muscle pads on bodyPivot for chunky elephant silhouette
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.24 * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), scaleX: 0.72, scaleY: 1.12, scaleZ: 1.05, amp: 0.03 });
        const shMesh = makeMesh(`shoulder_mass_${side}`, shGeo, matHide);
        shMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy - 0.04 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(shMesh);
        shGeo.dispose();

        const hpGeo = makeSmoothBlob(0.25 * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), scaleX: 0.75, scaleY: 1.08, scaleZ: 1.05, amp: 0.03 });
        const hpMesh = makeMesh(`haunch_mass_${side}`, hpGeo, matHide);
        hpMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.02 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(hpMesh);
        hpGeo.dispose();
    }

    // ---- 2. Neck, Head, Ears, Articulated Trunk & Tusks ----
    const headSpec = {
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.08 * S,
        browRidge: 0.05 * S,
        cheekboneFlare: 0.04 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'elephant_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.30 * S,
        rMid: 0.27 * S,
        rTip: 0.24 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 2,
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-12, 12] }
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 28], y: [-35, 35], z: [-15, 15] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.20, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('elephant_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    // Domed twin elephant crown bosses for unmistakable silhouette
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bossGeo = makeSmoothBlob(0.145 * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), scaleX: 0.92, scaleY: 1.05, scaleZ: 1.0, amp: 0.02 });
        const boss = makeMesh(`crown_boss_${side}`, bossGeo, matHide);
        const bp = evalCreatureHeadPoint(headSpec, 0.28, sgn * 32, -0.05 * S);
        boss.position.set(bp[0], bp[1] + 0.03 * S, bp[2]);
        headOffset.add(boss);
        bossGeo.dispose();
    }

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matHide, trim: matHair }, {
        faceHost: headOffset,
        archetypeRole: 'default',
        pupilShape: 'round',
        eyeRadius: 0.042 * S,
        browFierceness: 0.35,
        skipNose: true,
        hasArticulatedJaw: false
    });

    // Articulated Flapping Elephant Ears
    const earPts = [
        [0.0, 0.14 * S], [0.16 * S, 0.22 * S], [0.34 * S, 0.16 * S],
        [0.39 * S, -0.02 * S], [0.31 * S, -0.22 * S], [0.14 * S, -0.32 * S],
        [0.02 * S, -0.18 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.22, sgn * 92, -0.025 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: sgn > 0 ? [-32, 22] : [-22, 32], z: [-18, 18] }
        }));
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [0.08, sgn * -0.46, sgn * -0.12], [0, 0, 0], { isPreview: false });
        const mirPts = earPts.map(([u, v]) => [sgn * u, v]);
        const earGeo = makeBeveledExtrude(mirPts, 0.032 * S, 0.012 * S, {
            axis: 'z', cornerRadius: 0.04 * S, cornerSegments: 3, bevelSegments: 2
        });
        const earMesh = makeMesh(`elephant_ear_${side}`, earGeo, matHide);
        earOff.add(earMesh);
        earGeo.dispose();

        const innerPts = earPts.map(([u, v]) => [sgn * (u * 0.72 + 0.03 * S), v * 0.72]);
        const innerGeo = makeBeveledExtrude(innerPts, 0.014 * S, 0.006 * S, {
            axis: 'z', cornerRadius: 0.03 * S, cornerSegments: 2, bevelSegments: 1
        });
        const innerEar = makeMesh(`elephant_ear_inner_${side}`, innerGeo, matBelly);
        innerEar.position.set(0, 0, 0.014 * S);
        earOff.add(innerEar);
        innerGeo.dispose();
    }

    // Articulated Skinned Trunk (4 bones)
    const trunkAnchor = evalCreatureHeadPoint(headSpec, 0.86, 0, -0.04 * S);
    const trunkPivot = markNamedPart(makeBonePivot('trunk_pivot', headOffset, trunkAnchor, {
        role: 'trunk_curl', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-40, 55], y: [-35, 35], z: [-25, 25] }
    }));
    const trunkPts = [
        [0, 0.02 * S, -0.04 * S],
        [0, -0.12 * S, 0.14 * S],
        [0, -0.38 * S, 0.24 * S],
        [0, -0.62 * S, 0.26 * S],
        [0, -0.74 * S, 0.36 * S],
        [0, -0.68 * S, 0.48 * S]
    ];
    const trunkRadii = [0.105 * S, 0.092 * S, 0.074 * S, 0.058 * S, 0.044 * S, 0.034 * S];
    const trunkRes = makeSkinnedTube('elephant_trunk', trunkPts, trunkRadii, matHide, {
        boneCount: 4, bonePrefix: 'trunk', parent: trunkPivot,
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(12, 8)
    });
    for (const b of trunkRes.bones) {
        registerJoint(b, {
            role: 'trunk_segment', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 45], y: [-25, 25] }
        });
    }
    const trunkTipGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.25 });
    const trunkTip = makeMesh('elephant_trunk_tip', trunkTipGeo, matBelly);
    trunkTip.position.set(0, 0, 0);
    trunkRes.tipBone.add(trunkTip);
    trunkTipGeo.dispose();

    // Sculpted Curved Ivory Tusks + Asymmetric Battle Repair Band + Armored Tusk Blades
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuskRoot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 36, -0.03 * S);
        const tLen = L.tuskLen;
        const tuskPts = [
            [tuskRoot[0], tuskRoot[1], tuskRoot[2]],
            [tuskRoot[0] + sgn * 0.06 * S, tuskRoot[1] - 0.07 * S, tuskRoot[2] + tLen * 0.32],
            [tuskRoot[0] + sgn * 0.13 * S, tuskRoot[1] - 0.05 * S, tuskRoot[2] + tLen * 0.68],
            [tuskRoot[0] + sgn * 0.15 * S, tuskRoot[1] + 0.09 * S, tuskRoot[2] + tLen * 0.96],
            [tuskRoot[0] + sgn * 0.13 * S, tuskRoot[1] + 0.20 * S, tuskRoot[2] + tLen * 1.06]
        ];
        const tuskRads = [0.054 * S, 0.048 * S, 0.038 * S, 0.022 * S, 0.008 * S];
        const tuskGeo = makeTaperedTube(tuskPts, tuskRads, lodSeg(14, 10), lodSeg(10, 7), { capEnds: true });
        headOffset.add(markNamedPart(makeMesh(`elephant_tusk_${side}`, tuskGeo, matIvory)));
        tuskGeo.dispose();

        // Hero Asymmetry: Battle-scarred brass repair band on right tusk
        if (side === 'r') {
            const bandGeo = makeTaperedTube([tuskPts[1], tuskPts[2]], [0.054 * S, 0.045 * S], 6, 10, { capEnds: true });
            headOffset.add(makeMesh('tusk_repair_band_r', bandGeo, matBrass));
            bandGeo.dispose();
        }
        // Tusk Rings (armorTier >= 1)
        if (armorTier >= 1) {
            const ringGeo = makeLatheProfile([
                [0.042 * S, -0.024 * S], [0.056 * S, -0.020 * S],
                [0.056 * S, 0.020 * S], [0.042 * S, 0.024 * S]
            ], 12);
            const ring = makeMesh(`tusk_ring_${side}`, ringGeo, matBrass);
            ring.position.set(tuskPts[2][0], tuskPts[2][1], tuskPts[2][2]);
            ring.rotation.x = Math.PI * 0.42;
            headOffset.add(ring);
            ringGeo.dispose();
        }
        // Armored Tusk Blades (armorTier >= 2)
        if (armorTier >= 2) {
            const bladePts = [
                tuskPts[3],
                [tuskPts[4][0] - sgn * 0.01 * S, tuskPts[4][1] + 0.07 * S, tuskPts[4][2] + 0.06 * S],
                [tuskPts[4][0] - sgn * 0.02 * S, tuskPts[4][1] + 0.18 * S, tuskPts[4][2] + 0.04 * S]
            ];
            const bladeGeo = makeTaperedTube(bladePts, [0.032 * S, 0.024 * S, 0.004 * S], 8, 8, {
                profile: 'blade_lock', aspect: 1.5, capEnds: true
            });
            headOffset.add(makeMesh(`tusk_blade_${side}`, bladeGeo, matSteel));
            bladeGeo.dispose();
        }
    }

    // Conformed Head Armor (Chamfron) & Forehead Crest Gem
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.84, spanAngleDeg: 74,
            thickness: 0.018 * S, clearance: 0.016 * S, crestHeight: 0.024 * S
        });
        headOffset.add(markNamedPart(makeMesh('elephant_chamfron', chamfronGeo, matSteel)));
        chamfronGeo.dispose();

        const crestGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.12 * S, 0.014 * S, 2, 2.3);
        const crestPos = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.068 * S);
        const crest = makeMesh('chamfron_crest', crestGeo, matBrass);
        crest.position.set(...crestPos);
        headOffset.add(crest);
        crestGeo.dispose();
    }

    const browGemPos = evalCreatureHeadPoint(headSpec, 0.42, 0, armorTier >= 2 ? 0.072 * S : 0.024 * S);
    const browGemGeo = makeRoundedBox(0.048 * S, 0.058 * S, 0.034 * S, 0.012 * S, 1, 2.4);
    const browGem = makeMesh('elephant_brow_gem', browGemGeo, matGlow);
    browGem.position.set(...browGemPos);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // ---- 3. Four Pillar-Like Quadruped Legs & Sculpted Elephant Feet ----
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -14;
        const lowerX = isFront ? -10 : 26;
        const ankleX = isFront ? 2 : -12;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.38 + Math.cos(a3) * 0.18;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - L.footPadH * 0.85) / Math.max(0.65, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.38,
                tarsusLen: totalDrop * 0.18,
                rTop: 0.185 * S,
                rJoint: 0.145 * S,
                rEnd: 0.132 * S,
                chubbyFlare: 0.14,
                profile: 'anatomical_leg',
                isLeg: true,
                radialSeg: lodSeg(12, 8),
                origin: [sgn * (sLeg.rx * 0.66), originY, zPos],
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

            // Sculpted Elephant Pillar Foot + 3 Ivory Toenails
            const footGrp = makeGroup(`foot_${prefix}${side}`);
            footGrp.position.set(...leg.footLocalPos);
            footGrp.rotation.set(...leg.footWorldFlatRot);
            const rFoot = 0.148 * S;
            const padGeo = makeLatheProfile([
                [0, -L.footPadH * 0.88],
                [rFoot * 0.96, -L.footPadH * 0.88],
                [rFoot * 1.05, -L.footPadH * 0.42],
                [rFoot * 0.94, 0.02 * S],
                [rFoot * 0.84, 0.06 * S],
                [0, 0.06 * S]
            ], lodSeg(12, 8));
            footGrp.add(makeMesh(`foot_pad_${prefix}${side}`, padGeo, matHide));
            padGeo.dispose();

            for (const angDeg of [-32, 0, 32]) {
                const rad = angDeg * deg;
                const nailGeo = makeRoundedBox(0.044 * S, 0.046 * S, 0.028 * S, 0.010 * S, 1, 2.3);
                const nail = makeMesh(`toenail_${prefix}${side}_${angDeg}`, nailGeo, matIvory);
                nail.position.set(Math.sin(rad) * rFoot * 0.94, -L.footPadH * 0.56, Math.cos(rad) * rFoot * 0.94);
                nail.rotation.y = rad;
                footGrp.add(nail);
                nailGeo.dispose();
            }
            leg.ankleBone.add(footGrp);

            // Heavy Armored Shin Greaves (armorTier >= 3)
            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.016 * S, flareBot: 0.010 * S, radialSeg: lodSeg(12, 8)
                });
                const greave = makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matSteel);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    // ---- 4. Articulated Tail with Tufted Tip ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'elephant_tail',
        zAttach: -L.halfL * 0.84,
        points: [[0, 0, 0], [0, -0.22 * S, -0.14 * S], [0, -0.52 * S, -0.18 * S]],
        radii: [0.046 * S, 0.032 * S, 0.020 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-35, 35] }
        });
    }
    const tuftGeo = makeLatheProfile([
        [0, -0.12 * S], [0.044 * S, -0.06 * S], [0.036 * S, 0.01 * S], [0, 0.04 * S]
    ], 8);
    const tuftMesh = makeMesh('elephant_tail_tuft', tuftGeo, matHair);
    tailRes.tipBone.add(tuftMesh);
    tuftGeo.dispose();

    // ---- 5. Caparison, Girth, Flank Barding, Bedroll & War Howdah ----
    // Base Leather Girth & Collar (all tiers including compact_min)
    const girthGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.14 * S, {
        spanAngleDeg: 174, thickness: 0.014 * S, clearance: 0.008 * S, segZ: 6, segA: 18
    });
    bodyPivot.add(makeMesh('elephant_girth_belt', girthGeo, matLeather));
    girthGeo.dispose();

    if (armorTier >= 1) {
        // Royal Draped Caparison Blanket
        const capGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.48 * S, L.saddleZ + 0.44 * S, {
            spanAngleDeg: 136, thickness: 0.024 * S, clearance: 0.016 * S, segZ: 10, segA: 18
        });
        bodyPivot.add(markNamedPart(makeMesh('elephant_caparison', capGeo, matCloth)));
        capGeo.dispose();

        // Gold Trim Border Along Caparison Hem
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hemPts = [];
            for (let i = 0; i <= 5; i++) {
                const z = L.saddleZ - 0.46 * S + (0.90 * S * i) / 5;
                hemPts.push(torsoSpec.evalSurfaceAt(z, sgn * 1.18, 0.042 * S));
            }
            const hemGeo = makeTaperedTube(hemPts, 0.018 * S, 10, 6, { capEnds: true });
            bodyPivot.add(makeMesh(`caparison_trim_${side}`, hemGeo, matBrass));
            hemGeo.dispose();
        }

        // Asymmetric Expedition Bedroll (Right Flank)
        buildSaddleBedroll('elephant_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.50 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    // Flank Plate Barding & War Howdah Platform (armorTier >= 2)
    let seatY = sMid.topY + 0.055 * S;
    if (armorTier >= 2) {
        // Conformed Flank Armor Plates with Heraldic Decals
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ, sgn * 0.92, 0.036 * S);
            const plateGeo = makeRoundedBox(0.036 * S, 0.34 * S, 0.62 * S, 0.012 * S, 2, 2.3);
            const plate = makeMesh(`flank_armor_${side}`, plateGeo, matSteel);
            plate.position.set(...frame.pos);
            plate.rotation.set(0, 0, -sgn * 0.34);
            bodyPivot.add(plate);
            plateGeo.dispose();

            mountSurfaceDecal(`flank_heraldry_${side}`, plate, decalHeraldry, [0.46 * S, 0.24 * S], {
                face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
            });
        }

        // Howdah Timber Base Deck seated cleanly into top spine
        const deckY = sMid.topY + 0.045 * S;
        const deckH = 0.075 * S;
        const deckGeo = makeRoundedBox(L.howdahW, deckH, L.howdahL, 0.018 * S, 2, 2.3);
        const deckMesh = markNamedPart(makeMesh('howdah_deck', deckGeo, matWood));
        deckMesh.position.set(0, deckY, L.saddleZ);
        bodyPivot.add(deckMesh);
        deckGeo.dispose();

        // Stepped Brass Base Trim (inset >= 0.012 * S to avoid coplanar overlap)
        const trimDeckGeo = makeRoundedBox(L.howdahW + 0.04 * S, 0.036 * S, L.howdahL + 0.04 * S, 0.012 * S, 2, 2.4);
        const trimDeck = makeMesh('howdah_deck_trim', trimDeckGeo, matBrass);
        trimDeck.position.set(0, deckY - 0.028 * S, L.saddleZ);
        bodyPivot.add(trimDeck);
        trimDeckGeo.dispose();

        seatY = deckY + deckH * 0.5 + 0.015 * S;
        const railY = deckY + deckH * 0.5 + L.howdahRailH * 0.5 - 0.012 * S;
        const postHalfX = L.howdahW * 0.45;
        const postHalfZ = L.howdahL * 0.45;

        // 4 Corner Posts & Battlement Side/Front/Rear Parapets
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const postGeo = makeRoundedBox(0.064 * S, L.howdahRailH + 0.08 * S, 0.064 * S, 0.012 * S, 2, 2.3);
                const post = makeMesh(`howdah_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
                post.position.set(sx * postHalfX, railY + 0.03 * S, L.saddleZ + sz * postHalfZ);
                bodyPivot.add(post);
                postGeo.dispose();

                if (armorTier === 2) {
                    const finialGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, scaleY: 1.2 });
                    const finial = makeMesh(`howdah_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
                    finial.position.set(sx * postHalfX, railY + L.howdahRailH * 0.5 + 0.08 * S, L.saddleZ + sz * postHalfZ);
                    bodyPivot.add(finial);
                    finialGeo.dispose();
                }
            }
        }

        // Side Parapet Panels (trimmed cleanly between corner posts)
        const sideSpanZ = L.howdahL * 0.80;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideGeo = makeRoundedBox(0.044 * S, L.howdahRailH, sideSpanZ, 0.010 * S, 2, 2.3);
            const sideWall = makeMesh(`howdah_side_${side}`, sideGeo, matWood);
            sideWall.position.set(sgn * postHalfX, railY, L.saddleZ);
            bodyPivot.add(sideWall);
            sideGeo.dispose();

            // Round Buckler Shield mounted proud on outer parapet
            const shGeo = makeLatheProfile([
                [0, -0.012 * S], [0.13 * S, -0.012 * S], [0.135 * S, 0.012 * S], [0.04 * S, 0.026 * S], [0, 0.030 * S]
            ], 12);
            const shield = makeMesh(`howdah_shield_${side}`, shGeo, matSteel);
            shield.position.set(sgn * (postHalfX + 0.034 * S), railY, L.saddleZ);
            shield.rotation.z = -sgn * Math.PI * 0.5;
            bodyPivot.add(shield);
            shGeo.dispose();

            mountSurfaceDecal(`howdah_shield_decal_${side}`, shield, decalShield, [0.21 * S, 0.21 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.005
            });
        }

        // Front & Rear Parapets
        const fbSpanX = L.howdahW * 0.80;
        for (const [tag, sz] of [['f', 1], ['b', -1]]) {
            const fbGeo = makeRoundedBox(fbSpanX, L.howdahRailH * (sz > 0 ? 0.92 : 1.05), 0.044 * S, 0.010 * S, 2, 2.3);
            const fbWall = makeMesh(`howdah_wall_${tag}`, fbGeo, matWood);
            fbWall.position.set(0, railY, L.saddleZ + sz * postHalfZ);
            bodyPivot.add(fbWall);
            fbGeo.dispose();
        }

        // Grand Siege Canopy, War Lanterns, Asymmetric Banner & Left War Drum (armorTier >= 3)
        if (armorTier >= 3) {
            const upperBaseY = railY + L.howdahRailH * 0.5 + 0.02 * S;
            const roofY = upperBaseY + L.canopyH;

            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    // Stepped narrower canopy column (>= 0.014 * S inset from lower post)
                    const colGeo = makeRoundedBox(0.044 * S, L.canopyH, 0.044 * S, 0.010 * S, 1, 2.3);
                    const col = makeMesh(`canopy_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matBrass);
                    col.position.set(sx * postHalfX, upperBaseY + L.canopyH * 0.5, L.saddleZ + sz * postHalfZ);
                    bodyPivot.add(col);
                    colGeo.dispose();
                }
            }

            // Curved Cloth Pavilion Roof
            const roofGeo = makeCurvedPatch(L.howdahW + 0.16 * S, L.howdahL + 0.16 * S, 0.036 * S, 0.85, 0.35, { segX: 8, segY: 6 });
            const roof = markNamedPart(makeMesh('howdah_canopy_roof', roofGeo, matCloth));
            roof.position.set(0, roofY + 0.05 * S, L.saddleZ);
            roof.rotation.x = -Math.PI * 0.5;
            bodyPivot.add(roof);
            roofGeo.dispose();

            const ridgeGeo = makeRoundedBox(0.055 * S, 0.055 * S, L.howdahL + 0.20 * S, 0.014 * S, 2, 2.3);
            const ridge = makeMesh('howdah_roof_ridge', ridgeGeo, matBrass);
            ridge.position.set(0, roofY + 0.11 * S, L.saddleZ);
            bodyPivot.add(ridge);
            ridgeGeo.dispose();

            // Front Corner War Lanterns (Localized Emissive)
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const lanY = roofY - 0.10 * S;
                const lanX = sgn * (postHalfX + 0.06 * S);
                const lanZ = L.saddleZ + postHalfZ + 0.05 * S;
                makeStrutBetween(`lantern_arm_${side}`, [sgn * postHalfX, roofY - 0.03 * S, L.saddleZ + postHalfZ], [lanX, lanY + 0.05 * S, lanZ], 0.012 * S, matBrass, { parent: bodyPivot });
                const lanGeo = makeRoundedBox(0.072 * S, 0.105 * S, 0.072 * S, 0.018 * S, 1, 2.3);
                const lan = makeMesh(`howdah_lantern_${side}`, lanGeo, matGlow);
                lan.position.set(lanX, lanY, lanZ);
                bodyPivot.add(lan);
                lanGeo.dispose();
            }

            // Asymmetric Rear-Left War Banner Mast & Pennant
            const mastX = postHalfX + 0.02 * S;
            const mastZ = L.saddleZ - postHalfZ - 0.04 * S;
            makeStrutBetween('war_banner_mast', [mastX, deckY, mastZ], [mastX, roofY + 0.56 * S, mastZ - 0.06 * S], 0.016 * S, matBrass, { parent: bodyPivot });
            const flagGeo = makeSubdividedSheet(0.32 * S, 0.44 * S, 0.012 * S, {
                segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: -0.06 * S, pleatAmp: 0.014 * S, pleatCount: 2, centered: false
            });
            const flag = makeMesh('war_banner_flag', flagGeo, matCloth);
            flag.position.set(mastX, roofY + 0.50 * S, mastZ - 0.06 * S);
            flag.rotation.y = Math.PI * 0.5;
            bodyPivot.add(flag);
            flagGeo.dispose();

            // Asymmetric Left Flank Bronze War Drum
            const drumFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.34 * S, 0.88, 0.08 * S);
            const drumGeo = makeLatheProfile([
                [0, -0.11 * S], [0.11 * S, -0.11 * S], [0.13 * S, 0], [0.11 * S, 0.11 * S], [0, 0.11 * S]
            ], 12);
            const drum = makeMesh('flank_war_drum_l', drumGeo, matBrass);
            drum.position.set(...drumFrame.pos);
            drum.rotation.z = -0.45;
            bodyPivot.add(drum);
            drumGeo.dispose();
        }
    }

    // ---- 6. Mandatory Mount Sockets, Swinging Stirrups & Colliders ----
    addSocket('rider_seat', bodyPivot, [0, seatY, L.saddleZ], [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.10 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.026 * S, L.stirrupDrop * 0.84, 0.042 * S, 0.008 * S, 1, 2.4);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.42, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.042 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.6);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matBrass);
        iron.position.set(0, -L.stirrupDrop * 0.88, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.14 * S, -0.05 * S, L.headLen * 0.66], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sRear.rx + 0.06 * S), sRear.cy + 0.10 * S, L.rearZ + 0.08 * S], [0, sgn * Math.PI * 0.5, 0], {
            accepts: ['pickup', 'prop_small']
        });
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', trunkRes.tipBone, [0, 0, 0.04 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_elephant_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_elephant_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}