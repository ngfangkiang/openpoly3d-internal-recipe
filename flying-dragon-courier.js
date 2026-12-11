// Asset: flying_dragon_courier | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Vinyl chibi flying dragon courier with 3-stage Z-fold bat-dragon wings, royal mail satchel, bedroll, aviator goggles & beacon lantern.

export const meta = {
    id: 'flying_dragon_courier',
    name: 'Flying Dragon Courier',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'courier_delivery', 'beacon_lantern'],
    sceneTags: ['dragon', 'courier', 'flyer', 'fantasy', 'mount', 'mail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_post', options: ['crimson_post', 'azure_express', 'emerald_guild'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.30, min: 1.80, max: 2.80, step: 0.25 },
        wingFold: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        courierPack: { type: 'select', group: 'structure', default: 'full_post', options: ['full_post', 'light_scroll', 'unladen'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Mail Dragon', values: { colorway: 'crimson_post', accentColor: '', wingSpan: 2.30, wingFold: 0.12, courierPack: 'full_post', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Dispatch', values: { colorway: 'azure_express', accentColor: '', wingSpan: 1.80, wingFold: 0.45, courierPack: 'light_scroll', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Express Wyrm', values: { colorway: 'emerald_guild', accentColor: '', wingSpan: 2.80, wingFold: 0.0, courierPack: 'full_post', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Beacon Run', values: { colorway: 'crimson_post', accentColor: '#FF9E2C', wingSpan: 2.30, wingFold: 0.18, courierPack: 'full_post', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Sky Glider', values: { colorway: 'azure_express', accentColor: '#00E5FF', wingSpan: 2.55, wingFold: 0.65, courierPack: 'unladen', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sky_post_landing_perch', 'royal_mail_wax_parcel', 'brass_aviator_goggles', 'courier_saddle_harness'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeConformedSaddlePad, buildSaddleBedroll, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_post', 'azure_express', 'emerald_guild'], 'crimson_post');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.80, 2.80, 2.30);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.12);
    const courierPack = pick(options.courierPack, ['full_post', 'light_scroll', 'unladen'], 'full_post');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, courierPack, nightMode, scale: S });

    const PALETTES = {
        crimson_post: {
            scales: '#B8343E', belly: '#F2D6A2', membrane: '#E07A5F', horn: '#E8DEC8',
            leather: '#5A3720', cloth: '#2B4C7E', brass: '#D4A24C', glow: '#FF9E2C', seal: '#C93B4B'
        },
        azure_express: {
            scales: '#2A63B5', belly: '#E8EEF5', membrane: '#5CA4D6', horn: '#DCE3EC',
            leather: '#4E3320', cloth: '#C93B4B', brass: '#D9AE59', glow: '#00E5FF', seal: '#D97B29'
        },
        emerald_guild: {
            scales: '#2E7D54', belly: '#EFE0B9', membrane: '#66A87A', horn: '#E5DAC0',
            leather: '#5C3A21', cloth: '#8C2F39', brass: '#D4A24C', glow: '#FF9E2C', seal: '#B8343E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_post;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoLen = 1.12 * S;
    const halfL = torsoLen * 0.5;
    const chestRx = 0.22 * S;
    const chestRy = 0.25 * S;
    const fullWingSpan = wingSpan * S;
    const scapulaHalfW = chestRx * 0.68;
    const armReach = Math.max(0.42 * S, fullWingSpan * 0.5 - scapulaHalfW);

    const L = strictLayout({
        S,
        torsoLen,
        halfL,
        chestRx,
        chestRy,
        headLen: 0.42 * S,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        neckH: 0.30 * S,
        neckFwd: 0.20 * S,
        tailLen: 0.88 * S,
        wingSpan: fullWingSpan,
        scapulaHalfW,
        humerusLen: armReach * 0.28,
        radiusLen: armReach * 0.34,
        manusLen: armReach * 0.38,
        hasSatchel: courierPack === 'full_post',
        hasHarness: courierPack !== 'unladen',
        hasGoggles: courierPack === 'full_post'
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.44, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matWing = makeMat('mat_dragon_membrane', 'secondary_trim', {
        color: pal.membrane, roughness: 0.56, metalness: 0.02, side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_courier_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_courier_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_courier_parchment', 'cloth_accent', {
        color: '#FFF4DC', roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_courier_wax', 'secondary_trim', {
        color: pal.seal, roughness: 0.36, metalness: 0.05
    });
    const matBrass = makeMat('mat_courier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_courier_glass', 'glass_clear', {
        color: '#9BE2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_courier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matGuildSeal = makeCanvasDecal('mat_guild_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.seal;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.24, cy - h * 0.06);
        ctx.lineTo(cx, cy - h * 0.22);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.06);
        ctx.lineTo(cx + w * 0.16, cy + h * 0.14);
        ctx.lineTo(cx, cy + h * 0.04);
        ctx.lineTo(cx - w * 0.16, cy + h * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFE2A8';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POST', cx, cy + h * 0.25, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_post;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_courier_leather) matByName.mat_courier_leather.color.set(p.leather);
        if (matByName.mat_courier_cloth) matByName.mat_courier_cloth.color.set(p.cloth);
        if (matByName.mat_courier_wax) matByName.mat_courier_wax.color.set(p.seal);
        if (matByName.mat_courier_brass) matByName.mat_courier_brass.color.set(p.brass);
        if (matByName.mat_courier_glow) {
            matByName.mat_courier_glow.color.set(g);
            setDayEmissive(matByName.mat_courier_glow, g, 0.42);
            setNightEmissive(matByName.mat_courier_glow, g, 1.75);
        }
    });

    // 1. Root Body Pivot & Nose-Up Flight Pitch Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.22, 0, 0], [0, 0, 0], { isPreview: false });

    // 2. Aerodynamic Teardrop Keel Torso
    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.74, 0.56, 0.04 * S, {
        dorsalRidge: 0.14,
        sternalKeel: 0.18,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.10, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matScales));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    // Ventral belly scute plates (overlapping non-coplanar plates)
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zPos = L.halfL * (0.52 - u * 0.96);
        const sl = torsoSpec.evalAtZ(zPos);
        const plateW = sl.rx * 1.18;
        const plateLen = 0.135 * S;
        const plateGeo = makeCurvedPatch(plateW, plateLen, 0.012 * S, 1 / (sl.rx * 1.15), 0.18 / S, { segX: 8, segY: 4, oval: 0.65 });
        const plate = makeMesh(`dragon_belly_scute_${i}`, plateGeo, matBelly);
        plate.rotation.x = Math.PI * 0.5 + 0.08;
        plate.position.set(0, sl.botY - 0.002 * S - (i % 2) * 0.002 * S, zPos);
        bodyOffset.add(plate);
    }

    // Dorsal spine ridge plates along back (skipping saddle zone when harness is active)
    const ridgeZList = L.hasHarness ? [0.46, 0.30, -0.34, -0.48] : [0.46, 0.28, 0.08, -0.12, -0.32, -0.48];
    for (let i = 0; i < ridgeZList.length; i++) {
        const zR = L.halfL * ridgeZList[i];
        const fr = torsoSpec.evalSurfaceFrameAt(zR, 0, -0.014 * S);
        const finH = (0.072 - Math.abs(ridgeZList[i]) * 0.025) * S;
        const finPts = [
            [-0.036 * S, 0],
            [-0.018 * S, finH],
            [0.038 * S, finH * 0.24],
            [0.028 * S, 0]
        ];
        const ridgeMesh = makeMesh(`dragon_dorsal_spine_${i}`, makeBeveledExtrude(finPts, 0.016 * S, 0.004 * S, { axis: 'x' }), matHorn);
        ridgeMesh.position.set(fr.pos[0], fr.pos[1], fr.pos[2]);
        ridgeMesh.rotation.y = Math.PI;
        bodyOffset.add(ridgeMesh);
    }

    // 3. Sculpted Skinned Neck + Ventral Throat Scutes + Dorsal Crest
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matScales, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.08 * S,
        embedHead: 0.04 * S,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58,
        rMid: 0.095 * S,
        rTip: 0.082 * S,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'dragon_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-18, 18] } });
    }

    for (let i = 0; i < 4; i++) {
        const u = 0.20 + i * 0.20;
        const throatPt = neck.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const scute = makeMesh(`dragon_throat_scute_${i}`, makeRoundedBox(throatPt.radius * 1.25, 0.046 * S, 0.018 * S, 0.006 * S, { segments: 2 }), matBelly);
        scute.position.set(throatPt.localPos[0], throatPt.localPos[1], throatPt.localPos[2]);
        scute.rotation.x = throatPt.rotX;
        throatPt.bone.add(scute);

        const dorsalPt = neck.evalNeckAt(u, -0.006 * S);
        const spinePts = [[-0.024 * S, 0], [-0.010 * S, 0.056 * S], [0.028 * S, 0.016 * S], [0.022 * S, 0]];
        const nSpine = makeMesh(`dragon_neck_spine_${i}`, makeBeveledExtrude(spinePts, 0.014 * S, 0.003 * S, { axis: 'x' }), matHorn);
        nSpine.position.set(dorsalPt.localPos[0], dorsalPt.localPos[1], dorsalPt.localPos[2]);
        nSpine.rotation.set(0.35, Math.PI, 0);
        dorsalPt.bone.add(nSpine);
    }

    // 4. Draconic Head, Swept Horns, Ear Frills & Aviator Goggles
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-38, 38], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.145 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.016 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.022 * S
    };
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matBelly, horn: matHorn
    }, {
        archetypeRole: 'draconic',
        irisColor: glowHex,
        pupilShape: 'slit',
        jawOpenRatio: 0.14,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.016 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.065 * S, hRoot[1] + 0.085 * S, hRoot[2] - 0.095 * S],
            [hRoot[0] + sgn * 0.105 * S, hRoot[1] + 0.135 * S, hRoot[2] - 0.215 * S],
            [hRoot[0] + sgn * 0.125 * S, hRoot[1] + 0.165 * S, hRoot[2] - 0.305 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.005 * S], 12, 8);
        headPivot.add(makeMesh(`dragon_horn_${tag}`, hornGeo, matHorn));

        const eRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 78, -0.012 * S);
        const earPts = [
            [0, -0.012 * S],
            [0.095 * S, 0.032 * S],
            [0.145 * S, 0.012 * S],
            [0.085 * S, -0.034 * S]
        ];
        const earFin = makeMesh(`dragon_cheek_frill_${tag}`, makeBeveledExtrude(earPts, 0.012 * S, 0.003 * S, { axis: 'x' }), matWing);
        earFin.position.set(eRoot[0], eRoot[1], eRoot[2]);
        earFin.rotation.set(0.10, Math.PI - sgn * 0.52, sgn * 0.22);
        headPivot.add(earFin);
    }

    // Courier Brass Aviator Goggles perched on brow (when full_post)
    if (L.hasGoggles) {
        const goggleGroup = makeGroup('courier_aviator_goggles');
        headPivot.add(goggleGroup);
        const browL = evalCreatureHeadPoint(headSpec, 0.44, 30, 0.014 * S);
        const browR = evalCreatureHeadPoint(headSpec, 0.44, -30, 0.014 * S);
        const browMid = evalCreatureHeadPoint(headSpec, 0.46, 0, 0.016 * S);
        const backHead = evalCreatureHeadPoint(headSpec, 0.10, 0, 0.010 * S);
        const rLens = 0.038 * S;

        const strapPts = [
            [browL[0] + 0.02 * S, browL[1], browL[2] - 0.01 * S],
            evalCreatureHeadPoint(headSpec, 0.34, 88, 0.012 * S),
            [0, backHead[1] + 0.02 * S, backHead[2] - 0.01 * S],
            evalCreatureHeadPoint(headSpec, 0.34, -88, 0.012 * S),
            [browR[0] - 0.02 * S, browR[1], browR[2] - 0.01 * S]
        ];
        goggleGroup.add(makeMesh('goggle_leather_strap', makeTaperedTube(strapPts, 0.011 * S, 16, 6, { profile: 'strap' }), matLeather));
        goggleGroup.add(makeStrutBetween('goggle_nose_bridge', browL, browR, 0.009 * S, matBrass, { embed: 0.012 * S }));

        for (const [sgn, pt] of [[1, browL], [-1, browR]]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rimGeo = makeLatheProfile([
                [rLens * 0.80, -0.014 * S],
                [rLens * 1.08, -0.014 * S],
                [rLens * 1.12, 0.014 * S],
                [rLens * 0.82, 0.014 * S],
                [rLens * 0.80, -0.014 * S]
            ], 14);
            const rim = makeMesh(`goggle_rim_${tag}`, rimGeo, matBrass);
            rim.position.set(pt[0], pt[1] + 0.010 * S, pt[2] + 0.008 * S);
            rim.rotation.set(Math.PI * 0.5 - 0.38, sgn * 0.30, 0);
            goggleGroup.add(rim);

            const lensGeo = makeLatheProfile([
                [0, -0.002 * S],
                [rLens * 0.88, -0.002 * S],
                [rLens * 0.82, 0.012 * S],
                [0, 0.016 * S]
            ], 12);
            const lens = makeMesh(`goggle_lens_${tag}`, lensGeo, matGlass, false);
            lens.position.copy(rim.position);
            lens.rotation.copy(rim.rotation);
            goggleGroup.add(lens);
        }

        const badge = makeMesh('goggle_brow_rivet', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matBrass);
        badge.position.set(browMid[0], browMid[1] + 0.016 * S, browMid[2] + 0.010 * S);
        goggleGroup.add(badge);
    }

    // 5. 3-Stage Z-Fold Bat-Dragon Wings (creature_body space, +X = Left, -X = Right)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * sFront.rx * 0.68, sFront.cy + sFront.ry * 0.56, L.halfL * 0.40];
        const flankAnchorInHub = [sgn * sRear.rx * 0.80, sRear.cy + sRear.ry * 0.10, -L.halfL * 0.44];

        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos,
            flankAnchorInHub,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const rHum = 0.036 * S;
        const rRad = 0.026 * S;
        const rMan = 0.018 * S;
        chain.shoulderHost.add(makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [rHum, rRad * 1.12], matScales, { embed: 0.022 * S, radialSeg: 8 }));
        chain.elbowHost.add(makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [rRad, rMan * 1.15], matScales, { embed: 0.020 * S, radialSeg: 8 }));
        chain.wristHost.add(makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [rMan, 0.008 * S], matScales, { embed: 0.016 * S, radialSeg: 7 }));

        // Sculpted wrist thumb claw
        const thumbClawGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.018 * S, 0.042 * S, 0.055 * S],
            [sgn * 0.024 * S, 0.052 * S, 0.105 * S]
        ], [0.015 * S, 0.010 * S, 0.003 * S], 8, 6);
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, matHorn));

        // Finger spars (strictly skip spar.isLeadingEdge to avoid duplicating manus)
        let sparIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            sparIdx++;
            chain.wristHost.add(makeStrutBetween(
                `wing_spar_${side}_${sparIdx}`,
                spar.start,
                spar.end,
                [0.013 * S, 0.005 * S],
                matScales,
                { embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 6 }
            ));
        }

        // Skinned bat-dragon membrane (DoubleSide + receiveShadow: false)
        makeSkinnedWingMembrane(`dragon_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWing, {
            parent: bodyOffset,
            weightMode: 'span',
            segU: 12,
            segV: 6,
            scallopDepth: 0.22,
            camber: 0.048 * S,
            expectedNormal: chain.wingPlaneNormal,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });
    }

    // 6. Tucked Aerodynamic Forelegs & Hindlegs with Reptile Talons
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fHip = torsoSpec.evalSurfaceAt(L.halfL * 0.44, sgn * (128 * Math.PI / 180), -0.025 * S);
        const fElbow = [fHip[0] + sgn * 0.045 * S, fHip[1] - 0.13 * S, fHip[2] - 0.06 * S];
        const fWrist = [fElbow[0] - sgn * 0.015 * S, fElbow[1] - 0.085 * S, fElbow[2] + 0.095 * S];
        bodyOffset.add(makeStrutBetween(`dragon_fore_upper_${tag}`, fHip, fElbow, [0.048 * S, 0.036 * S], matScales, { embed: 0.022 * S, radialSeg: 8 }));
        bodyOffset.add(makeStrutBetween(`dragon_fore_lower_${tag}`, fElbow, fWrist, [0.035 * S, 0.026 * S], matScales, { embed: 0.018 * S, radialSeg: 8 }));
        const foreTalon = makeSculptedPawOrHoof(`dragon_fore_talon_${tag}`, 'reptile_talon', { primary: matScales, claw: matHorn, pad: matBelly }, { scale: 0.56 * S });
        foreTalon.position.set(fWrist[0], fWrist[1] + 0.012 * S, fWrist[2]);
        foreTalon.rotation.set(0.45, sgn * 0.12, 0);
        bodyOffset.add(foreTalon);

        const rHip = torsoSpec.evalSurfaceAt(-L.halfL * 0.42, sgn * (120 * Math.PI / 180), -0.030 * S);
        const rKnee = [rHip[0] + sgn * 0.055 * S, rHip[1] - 0.12 * S, rHip[2] + 0.05 * S];
        const rAnkle = [rKnee[0] - sgn * 0.010 * S, rKnee[1] - 0.11 * S, rKnee[2] - 0.13 * S];
        bodyOffset.add(makeStrutBetween(`dragon_hind_upper_${tag}`, rHip, rKnee, [0.062 * S, 0.044 * S], matScales, { embed: 0.026 * S, radialSeg: 8 }));
        bodyOffset.add(makeStrutBetween(`dragon_hind_lower_${tag}`, rKnee, rAnkle, [0.042 * S, 0.028 * S], matScales, { embed: 0.020 * S, radialSeg: 8 }));
        const hindTalon = makeSculptedPawOrHoof(`dragon_hind_talon_${tag}`, 'reptile_talon', { primary: matScales, claw: matHorn, pad: matBelly }, { scale: 0.62 * S });
        hindTalon.position.set(rAnkle[0], rAnkle[1] + 0.014 * S, rAnkle[2]);
        hindTalon.rotation.set(0.72, sgn * 0.10, 0);
        bodyOffset.add(hindTalon);
    }

    // 7. Skinned Dragon Tail + Dorsal Tail Spines + Spade Vane
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        length: L.tailLen,
        droopY: -0.07 * S,
        rMid: 0.056 * S,
        rTip: 0.020 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: 16,
        radialSeg: 10
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-35, 35] } });
    }

    for (let i = 0; i < 3; i++) {
        const b = tailRes.bones[i];
        const tScale = 1 - i * 0.22;
        const tPts = [[-0.026 * tScale * S, 0], [-0.010 * tScale * S, 0.048 * tScale * S], [0.032 * tScale * S, 0.012 * tScale * S], [0.022 * tScale * S, 0]];
        const tSpine = makeMesh(`dragon_tail_spine_${i}`, makeBeveledExtrude(tPts, 0.012 * S, 0.003 * S, { axis: 'x' }), matHorn);
        tSpine.position.set(0, (0.048 - i * 0.010) * S, -0.05 * S);
        tSpine.rotation.y = Math.PI;
        b.add(tSpine);
    }

    const spadePts = [
        [0, 0.03 * S],
        [0.105 * S, -0.04 * S],
        [0.068 * S, -0.15 * S],
        [0, -0.24 * S],
        [-0.068 * S, -0.15 * S],
        [-0.105 * S, -0.04 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.014 * S, 0.004 * S, { axis: 'y' });
    const spadeMesh = markNamedPart(makeMesh('dragon_tail_spade', spadeGeo, matWing));
    spadeMesh.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(spadeMesh);

    // 8. Courier Harness, Saddle Pad, Asymmetric Royal Mail Satchel, Bedroll & Beacon Lantern
    if (L.hasHarness) {
        const harnessGroup = makeGroup('courier_harness_group');
        bodyOffset.add(harnessGroup);

        // Conformed dorsal courier saddle pad
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.28, L.halfL * 0.22, {
            segZ: 10, segA: 12, spanAngleDeg: 138, thickness: 0.020 * S, clearance: 0.007 * S
        });
        harnessGroup.add(markNamedPart(makeMesh('courier_saddle_pad', padGeo, matCloth)));

        // Leather cinch girth strap encircling torso
        const cinchPts = [];
        for (let k = 0; k <= 16; k++) {
            const ang = (k / 16) * Math.PI * 2;
            cinchPts.push(torsoSpec.evalSurfaceAt(-L.halfL * 0.03, ang, 0.012 * S));
        }
        harnessGroup.add(makeMesh('courier_cinch_strap', makeTaperedTube(cinchPts, 0.014 * S, 20, 6, { profile: 'strap', closed: true }), matLeather));

        // Breastplate Y-harness strap across chest
        const chestStrapPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.16, 48 * Math.PI / 180, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.50, 96 * Math.PI / 180, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.66, Math.PI, 0.016 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.50, -96 * Math.PI / 180, 0.014 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.16, -48 * Math.PI / 180, 0.014 * S)
        ];
        harnessGroup.add(makeMesh('courier_chest_harness', makeTaperedTube(chestStrapPts, 0.013 * S, 16, 6, { profile: 'strap' }), matLeather));

        // Front brass pommel ring & dorsal cargo rack bar
        const pommelPt = torsoSpec.evalSurfaceAt(L.halfL * 0.18, 0, 0.028 * S);
        const pommel = makeMesh('courier_pommel_arch', makeRoundedBox(0.14 * S, 0.042 * S, 0.048 * S, 0.012 * S, { segments: 2 }), matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1], pommelPt[2]);
        harnessGroup.add(pommel);

        const brassBuckle = makeMesh('courier_chest_medallion', makeRoundedBox(0.052 * S, 0.052 * S, 0.022 * S, 0.010 * S, { segments: 2 }), matBrass);
        const chestCenter = torsoSpec.evalSurfaceAt(L.halfL * 0.66, Math.PI, 0.018 * S);
        brassBuckle.position.set(chestCenter[0], chestCenter[1], chestCenter[2]);
        brassBuckle.rotation.x = 0.52;
        harnessGroup.add(brassBuckle);

        // Left Flank (+X): Conformed Dispatch Scroll Bedroll (Hero Asymmetry Counterpart)
        buildSaddleBedroll('courier_dispatch_bedroll', torsoSpec, {
            cloth: matParchment, strap: matLeather, buckle: matBrass
        }, {
            scale: S,
            placement: 'flank_longitudinal',
            side: 'l',
            zCenter: -L.halfL * 0.12,
            angRad: 68 * Math.PI / 180,
            radius: 0.052 * S,
            length: 0.30 * S,
            strapCount: 2,
            parent: harnessGroup
        });

        // Brass scroll tube end-caps on the left flank roll
        const rollFront = torsoSpec.evalSurfaceAt(L.halfL * 0.14, 68 * Math.PI / 180, 0.050 * S);
        const rollBack = torsoSpec.evalSurfaceAt(-L.halfL * 0.38, 68 * Math.PI / 180, 0.050 * S);
        for (const [idx, pt] of [[0, rollFront], [1, rollBack]]) {
            const cap = makeMesh(`courier_scroll_cap_${idx}`, makeLatheProfile([
                [0, -0.014 * S], [0.054 * S, -0.014 * S], [0.056 * S, 0.014 * S], [0, 0.016 * S]
            ], 12), matBrass);
            cap.position.set(pt[0], pt[1], pt[2]);
            cap.rotation.x = Math.PI * 0.5;
            harnessGroup.add(cap);
        }

        // Right Flank (-X): Chunky Leather Royal Mail Satchel + Wax-Sealed Letters + Guild Seal Decal (when full_post)
        if (L.hasSatchel) {
            const bagFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.06, -82 * Math.PI / 180, 0.048 * S);
            const satchelGroup = makeGroup('courier_mail_satchel');
            satchelGroup.position.set(bagFrame.pos[0], bagFrame.pos[1], bagFrame.pos[2]);
            satchelGroup.rotation.set(0.06, -0.10, -0.24);
            harnessGroup.add(satchelGroup);

            const bagBody = markNamedPart(makeMesh('satchel_body', makeRoundedBox(0.11 * S, 0.19 * S, 0.25 * S, 0.022 * S, { segments: 2 }), matLeather));
            satchelGroup.add(bagBody);

            const bagFlap = makeMesh('satchel_flap', makeRoundedBox(0.036 * S, 0.115 * S, 0.256 * S, 0.012 * S, { segments: 2 }), matCloth);
            bagFlap.position.set(-0.046 * S, 0.038 * S, 0);
            bagFlap.rotation.z = 0.08;
            satchelGroup.add(bagFlap);

            const clasp = makeMesh('satchel_brass_clasp', makeRoundedBox(0.022 * S, 0.038 * S, 0.044 * S, 0.006 * S, { segments: 2 }), matBrass);
            clasp.position.set(-0.064 * S, -0.016 * S, 0);
            satchelGroup.add(clasp);

            // Circular guild wax seal decal mounted on the outer (-X) face of the satchel flap
            mountSurfaceDecal('satchel_guild_seal', bagFlap, matGuildSeal, [0.082 * S, 0.082 * S], {
                face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.006 * S]
            });

            // Peeking royal mail letters with red wax seals tucked under the satchel flap
            for (let m = 0; m < 2; m++) {
                const env = makeMesh(`courier_letter_${m}`, makeRoundedBox(0.016 * S, 0.095 * S, 0.135 * S, 0.003 * S, { segments: 1 }), matParchment);
                env.position.set(-0.010 * S + m * 0.018 * S, 0.092 * S + m * 0.012 * S, (m === 0 ? 0.036 : -0.042) * S);
                env.rotation.set((m === 0 ? 0.14 : -0.18) + (rand() - 0.5) * 0.04, 0, -0.10 + m * 0.16);
                satchelGroup.add(env);

                const wax = makeMesh(`courier_letter_wax_${m}`, makeLatheProfile([
                    [0, -0.004 * S], [0.018 * S, -0.004 * S], [0.016 * S, 0.005 * S], [0, 0.006 * S]
                ], 10), matWax);
                wax.position.set(-0.010 * S, 0.012 * S, 0);
                wax.rotation.z = Math.PI * 0.5;
                env.add(wax);
            }

            // Chest Beacon Lantern (controlled emissive focal accent for night deliveries)
            const lanternGroup = makeGroup('courier_beacon_lantern');
            const lAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.62, Math.PI, 0.022 * S);
            lanternGroup.position.set(lAnchor[0], lAnchor[1] - 0.055 * S, lAnchor[2] + 0.028 * S);
            lanternGroup.rotation.x = 0.22;
            harnessGroup.add(lanternGroup);

            lanternGroup.add(makeStrutBetween('lantern_hanger_link', [0, 0.068 * S, -0.012 * S], [0, 0.036 * S, 0], 0.007 * S, matBrass, { embed: 0.008 * S }));
            const capTop = makeMesh('lantern_cap_top', makeLatheProfile([
                [0, 0.024 * S], [0.044 * S, 0.024 * S], [0.032 * S, 0.044 * S], [0, 0.052 * S]
            ], 12), matBrass);
            lanternGroup.add(capTop);

            const capBot = makeMesh('lantern_cap_bot', makeLatheProfile([
                [0, -0.052 * S], [0.032 * S, -0.042 * S], [0.044 * S, -0.024 * S], [0, -0.024 * S]
            ], 12), matBrass);
            lanternGroup.add(capBot);

            const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
            lanternGroup.add(makeMesh('lantern_glow_core', coreGeo, matGlow, false));

            const glassGeo = makeLatheProfile([
                [0, -0.026 * S], [0.036 * S, -0.024 * S], [0.040 * S, 0], [0.036 * S, 0.024 * S], [0, 0.026 * S]
            ], 12);
            lanternGroup.add(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
        }
    }

    // 9. Standard & Role-Specific Sockets
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_r', bodyOffset, [-sMid.rx - 0.04 * S, sMid.cy, -L.halfL * 0.06], [0, -Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_1', bodyOffset, [0, sMid.topY + 0.025 * S, -L.halfL * 0.04], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    // 10. Low-Poly Analytical Colliders (Body + Head + Angled Wing OBBs)
    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addCollider({
        name: 'col_dragon_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.02 * S, L.headLen * 0.34], radius: L.craniumW * 0.68, layer: 'creature'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ch = wingChains[side];
        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: ch.elbowPivot,
            center: [sgn * L.radiusLen * 0.52, 0, -0.14 * S],
            halfExtents: [L.radiusLen * 0.58, 0.06 * S, 0.24 * S],
            rot: [0, sgn * -0.18, 0],
            layer: 'creature'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}