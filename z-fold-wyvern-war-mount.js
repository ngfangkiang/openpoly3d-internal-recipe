// Asset: z_fold_wyvern_war_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Rig: aquatic_flyer (3-Stage Z-Fold bat_dragon wings + 2 hind digitigrade talons + war-mount tack)

export const meta = {
    id: 'z_fold_wyvern_war_mount',
    name: 'Z-Fold Wyvern War-Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'rideable_mount', 'z_fold_wings', 'equippable_sockets'],
    sceneTags: ['wyvern', 'dragon', 'mount', 'flying', 'z_fold', 'war_mount', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_drake', options: ['crimson_drake', 'obsidian_nightwing', 'emerald_gale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson War-Wyvern', values: { colorway: 'crimson_drake', accentColor: '', wingSpan: 1.0, wingFold: 0.15, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Z-Folded Wild Wyvern', values: { colorway: 'emerald_gale', accentColor: '', wingSpan: 0.8, wingFold: 0.8, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Dread-Wyvern', values: { colorway: 'crimson_drake', accentColor: '#FF9E2C', wingSpan: 1.25, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Shadowflare Nightwing', values: { colorway: 'obsidian_nightwing', accentColor: '#00E5FF', wingSpan: 1.05, wingFold: 0.25, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Half-Folded Scout', values: { colorway: 'emerald_gale', accentColor: '#FF3B6B', wingSpan: 1.1, wingFold: 0.55, armorTier: 1, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['drake_rider_paladin', 'wyvern_sky_lance', 'citadel_wyvern_roost', 'arcane_flame_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_drake', 'obsidian_nightwing', 'emerald_gale'], 'crimson_drake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.8, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.15);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_drake: {
            scales: '#8C2D2E', belly: '#DFC498', membrane: '#A84A38', horn: '#3D322C',
            leather: '#5A3A22', cloth: '#2F527A', armor: '#525964', brass: '#D4A24C', glow: '#FF9E2C'
        },
        obsidian_nightwing: {
            scales: '#2A2E3A', belly: '#687082', membrane: '#3C3252', horn: '#1E2028',
            leather: '#3B2820', cloth: '#5C2C4D', armor: '#424957', brass: '#B8C4D0', glow: '#00E5FF'
        },
        emerald_gale: {
            scales: '#2A6B4F', belly: '#D6D1A5', membrane: '#4A8C65', horn: '#473D32',
            leather: '#6B4423', cloth: '#9E383C', armor: '#5C646E', brass: '#D4A24C', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_drake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 1.48 * S,
        halfL: 0.74 * S,
        chestRx: 0.28 * S,
        chestRy: 0.32 * S,
        wingShoulderZ: 0.34 * S,
        saddleZ: -0.04 * S,
        rearLegZ: -0.34 * S,
        headLen: 0.48 * S,
        neckH: 0.42 * S,
        neckFwd: 0.36 * S,
        tailLen: 1.12 * S,
        humerusLen: 0.48 * wingSpan * S,
        radiusLen: 0.62 * wingSpan * S,
        manusLen: 0.72 * wingSpan * S,
        wingFold,
        armorTier
    });

    const matScales = makeMat('mat_wyv_scales', 'organic_skin', { color: pal.scales, roughness: 0.44, metalness: 0.06, microKind: 'scales' });
    const matBelly = makeMat('mat_wyv_belly', 'organic_skin', { color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMembrane = makeMat('mat_wyv_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle', side: THREE.DoubleSide });
    const matHorn = makeMat('mat_wyv_horn', 'secondary_trim', { color: pal.horn, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_wyv_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_wyv_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_wyv_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_wyv_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_wyv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_wyv_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.armor, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_drake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wyv_scales) matByName.mat_wyv_scales.color.set(p.scales);
        if (matByName.mat_wyv_belly) matByName.mat_wyv_belly.color.set(p.belly);
        if (matByName.mat_wyv_membrane) matByName.mat_wyv_membrane.color.set(p.membrane);
        if (matByName.mat_wyv_horn) matByName.mat_wyv_horn.color.set(p.horn);
        if (matByName.mat_wyv_leather) matByName.mat_wyv_leather.color.set(p.leather);
        if (matByName.mat_wyv_cloth) matByName.mat_wyv_cloth.color.set(p.cloth);
        if (matByName.mat_wyv_armor) matByName.mat_wyv_armor.color.set(p.armor);
        if (matByName.mat_wyv_brass) matByName.mat_wyv_brass.color.set(p.brass);
        if (matByName.mat_wyv_glow) {
            matByName.mat_wyv_glow.color.set(g);
            setDayEmissive(matByName.mat_wyv_glow, g, 0.35);
            setNightEmissive(matByName.mat_wyv_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_flight_offset', [-0.16, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.64, 0.04 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.10,
        sternalKeel: 0.18,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('wyvern_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matScales));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearLegZ);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.56, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.82 });
    const bellyMesh = makeMesh('wyvern_belly_scutes', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.04 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const chestKeelGeo = makeCurvedPatch(sFront.rx * 1.08, 0.34 * S, 0.014 * S, 1 / (sFront.rx * 0.95), 0.35, { segX: 6, segY: 3, oval: 0.75 });
    const chestKeel = makeMesh('wyvern_sternal_keel', chestKeelGeo, matBelly);
    chestKeel.rotation.x = Math.PI * 0.34;
    chestKeel.position.set(0, sFront.botY + 0.03 * S, L.halfL * 0.48);
    bodyOffset.add(chestKeel);
    chestKeelGeo.dispose();

    for (const [idx, zSp] of [-0.30 * S, -0.44 * S, -0.57 * S].entries()) {
        const spPt = torsoSpec.evalSurfaceAt(zSp, 0, -0.012 * S);
        const hSp = (0.11 - idx * 0.016) * S;
        const spineGeo = makeBeveledExtrude([[0, 0], [0.055 * S, 0], [0.015 * S, hSp], [-0.032 * S, hSp * 0.65]], 0.022 * S, 0.005 * S, { axis: 'x' });
        const spine = makeMesh(`wyvern_dorsal_spine_${idx + 1}`, spineGeo, matHorn);
        spine.position.set(spPt[0], spPt[1], spPt[2]);
        spine.rotation.y = Math.PI;
        bodyOffset.add(spine);
        spineGeo.dispose();
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.10
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matScales, {
        scale: S, name: 'wyvern_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.16 * S, rMid: 0.125 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    markNamedPart(neckRes.neckPivot);

    for (const [idx, u] of [0.24, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const crestH = (0.095 - idx * 0.014) * S;
        const nSpineGeo = makeBeveledExtrude([[0, 0], [0.048 * S, 0], [0.012 * S, crestH], [-0.026 * S, crestH * 0.58]], 0.018 * S, 0.004 * S, { axis: 'x' });
        const nSpine = makeMesh(`wyvern_neck_spine_${idx + 1}`, nSpineGeo, matHorn);
        nSpine.position.set(info.localPos[0], info.localPos[1], info.localPos[2]);
        nSpine.rotation.y = Math.PI;
        info.bone.add(nSpine);
        nSpineGeo.dispose();

        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const scuteGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.072 * S, 0.008 * S, 1, 2.4);
        const scute = makeMesh(`wyvern_throat_scute_${idx + 1}`, scuteGeo, matBelly);
        scute.position.set(tInfo.localPos[0], tInfo.localPos[1], tInfo.localPos[2]);
        scute.rotation.x = tInfo.rotX;
        tInfo.bone.add(scute);
        scuteGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.20, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wyvern_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matHorn, horn: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit',
        hasArticulatedJaw: true, fangPairs: 3
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.012 * S);
        const isNotchedRight = side === 'r';
        const hornPts = isNotchedRight
            ? [hBase, [hBase[0] + sgn * 0.07 * S, hBase[1] + 0.09 * S, hBase[2] - 0.14 * S], [hBase[0] + sgn * 0.11 * S, hBase[1] + 0.14 * S, hBase[2] - 0.26 * S]]
            : [hBase, [hBase[0] + sgn * 0.08 * S, hBase[1] + 0.11 * S, hBase[2] - 0.16 * S], [hBase[0] + sgn * 0.13 * S, hBase[1] + 0.20 * S, hBase[2] - 0.34 * S]];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.020 * S, isNotchedRight ? 0.011 * S : 0.005 * S], 10, 7);
        headOffset.add(makeMesh(`wyvern_horn_${side}`, hornGeo, matHorn));
        hornGeo.dispose();

        const cheekBase = evalCreatureHeadPoint(headSpec, 0.28, sgn * 82, -0.008 * S);
        const cheekGeo = makeTaperedTube([
            cheekBase,
            [cheekBase[0] + sgn * 0.06 * S, cheekBase[1] - 0.01 * S, cheekBase[2] - 0.09 * S],
            [cheekBase[0] + sgn * 0.09 * S, cheekBase[1] - 0.03 * S, cheekBase[2] - 0.17 * S]
        ], [0.018 * S, 0.012 * S, 0.004 * S], 8, 6);
        headOffset.add(makeMesh(`wyvern_cheek_frill_${side}`, cheekGeo, matHorn));
        cheekGeo.dispose();
    }

    const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, L.armorTier >= 2 ? 0.044 * S : 0.012 * S);
    const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
    const browGem = makeMesh('wyvern_brow_rune', browGemGeo, matGlow, false);
    browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
    browGem.scale.set(0.85, 1.0, 1.35);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (L.armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.86, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.014 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('wyvern_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPt = torsoSpec.evalSurfaceAt(L.wingShoulderZ, sgn * (62 * Math.PI / 180), -0.025 * S);
        const flankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.56, sgn * (92 * Math.PI / 180), -0.015 * S);

        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapulaPt,
            flankAnchorInHub: flankPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: L.wingFold
        });
        wingChains[side] = chain;

        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        registerJoint(chain.shoulderPivot, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-55, 65] }
        });
        registerJoint(chain.elbowPivot, {
            role: 'wing_fold_elbow', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-85, 85], z: [-30, 30] }
        });
        registerJoint(chain.wristPivot, {
            role: 'wing_fold_wrist', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-95, 95], z: [-35, 35] }
        });

        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.056 * S, 0.040 * S], 8, 8);
        chain.shoulderHost.add(makeMesh(`wyvern_wing_humerus_${side}`, humGeo, matScales));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.040 * S, 0.028 * S], 8, 8);
        chain.elbowHost.add(makeMesh(`wyvern_wing_radius_${side}`, radGeo, matScales));
        radGeo.dispose();

        const manGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.026 * S, 0.010 * S], 10, 7);
        chain.wristHost.add(makeMesh(`wyvern_wing_manus_${side}`, manGeo, matHorn));
        manGeo.dispose();

        const thumbGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.032 * S, 0.055 * S, 0.065 * S],
            [sgn * 0.024 * S, 0.022 * S, 0.135 * S]
        ], [0.020 * S, 0.013 * S, 0.004 * S], 7, 6);
        chain.wristHost.add(makeMesh(`wyvern_wing_thumb_claw_${side}`, thumbGeo, matHorn));
        thumbGeo.dispose();

        for (const [fi, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            const fGeo = makeTaperedTube([spar.start, spar.end], [0.015 * S, 0.005 * S], 8, 6);
            chain.wristHost.add(makeMesh(`wyvern_wing_finger_${side}_${fi}`, fGeo, matHorn));
            fGeo.dispose();
        }

        makeSkinnedWingMembrane(`wyvern_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: 14,
            segV: 8,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });

        if (L.armorTier >= 2) {
            const vambraceGeo = makeLatheProfile([
                [0, -0.02 * S], [0.052 * S, -0.01 * S], [0.048 * S, 0.14 * S], [0.038 * S, 0.22 * S], [0, 0.23 * S]
            ], 10);
            const vambrace = makeMesh(`wyvern_wing_elbow_guard_${side}`, vambraceGeo, matArmor);
            vambrace.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            chain.elbowHost.add(vambrace);
            vambraceGeo.dispose();

            const spurGeo = makeTaperedTube([[0, 0, 0], [0, 0.03 * S, 0.12 * S]], [0.018 * S, 0.004 * S], 6, 6);
            chain.elbowHost.add(makeMesh(`wyvern_wing_spur_${side}`, spurGeo, matBrass));
            spurGeo.dispose();
        }

        if (L.armorTier >= 3) {
            const pauldronGeo = makeCurvedPatch(0.24 * S, 0.22 * S, 0.018 * S, 2.6, 1.8, { segX: 6, segY: 5, oval: 0.85 });
            const pauldron = makeMesh(`wyvern_wing_pauldron_${side}`, pauldronGeo, matArmor);
            pauldron.position.set(sgn * 0.06 * S, 0.075 * S, 0.02 * S);
            pauldron.rotation.set(-0.35, sgn * 0.22, sgn * -0.45);
            chain.shoulderHost.add(pauldron);
            pauldronGeo.dispose();

            const trimGeo = makeRoundedBox(0.05 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.4);
            const pTrim = makeMesh(`wyvern_pauldron_trim_${side}`, trimGeo, matBrass);
            pTrim.position.set(sgn * 0.06 * S, 0.095 * S, 0.02 * S);
            chain.shoulderHost.add(pTrim);
            trimGeo.dispose();
        }

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [sgn * L.radiusLen * 0.55, 0, -0.18 * S],
            halfExtents: [L.radiusLen * 0.65, 0.08 * S, 0.36 * S],
            layer: 'creature'
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const originY = sRear.cy - sRear.ry * 0.24;
        const leg = makeSkinnedLimb(`leg_r${side}`, matScales, {
            digitigrade: true,
            upperLen: 0.34 * S,
            lowerLen: 0.30 * S,
            tarsusLen: 0.18 * S,
            rTop: 0.105 * S,
            rJoint: 0.068 * S,
            rEnd: 0.048 * S,
            chubbyFlare: 0.18,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * (sRear.rx * 0.74), originY, L.rearLegZ],
            restAngleXDeg: -22,
            lowerBendXDeg: 46,
            ankleBendXDeg: -26,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyOffset
        });
        markNamedPart(leg.upperBone);
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const talon = makeSculptedPawOrHoof(`wyvern_talon_${side}`, 'reptile_talon', {
            primary: matScales, claw: matHorn, pad: matBelly
        }, { scale: S * 1.05 });
        talon.position.set(...leg.footLocalPos);
        talon.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(talon);

        if (L.armorTier >= 2) {
            const greaveGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.76, clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`wyvern_leg_greave_${side}`, greaveGeo, matArmor));
            greaveGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScales, {
        scale: S, style: 'terrestrial', name: 'wyvern_tail',
        length: L.tailLen, droopY: -0.14 * S, rMid: 0.072 * S, rTip: 0.026 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-40, 40] } });
    }

    const spadeGeo = makeBeveledExtrude([
        [0, 0.03 * S], [0.11 * S, -0.07 * S], [0.055 * S, -0.12 * S], [0, -0.26 * S],
        [-0.055 * S, -0.12 * S], [-0.11 * S, -0.07 * S]
    ], 0.018 * S, 0.006 * S, { axis: 'y' });
    const spade = makeMesh('wyvern_tail_spade', spadeGeo, matHorn);
    spade.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(spade);
    spadeGeo.dispose();

    if (L.armorTier >= 3) {
        const tailCollarGeo = makeLatheProfile([
            [0, -0.04 * S], [0.044 * S, -0.03 * S], [0.036 * S, 0.04 * S], [0, 0.05 * S]
        ], 10);
        const tailCollar = makeMesh('wyvern_tail_armor_collar', tailCollarGeo, matBrass);
        tailCollar.rotation.x = Math.PI * 0.5;
        tailRes.tipBone.add(tailCollar);
        tailCollarGeo.dispose();
    }

    if (L.armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.17 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S, spanAngleDeg: 118
        });
        bodyOffset.add(markNamedPart(makeMesh('wyvern_war_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.15 * S, 0, 0.048 * S);
        const pommelGeo = makeRoundedBox(0.16 * S, 0.095 * S, 0.065 * S, 0.018 * S, 2, 2.4);
        const pommel = makeMesh('wyvern_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1], pommelPt[2]);
        pommel.rotation.x = -0.22;
        bodyOffset.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.052 * S);
        const cantleGeo = makeCurvedPatch(0.22 * S, 0.12 * S, 0.026 * S, 2.2, 0.4, { segX: 6, segY: 4, oval: 0.65 });
        const cantle = makeMesh('wyvern_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1], cantlePt[2]);
        cantle.rotation.x = 0.25;
        bodyOffset.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('wyvern_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyOffset
        });

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, 1.35, 0.036 * S);
        const satchelGeo = makeRoundedBox(0.08 * S, 0.15 * S, 0.18 * S, 0.02 * S, 2, 2.4);
        const satchel = makeMesh('wyvern_satchel_l', satchelGeo, matLeather);
        satchel.position.set(...satchelFrame.pos);
        satchel.rotation.set(...satchelFrame.rotLongitudinal);
        bodyOffset.add(satchel);
        satchelGeo.dispose();

        const claspGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.042 * S, 0.005 * S, 1, 2.4);
        const clasp = makeMesh('wyvern_satchel_clasp_l', claspGeo, matBrass);
        clasp.position.set(0.038 * S, 0.015 * S, 0);
        satchel.add(clasp);
        claspGeo.dispose();
    }

    if (L.armorTier >= 2) {
        const chestPlateGeo = makeRoundedBox(sFront.rx * 1.15, 0.24 * S, 0.065 * S, 0.022 * S, 2, 2.4);
        const chestPlate = makeMesh('wyvern_chest_barding', chestPlateGeo, matArmor);
        chestPlate.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.72);
        chestPlate.rotation.x = 0.32;
        bodyOffset.add(chestPlate);
        chestPlateGeo.dispose();

        mountSurfaceDecal('wyvern_chest_emblem', chestPlate, crestDecalMat, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyOffset
        });
    }

    if (L.armorTier >= 3) {
        const lanternPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.115 * S);
        const lanternFrameGeo = makeRoundedBox(0.068 * S, 0.075 * S, 0.058 * S, 0.012 * S, 1, 2.2);
        const lanternFrame = makeMesh('wyvern_pommel_lantern_frame', lanternFrameGeo, matBrass);
        lanternFrame.position.set(lanternPt[0], lanternPt[1], lanternPt[2]);
        bodyOffset.add(lanternFrame);
        lanternFrameGeo.dispose();

        const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const lanternCore = makeMesh('wyvern_pommel_lantern_core', lanternCoreGeo, matGlow, false);
        lanternCore.position.set(0, 0, 0.026 * S);
        lanternFrame.add(lanternCore);
        lanternCoreGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.042 * S);
    addSocket('rider_seat', bodyOffset, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyOffset, [
            sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (L.armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.28 * S, 0.036 * S, 0.006 * S, 1, 2.4);
            const strap = makeMesh(`wyvern_stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.032 * S, 0.075 * S, 0.095 * S, 0.012 * S, 1, 2.6);
            const iron = makeMesh(`wyvern_stirrup_iron_${side}`, ironGeo, matBrass);
            iron.position.set(0, -0.30 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.31 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.04 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, face?.jawMouthAnchorLocal || [0, -0.05 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_wyvern_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });

    const singleWingReach = L.humerusLen + L.radiusLen + L.manusLen;
    const totalWingSpan = Number((2 * (L.chestRx + singleWingReach * (1 - L.wingFold * 0.68))).toFixed(4));
    const foldedWidth = Number((2 * (L.chestRx + L.humerusLen * 0.55)).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: totalWingSpan,
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth,
            tailLength: Number(L.tailLen.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}