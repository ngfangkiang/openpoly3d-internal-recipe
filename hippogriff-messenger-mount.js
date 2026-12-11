// Asset: hippogriff_messenger_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Hybrid avian-equine courier steed: feathered eagle forequarters, equine hindquarters, articulated wings & messenger tack.

export const meta = {
    id: 'hippogriff_messenger_mount',
    name: 'Hippogriff Messenger Mount',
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
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_mount'],
    sceneTags: ['hippogriff', 'mount', 'messenger', 'courier', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_courier',
            options: ['royal_courier', 'storm_falcon', 'sun_gilded']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.04 },
        wingFold: { type: 'number', group: 'state', default: 0.22, min: 0.0, max: 0.90, step: 0.05 },
        courierTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Courier',
            values: { colorway: 'royal_courier', accentColor: '', bodyLength: 1.50, wingFold: 0.22, courierTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Fledgling',
            values: { colorway: 'storm_falcon', accentColor: '', bodyLength: 1.34, wingFold: 0.72, courierTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Sky-Steed',
            values: { colorway: 'sun_gilded', accentColor: '', bodyLength: 1.66, wingFold: 0.12, courierTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dispatch',
            values: { colorway: 'storm_falcon', accentColor: '#00E5FF', bodyLength: 1.52, wingFold: 0.28, courierTier: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Perched Scout',
            values: { colorway: 'sun_gilded', accentColor: '#FF9E2C', bodyLength: 1.46, wingFold: 0.65, courierTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['royal_courier_rider', 'brass_dispatch_tube', 'sky_post_roost_tower', 'wax_sealed_scroll_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeCurvedPatch, makeSmoothBlob,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        makeConformedLimbCuff, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_courier', 'storm_falcon', 'sun_gilded'], 'royal_courier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const wingFold = clamp(options.wingFold, 0.0, 0.90, 0.22);
    const courierTier = clampInt(options.courierTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, courierTier, nightMode, scale: S });

    const PALETTES = {
        royal_courier: {
            coat: '#8A5A36',
            belly: '#E6D4B8',
            featherPrimary: '#ECE6DA',
            featherCovert: '#7E6550',
            featherTip: '#3D312B',
            tail: '#3B281E',
            beak: '#E2A93B',
            leather: '#5A3A22',
            cloth: '#2F6FD6',
            brass: '#D4A24C',
            darkMetal: '#3A414A',
            iris: '#D98A1C',
            glow: '#FF9E2C'
        },
        storm_falcon: {
            coat: '#4B5361',
            belly: '#CBD3DD',
            featherPrimary: '#DCE3EC',
            featherCovert: '#546274',
            featherTip: '#242B35',
            tail: '#252B34',
            beak: '#D6A445',
            leather: '#3E2C23',
            cloth: '#2C5C8A',
            brass: '#B8C4D0',
            darkMetal: '#2D343E',
            iris: '#3FA8E8',
            glow: '#00E5FF'
        },
        sun_gilded: {
            coat: '#A56A38',
            belly: '#F4E3C1',
            featherPrimary: '#FFF3D8',
            featherCovert: '#B67F3C',
            featherTip: '#5C3A21',
            tail: '#5A371E',
            beak: '#EAA82E',
            leather: '#6A3B22',
            cloth: '#C93B4B',
            brass: '#E4B24B',
            darkMetal: '#423934',
            iris: '#E8921E',
            glow: '#FFB732'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_courier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfLVal = bodyLength * 0.5 * S;
    const saddleZVal = -halfLVal * 0.08;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: halfLVal,
        chestRx: 0.31 * S,
        chestRy: 0.35 * S,
        hipY: 0.90 * S,
        frontZ: halfLVal * 0.62,
        rearZ: -halfLVal * 0.64,
        wingShoulderZ: halfLVal * 0.44,
        wingRootRadius: 0.075 * S,
        saddleZ: saddleZVal,
        saddleFrontZ: saddleZVal + 0.19 * S,
        saddleRearZ: saddleZVal - 0.19 * S,
        headLen: 0.42 * S,
        neckH: 0.54 * S,
        neckFwd: 0.32 * S,
        humerusLen: 0.44 * S,
        radiusLen: 0.50 * S,
        manusLen: 0.46 * S,
        courierTier
    });

    const matCoat = makeMat('mat_hippo_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_hippo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02
    });
    const matFeatherPrimary = makeMat('mat_hippo_feather_primary', 'primary_surface', {
        color: pal.featherPrimary, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherCovert = makeMat('mat_hippo_feather_covert', 'secondary_trim', {
        color: pal.featherCovert, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_hippo_feather_tip', 'cloth_accent', {
        color: pal.featherTip, roughness: 0.60, metalness: 0.04
    });
    const matTail = makeMat('mat_hippo_tail', 'cloth_accent', {
        color: pal.tail, roughness: 0.74, metalness: 0.02
    });
    const matBeak = makeMat('mat_hippo_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.38, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_hippo_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_hippo_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_hippo_parchment', 'cloth_accent', {
        color: '#F3E5C8', roughness: 0.86, metalness: 0.0
    });
    const matWax = makeMat('mat_hippo_wax', 'cloth_accent', {
        color: '#B82E3A', roughness: 0.34, metalness: 0.04
    });
    const matBrass = makeMat('mat_hippo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_hippo_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_hippo_glass', 'glass_clear', {
        color: '#A8E2F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_hippo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCourierSeal = makeCanvasDecal('mat_hippo_courier_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy - r * 0.08);
        ctx.quadraticCurveTo(cx - r * 0.18, cy - r * 0.46, cx, cy - r * 0.10);
        ctx.quadraticCurveTo(cx + r * 0.18, cy - r * 0.46, cx + r * 0.52, cy - r * 0.08);
        ctx.quadraticCurveTo(cx + r * 0.22, cy + r * 0.14, cx, cy + r * 0.05);
        ctx.quadraticCurveTo(cx - r * 0.22, cy + r * 0.14, cx - r * 0.52, cy - r * 0.08);
        ctx.fill();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKY POST', cx, cy + r * 0.38, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_courier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hippo_coat) matByName.mat_hippo_coat.color.set(p.coat);
        if (matByName.mat_hippo_belly) matByName.mat_hippo_belly.color.set(p.belly);
        if (matByName.mat_hippo_feather_primary) matByName.mat_hippo_feather_primary.color.set(p.featherPrimary);
        if (matByName.mat_hippo_feather_covert) matByName.mat_hippo_feather_covert.color.set(p.featherCovert);
        if (matByName.mat_hippo_feather_tip) matByName.mat_hippo_feather_tip.color.set(p.featherTip);
        if (matByName.mat_hippo_tail) matByName.mat_hippo_tail.color.set(p.tail);
        if (matByName.mat_hippo_beak) matByName.mat_hippo_beak.color.set(p.beak);
        if (matByName.mat_hippo_leather) matByName.mat_hippo_leather.color.set(p.leather);
        if (matByName.mat_hippo_cloth) matByName.mat_hippo_cloth.color.set(p.cloth);
        if (matByName.mat_hippo_brass) matByName.mat_hippo_brass.color.set(p.brass);
        if (matByName.mat_hippo_dark_metal) matByName.mat_hippo_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_hippo_glow) {
            matByName.mat_hippo_glow.color.set(g);
            setDayEmissive(matByName.mat_hippo_glow, g, 0.22);
            setNightEmissive(matByName.mat_hippo_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.96, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.16,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('hippogriff_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.016 * S, 1.35, 0.25, { segX: 6, segY: 3, oval: 0.72 });
    const bellyPatch = makeMesh('hippogriff_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, -0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const haunchGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.82, scaleY: 1.12, scaleZ: 1.24 });
        const haunchMesh = makeMesh(`hippogriff_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.62), sRear.cy - 0.02 * S, L.rearZ + 0.03 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.09 * S);

        const scapGeo = makeSmoothBlob(0.175 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.82, scaleY: 1.14, scaleZ: 1.16 });
        const scapMesh = makeMesh(`hippogriff_scapula_${side}`, scapGeo, matFeatherPrimary);
        scapMesh.position.set(sgn * (sFront.rx * 0.60), sFront.cy + 0.01 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.09 * S);
    }

    const chestMantleGeo = makeCurvedPatch(sFront.rx * 1.95, L.halfL * 0.66, 0.022 * S, 2.25, 0.65, { segX: 8, segY: 4, oval: 0.62 });
    const chestMantle = makeMesh('hippogriff_chest_plumage', chestMantleGeo, matFeatherPrimary);
    chestMantle.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.62);
    chestMantle.rotation.x = 0.28;
    bodyPivot.add(chestMantle);

    for (let i = 0; i < 5; i++) {
        const frac = (i - 2) / 2;
        const ang = frac * 0.62;
        const fGeo = makeFeatherGeo(0.24 * S, 0.088 * S, 0.012 * S, { segL: 4, ringPts: 6, droop: 0.035 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`chest_ruff_feather_${i}`, fGeo, i % 2 === 0 ? matFeatherPrimary : matFeatherCovert);
        const surfPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, Math.PI - ang, -0.008 * S);
        fMesh.position.set(surfPt[0], surfPt[1] + 0.05 * S, surfPt[2] + 0.02 * S);
        fMesh.rotation.set(1.12 + (rand() - 0.5) * 0.06, ang * 0.65, -ang * 0.35);
        bodyPivot.add(fMesh);
    }

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.22 * S,
        snoutW: 0.10 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.045 * S,
        browRidge: 0.026 * S,
        orbitIndent: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matFeatherPrimary, {
        scale: S,
        name: 'hippogriff_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.125 * S,
        rTip: 0.092 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 4; i++) {
        const u = 0.22 + i * 0.19;
        const dInfo = neckRes.evalNeckAt(u, 0.006 * S);
        const hackleGeo = makeFeatherGeo((0.18 - i * 0.018) * S, 0.068 * S, 0.011 * S, { segL: 4, ringPts: 6, droop: 0.022 * S, style: 'avian_organic' });
        const hackle = makeMesh(`neck_crest_hackle_${i}`, hackleGeo, i % 2 === 0 ? matFeatherCovert : matFeatherPrimary);
        hackle.position.set(...dInfo.localPos);
        hackle.rotation.set(-2.35, 0, (rand() - 0.5) * 0.08);
        dInfo.bone.add(hackle);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const throatGeo = makeFeatherGeo((0.16 - i * 0.015) * S, 0.072 * S, 0.010 * S, { segL: 4, ringPts: 6, droop: 0.02 * S, style: 'avian_organic' });
        const throat = makeMesh(`neck_throat_plume_${i}`, throatGeo, matFeatherPrimary);
        throat.position.set(...vInfo.localPos);
        throat.rotation.set(vInfo.rotX + 1.35, 0, 0);
        vInfo.bone.add(throat);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hippogriff_head', makeCreatureHeadLoft(headSpec), matFeatherPrimary));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFeatherPrimary,
        primary: matFeatherPrimary,
        trim: matBeak,
        horn: matBeak,
        trimDark: matLeather
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: pal.iris,
        pupilShape: 'round',
        browFierceness: 0.58,
        hasArticulatedJaw: false
    });

    const beakUpperGeo = makeLoftSurface(
        [
            [0, -0.004 * S, L.headLen * 0.52],
            [0, -0.008 * S, L.headLen * 0.78],
            [0, -0.032 * S, L.headLen * 0.98],
            [0, -0.088 * S, L.headLen * 1.07]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.064 * S },
            { t: 0.48, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.050 * S },
            { t: 0.82, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.028 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.008 * S }
        ],
        { tubularSeg: 10, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    headOffset.add(markNamedPart(makeMesh('hippogriff_beak_upper', beakUpperGeo, matBeak)));

    const beakLowerGeo = makeLoftSurface(
        [
            [0, -0.036 * S, L.headLen * 0.54],
            [0, -0.044 * S, L.headLen * 0.78],
            [0, -0.054 * S, L.headLen * 0.92]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.026 * S },
            { t: 0.65, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.020 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.010 * S, scaleY: 0.008 * S }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    );
    headOffset.add(makeMesh('hippogriff_beak_lower', beakLowerGeo, matBeak));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 50, -0.006 * S);
        for (let k = 0; k < 2; k++) {
            const tuftGeo = makeFeatherGeo((0.18 - k * 0.035) * S, 0.046 * S, 0.010 * S, {
                segL: 4, ringPts: 6, droop: -0.015 * S, side, style: 'avian_organic'
            });
            const tuft = makeMesh(`head_ear_tuft_${side}_${k}`, tuftGeo, k === 0 ? matFeatherCovert : matFeatherTip);
            tuft.position.set(earPt[0], earPt[1] - k * 0.016 * S, earPt[2] - k * 0.012 * S);
            tuft.rotation.set(-2.62 - k * 0.14, sgn * (0.36 + k * 0.12), sgn * 0.18);
            headOffset.add(tuft);
        }
    }

    if (courierTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.62, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 70, crestHeight: 0.010 * S
        });
        headOffset.add(markNamedPart(makeMesh('hippogriff_chamfron', chamfronGeo, matBrass)));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.42, 0, (courierTier >= 2 ? 0.036 : 0.008) * S);
    const browGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.009 * S, 1, 2.4);
    const browGem = makeMesh('hippogriff_brow_gem', browGemGeo, matGlow);
    browGem.position.set(...browPt);
    browGem.rotation.z = Math.PI * 0.25;
    headOffset.add(browGem);

    const deg = Math.PI / 180;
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
        const footClearY = isFront ? 0.052 * S : 0.060 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const limbMat = isFront ? matFeatherPrimary : matCoat;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, limbMat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.112 : 0.116) * S,
                rJoint: (isFront ? 0.068 : 0.072) * S,
                rEnd: (isFront ? 0.048 : 0.056) * S,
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

            if (isFront) {
                const shinWrapGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.96, clearance: 0.008 * S, flareTop: 0.012 * S, flareBot: 0.004 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`eagle_shin_scale_${side}`, shinWrapGeo, matBeak));
                if (courierTier >= 3) {
                    const cuffGeo = makeConformedLimbCuff(leg, {
                        segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.56, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                    });
                    leg.lowerAttachFrame.add(makeMesh(`courier_greave_${side}`, cuffGeo, matBrass));
                }
                const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                    primary: matBeak, claw: matDarkMetal, pad: matLeather
                }, { scale: S * 1.04 });
                talon.position.set(...leg.footLocalPos);
                talon.rotation.set(...leg.footWorldFlatRot);
                leg.ankleBone.add(talon);
            } else {
                const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                    primary: matCoat, claw: matDarkMetal
                }, { scale: S });
                hoof.position.set(...leg.footLocalPos);
                hoof.rotation.set(...leg.footWorldFlatRot);
                leg.ankleBone.add(hoof);
            }
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (sWing.rx * 0.78), sWing.cy + sWing.ry * 0.42, L.wingShoulderZ];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        buildAvianWingPlumage(chain, {
            primary: matFeatherPrimary,
            covert: matFeatherCovert,
            tip: matFeatherTip,
            frame: matFeatherCovert
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6
        });

        if (courierTier >= 3) {
            const wpGeo = makeCurvedPatch(0.18 * S, 0.16 * S, 0.014 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.65 });
            const wpMesh = makeMesh(`wing_pauldron_${side}`, wpGeo, matBrass);
            wpMesh.position.set(sgn * 0.06 * S, 0.055 * S, 0.02 * S);
            wpMesh.rotation.set(-0.25, sgn * 0.32, -sgn * 0.35);
            chain.shoulderHost.add(wpMesh);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matTail, {
        scale: S,
        style: 'terrestrial',
        name: 'hippogriff_tail',
        points: [[0, 0, 0], [0, -0.18 * S, -0.18 * S], [0, -0.46 * S, -0.24 * S]],
        radii: [0.048 * S, 0.074 * S, 0.024 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 30], y: [-35, 35] }
        });
    }

    if (courierTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleRearZ - 0.06 * S, L.saddleFrontZ + 0.05 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('courier_saddle_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleRearZ, L.saddleFrontZ, {
            thickness: 0.022 * S, clearance: 0.024 * S, spanAngleDeg: 92
        });
        bodyPivot.add(markNamedPart(makeMesh('courier_saddle_leather', saddleGeo, matLeather)));

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleFrontZ - 0.01 * S, 0, 0.048 * S);
        const pommel = makeMesh('saddle_pommel', makeRoundedBox(0.22 * S, 0.085 * S, 0.072 * S, 0.022 * S, 2, 2.4), matLeather);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.012 * S, pommelPt[2]);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleRearZ + 0.01 * S, 0, 0.052 * S);
        const cantle = makeMesh('saddle_cantle', makeRoundedBox(0.24 * S, 0.105 * S, 0.076 * S, 0.024 * S, 2, 2.4), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.018 * S, cantlePt[2]);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);

        const cinchGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.045 * S, L.saddleZ + 0.045 * S, {
            thickness: 0.014 * S, clearance: 0.010 * S, spanAngleDeg: 168
        });
        bodyPivot.add(makeMesh('saddle_cinch_girth', cinchGeo, matLeather));

        const satchelHalfThick = 0.052 * S;
        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, Math.PI * 0.54, satchelHalfThick - 0.014 * S);
        const satchelGrp = markNamedPart(makeGroup('courier_satchel_l'));
        satchelGrp.position.set(...satchelFrame.pos);
        satchelGrp.rotation.set(...satchelFrame.rotLongitudinal);
        bodyPivot.add(satchelGrp);

        const bagBody = makeMesh('satchel_body_l', makeRoundedBox(satchelHalfThick * 2, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.3), matLeather);
        satchelGrp.add(bagBody);
        const bagFlap = makeMesh('satchel_flap_l', makeRoundedBox(0.026 * S, 0.15 * S, 0.29 * S, 0.010 * S, 2, 2.3), matCloth);
        bagFlap.position.set(satchelHalfThick + 0.008 * S, 0.045 * S, 0);
        satchelGrp.add(bagFlap);
        const clasp = makeMesh('satchel_clasp_l', makeRoundedBox(0.022 * S, 0.048 * S, 0.044 * S, 0.006 * S, 1, 2.4), matBrass);
        clasp.position.set(satchelHalfThick + 0.018 * S, -0.028 * S, 0);
        satchelGrp.add(clasp);

        mountSurfaceDecal('satchel_post_seal', bagFlap, matCourierSeal, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (let k = 0; k < 2; k++) {
            const rScroll = 0.022 * S;
            const scrollGeo = makeLatheProfile([
                [0, -0.14 * S], [rScroll, -0.14 * S], [rScroll, 0.14 * S], [0, 0.14 * S]
            ], 10);
            const scroll = makeMesh(`dispatch_scroll_${k}`, scrollGeo, matParchment);
            scroll.position.set(0.006 * S, 0.135 * S + k * 0.022 * S, (k - 0.5) * 0.06 * S);
            scroll.rotation.set(Math.PI * 0.5 + (k === 0 ? 0.14 : -0.10), 0, 0.18);
            satchelGrp.add(scroll);
            const seal = makeMesh(`dispatch_wax_seal_${k}`, makeRoundedBox(0.018 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4), matWax);
            seal.position.set(0.022 * S, 0.135 * S + k * 0.022 * S, (k - 0.5) * 0.06 * S);
            satchelGrp.add(seal);
        }
    }

    if (courierTier >= 2) {
        buildSaddleBedroll('courier_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matBrass
        }, {
            scale: S, zCenter: L.saddleRearZ - 0.04 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const chestCollarGeo = makeCurvedPatch(sFront.rx * 1.48, 0.11 * S, 0.018 * S, 2.4, 0.45, { segX: 8, segY: 3, oval: 0.4 });
        const chestCollar = makeMesh('courier_chest_pectoral', chestCollarGeo, matBrass);
        chestCollar.position.set(0, sFront.cy + 0.03 * S, L.halfL * 0.72);
        chestCollar.rotation.x = 0.24;
        bodyPivot.add(chestCollar);

        const chestMedallion = makeMesh('courier_chest_gem', makeRoundedBox(0.056 * S, 0.056 * S, 0.028 * S, 0.012 * S, 1, 2.4), matGlow);
        chestMedallion.position.set(0, sFront.cy + 0.03 * S, L.halfL * 0.75);
        chestMedallion.rotation.z = Math.PI * 0.25;
        bodyPivot.add(chestMedallion);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ringPt = [sgn * 0.088 * S, -0.025 * S, L.headLen * 0.62];
            const cheekRing = makeMesh(`bridle_ring_${side}`, makeRoundedBox(0.018 * S, 0.038 * S, 0.038 * S, 0.008 * S, 1, 2.4), matBrass);
            cheekRing.position.set(...ringPt);
            headOffset.add(cheekRing);
            makeStrutBetween(`bridle_strap_${side}`, ringPt, [sgn * 0.095 * S, 0.065 * S, L.headLen * 0.22], 0.010 * S, matLeather, { parent: headOffset });
        }
    }

    if (courierTier >= 3) {
        const rTube = 0.036 * S;
        const tubeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleRearZ - 0.14 * S, -Math.PI * 0.28, rTube - 0.010 * S);
        const tubeGrp = markNamedPart(makeGroup('imperial_dispatch_tube'));
        tubeGrp.position.set(...tubeFrame.pos);
        tubeGrp.rotation.set(...tubeFrame.rotLongitudinal);
        bodyPivot.add(tubeGrp);
        const tubeGeo = makeLatheProfile([
            [0, -0.18 * S], [rTube, -0.18 * S], [rTube * 1.12, -0.14 * S],
            [rTube, -0.12 * S], [rTube, 0.12 * S], [rTube * 1.12, 0.14 * S],
            [rTube, 0.18 * S], [0, 0.18 * S]
        ], 12);
        const tubeMesh = makeMesh('dispatch_tube_body', tubeGeo, matBrass);
        tubeMesh.rotation.x = Math.PI * 0.5;
        tubeGrp.add(tubeMesh);

        const lanternAnchor = torsoSpec.evalSurfaceAt(L.saddleRearZ - 0.06 * S, Math.PI * 0.24, 0.02 * S);
        const lanternTop = [lanternAnchor[0] + 0.04 * S, lanternAnchor[1] + 0.24 * S, lanternAnchor[2] - 0.08 * S];
        makeStrutBetween('courier_lantern_post', [lanternAnchor[0], lanternAnchor[1] - 0.03 * S, lanternAnchor[2]], lanternTop, 0.014 * S, matDarkMetal, { parent: bodyPivot });

        const lanternGrp = markNamedPart(makeGroup('courier_beacon_lantern'));
        lanternGrp.position.set(...lanternTop);
        bodyPivot.add(lanternGrp);
        const rLantern = 0.056 * S;
        const capGeo = makeLatheProfile([
            [0, 0.06 * S], [rLantern * 1.15, 0.03 * S], [rLantern, 0.02 * S], [0, 0.02 * S]
        ], 10);
        lanternGrp.add(makeMesh('lantern_cap', capGeo, matBrass));
        const baseGeo = makeLatheProfile([
            [0, -0.075 * S], [rLantern, -0.075 * S], [rLantern * 1.05, -0.055 * S], [0, -0.055 * S]
        ], 10);
        lanternGrp.add(makeMesh('lantern_base', baseGeo, matBrass));
        const glassGeo = makeLatheProfile([
            [0, -0.055 * S], [rLantern * 0.85, -0.055 * S], [rLantern * 0.88, 0.02 * S], [0, 0.02 * S]
        ], 10);
        lanternGrp.add(makeMesh('lantern_glass', glassGeo, matGlass));
        const coreMesh = makeMesh('lantern_emissive_core', makeSmoothBlob(rLantern * 0.46, { wSeg: 8, hSeg: 6 }), matGlow);
        coreMesh.position.set(0, -0.018 * S, 0);
        lanternGrp.add(coreMesh);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (courierTier >= 1 ? 0.052 : 0.020) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (courierTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.30 * S, 0.032 * S, 0.005 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.15 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.085 * S, 0.085 * S, 0.008 * S, 1, 2.4), matBrass);
            iron.position.set(0, -0.32 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.35 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.088 * S, -0.025 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleRearZ - 0.04 * S, sgn * Math.PI * 0.52, 0.03 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.30, 0, 0.024 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.048 * S, L.headLen * 1.04], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hippogriff_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hippogriff_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const singleWingSpan = (L.humerusLen + L.radiusLen + L.manusLen) * (1 - wingFold * 0.55);
    const totalWingSpan = (sWing.rx * 1.56) + singleWingSpan * 2;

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
            frontLegLength: Number((L.hipY - 0.052 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.060 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4)),
            wingSpan: Number(totalWingSpan.toFixed(4))
        }
    });
}