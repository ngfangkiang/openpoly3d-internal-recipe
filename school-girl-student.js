// Asset: school_girl_student | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: #1 humanoid_character (biped_humanoid) | Vinyl Chibi 4.2x Stylized Student

export const meta = {
    id: 'school_girl_student',
    name: 'School Girl Student',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'student', 'school', 'campus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_navy', options: ['classic_navy', 'crimson_academy', 'emerald_prep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.14, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hair_ribbon', options: ['hair_ribbon', 'beret', 'none'] },
        hasBackpack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Sailor',
            values: { colorway: 'classic_navy', accentColor: '', buildWidth: 1.0, headgearStyle: 'hair_ribbon', hasBackpack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Summer Light',
            values: { colorway: 'classic_navy', accentColor: '', buildWidth: 0.90, headgearStyle: 'none', hasBackpack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Academy Prefect',
            values: { colorway: 'crimson_academy', accentColor: '', buildWidth: 1.14, headgearStyle: 'beret', hasBackpack: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Evening Study',
            values: { colorway: 'classic_navy', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'beret', hasBackpack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Prep',
            values: { colorway: 'emerald_prep', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'hair_ribbon', hasBackpack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['school_desk_chair_set', 'campus_locker_unit', 'school_chalkboard_easel', 'leather_school_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeVinylHead, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_navy', 'crimson_academy', 'emerald_prep'], 'classic_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.14, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['hair_ribbon', 'beret', 'none'], 'hair_ribbon');
    const hasBackpack = options.hasBackpack !== undefined ? Boolean(options.hasBackpack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasBackpack, nightMode, scale: S });

    const PALETTES = {
        classic_navy: {
            blouse: '#F7F5EE', uniform: '#263859', ribbon: '#C93B4B', leather: '#5A3A22',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#2A2633', sole: '#2B2E36', iris: '#3A74C4', glow: '#FF9E2C'
        },
        crimson_academy: {
            blouse: '#FFF7EA', uniform: '#7C2838', ribbon: '#2E5A88', leather: '#472E20',
            metal: '#E2B44F', skin: '#F5C9AC', hair: '#3B2820', sole: '#262830', iris: '#C93B4B', glow: '#FF3B6B'
        },
        emerald_prep: {
            blouse: '#F6F7F0', uniform: '#275946', ribbon: '#D97B29', leather: '#6B4426',
            metal: '#D8AB4E', skin: '#F3C4A6', hair: '#2E2A26', sole: '#2C2F36', iris: '#3B8C5A', glow: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_navy;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.43 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.23 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S, shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.215 * S, lowerArmLen: 0.205 * S,
        hipSpreadX: 0.090 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.23 * S, packH: 0.28 * S, packD: 0.125 * S
    });

    const matSkin = makeMat('mat_student_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_student_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matBlouse = makeMat('mat_student_blouse', 'primary_surface', { color: pal.blouse, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matUniform = makeMat('mat_student_uniform', 'cloth_accent', { color: pal.uniform, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRibbon = makeMat('mat_student_ribbon', 'secondary_trim', { color: ribbonHex, roughness: 0.56, metalness: 0.04 });
    const matLeather = makeMat('mat_student_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_student_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_student_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_student_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlow = makeMat('mat_student_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('decal_school_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.uniform;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.06;
        ctx.strokeStyle = pal.metal;
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A+', cx, cy + h * 0.27, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_navy;
        const rCol = rHex(applied.accentColor, p.ribbon);
        const gCol = rHex(applied.accentColor, p.glow);
        if (matByName.mat_student_blouse) matByName.mat_student_blouse.color.set(p.blouse);
        if (matByName.mat_student_uniform) matByName.mat_student_uniform.color.set(p.uniform);
        if (matByName.mat_student_ribbon) matByName.mat_student_ribbon.color.set(rCol);
        if (matByName.mat_student_leather) matByName.mat_student_leather.color.set(p.leather);
        if (matByName.mat_student_metal) matByName.mat_student_metal.color.set(p.metal);
        if (matByName.mat_student_hair) matByName.mat_student_hair.color.set(p.hair);
        if (matByName.mat_student_reflector) {
            matByName.mat_student_reflector.color.set(gCol);
            setDayEmissive(matByName.mat_student_reflector, gCol, 0.22);
            setNightEmissive(matByName.mat_student_reflector, gCol, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.80, hipFlare: 0.96
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.064 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.19 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matBlouse));
    trunk.torsoPivot.add(torsoMesh);

    const blouseGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.012 * S
    });
    const blouseMesh = markNamedPart(makeMesh('student_blouse', blouseGeo, matBlouse));
    trunk.torsoPivot.add(blouseMesh);
    blouseGeo.dispose();

    const waistBandGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, 0.075 * S, {
        overOuterGarment: true, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('skirt_waistband', waistBandGeo, matUniform));
    waistBandGeo.dispose();

    const pleatPts = [];
    const pleatSegs = 48;
    for (let i = 0; i < pleatSegs; i++) {
        const ang = (i / pleatSegs) * Math.PI * 2;
        const rWave = 1.0 + 0.052 * Math.cos(12 * ang);
        pleatPts.push([Math.cos(ang) * rWave, Math.sin(ang) * rWave]);
    }
    const skirtTopRx = Math.max(hipSlice.rx + 0.026 * S, L.hipSpreadX + 0.076 * S);
    const skirtTopRz = Math.max(hipSlice.rz + 0.026 * S, 0.125 * S);
    const skirtBotRx = skirtTopRx + 0.082 * S;
    const skirtBotRz = skirtTopRz + 0.072 * S;
    const skirtGeo = makeLoftSurface(
        [[0, 0.085 * S, 0], [0, -0.04 * S, 0], [0, -0.17 * S, 0]],
        [
            { t: 0, profile: pleatPts, scaleX: skirtTopRx, scaleY: skirtTopRz },
            { t: 0.5, profile: pleatPts, scaleX: (skirtTopRx + skirtBotRx) * 0.5, scaleY: (skirtTopRz + skirtBotRz) * 0.5 },
            { t: 1, profile: pleatPts, scaleX: skirtBotRx, scaleY: skirtBotRz }
        ],
        { tubularSeg: 10, radialSeg: pleatSegs, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const skirtMesh = markNamedPart(makeMesh('pleated_skirt', skirtGeo, matUniform));
    trunk.hipsPivot.add(skirtMesh);
    skirtGeo.dispose();

    const stripeGeo = makeLoftSurface(
        [[0, -0.132 * S, 0], [0, -0.154 * S, 0]],
        [
            { t: 0, profile: pleatPts, scaleX: skirtTopRx + 0.070 * S + 0.008 * S, scaleY: skirtTopRz + 0.061 * S + 0.008 * S },
            { t: 1, profile: pleatPts, scaleX: skirtBotRx + 0.008 * S, scaleY: skirtBotRz + 0.008 * S }
        ],
        { tubularSeg: 4, radialSeg: pleatSegs, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    trunk.hipsPivot.add(makeMesh('skirt_hem_stripe', stripeGeo, matBlouse));
    stripeGeo.dispose();

    const collarBackW = L.torsoW * 0.90;
    const collarBackH = 0.145 * S;
    const collarBackZ = -(L.torsoD * 0.5 + 0.026 * S);
    const collarBackGeo = makeRoundedBox(collarBackW, collarBackH, 0.020 * S, 0.007 * S, 2, 2.4);
    const collarBack = markNamedPart(makeMesh('sailor_collar_back', collarBackGeo, matUniform));
    collarBack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.77), collarBackZ);
    collarBack.rotation.x = 0.12;
    trunk.upperTorsoHost.add(collarBack);
    collarBackGeo.dispose();

    const collarTrimGeo = makeRoundedBox(collarBackW * 0.88, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const collarTrim = makeMesh('sailor_collar_trim', collarTrimGeo, matBlouse, false);
    collarTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.77 - collarBackH * 0.34), collarBackZ - 0.014 * S);
    collarTrim.rotation.x = 0.12;
    trunk.upperTorsoHost.add(collarTrim);
    collarTrimGeo.dispose();

    const bowAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.016 * S);
    const bowY = trunk.toUpperTorsoY(bowAnchor[1]);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lapelPts = [
            [sgn * (L.torsoW * 0.34), trunk.toUpperTorsoY(L.torsoH * 0.86), collarBackZ + 0.010 * S],
            [sgn * (L.torsoW * 0.36), trunk.toUpperTorsoY(L.torsoH * 0.95), 0.015 * S],
            [sgn * (L.torsoW * 0.24), trunk.toUpperTorsoY(L.torsoH * 0.84), bowAnchor[2] - 0.004 * S],
            [sgn * 0.016 * S, bowY + 0.010 * S, bowAnchor[2] - 0.004 * S]
        ];
        const lapelGeo = makeTaperedTube(lapelPts, [0.032 * S, 0.034 * S, 0.030 * S, 0.020 * S], 14, 8, {
            profile: 'strap', aspect: 0.28, normalHint: [0, 0, 1]
        });
        trunk.upperTorsoHost.add(makeMesh(`sailor_lapel_${tag}`, lapelGeo, matUniform));
        lapelGeo.dispose();
    }

    const bowKnotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const bowKnot = markNamedPart(makeMesh('chest_ribbon_knot', bowKnotGeo, matRibbon));
    bowKnot.position.set(0, bowY, bowAnchor[2] + 0.006 * S);
    trunk.upperTorsoHost.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.020 * S, 0.010 * S, 2, 2.4, 0.86);
        const wing = makeMesh(`chest_ribbon_wing_${tag}`, wingGeo, matRibbon);
        wing.position.set(sgn * 0.046 * S, bowY + 0.004 * S, bowAnchor[2] + 0.004 * S);
        wing.rotation.set(0, -sgn * 0.22, -sgn * 0.14);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();

        const tailGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.012 * S, 0.005 * S, 2, 2.3, 1.15);
        const tail = makeMesh(`chest_ribbon_tail_${tag}`, tailGeo, matRibbon);
        tail.position.set(sgn * 0.024 * S, bowY - 0.056 * S, bowAnchor[2] + 0.002 * S);
        tail.rotation.set(-0.08, 0, sgn * 0.16);
        trunk.upperTorsoHost.add(tail);
        tailGeo.dispose();
    }

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.52, 0.004 * S);
    const badgeGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.005 * S], [0.022 * S, 0.009 * S], [0, 0.009 * S]
    ], 16);
    const badgeMesh = makeMesh('school_crest_pin', badgeGeo, matMetal, false);
    badgeMesh.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgeMesh.rotation.set(Math.PI * 0.5, 0, -0.45);
    trunk.upperTorsoHost.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('school_crest_decal', badgeMesh, matCrest, [0.040 * S, 0.040 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const backBowPos = torsoSpec.evalOuterSurfaceAt(0.055 * S, Math.PI, 0.012 * S);
    const backBowKnotGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backBowKnot = makeMesh('waist_bow_back', backBowKnotGeo, matRibbon, false);
    backBowKnot.position.set(0, backBowPos[1], backBowPos[2]);
    trunk.torsoPivot.add(backBowKnot);
    backBowKnotGeo.dispose();
    for (const sgn of [-1, 1]) {
        const bWingGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.016 * S, 0.007 * S, 2, 2.3);
        const bWing = makeMesh(`waist_bow_wing_${sgn > 0 ? 'l' : 'r'}`, bWingGeo, matRibbon, false);
        bWing.position.set(sgn * 0.036 * S, backBowPos[1], backBowPos[2] - 0.004 * S);
        bWing.rotation.z = -sgn * 0.18;
        trunk.torsoPivot.add(bWing);
        bWingGeo.dispose();
    }

    const rNeck = 0.054 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.12, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [rNeck * 1.24, 0], [rNeck * 1.32, 0.024 * S], [rNeck * 1.18, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const neckCollar = makeMesh('shirt_neck_ring', neckCollarGeo, matBlouse);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: resolveHex(accentColor, pal.iris),
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.044 * L.headH, 0.022 * L.headH, 0.010 * L.headH, 0.008 * L.headH, 1, 2.5);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -15, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity',
        roleHint: roleProfile.roleTrack
    });

    const selectedHairStyle = headgearStyle === 'beret' ? 'bob_cut' : 'twin_tails';
    const hair = buildStylizedHairstyle(L.headH, selectedHairStyle, matHair, {
        hasAhoge: headgearStyle !== 'beret',
        underHelmet: headgearStyle === 'beret',
        claspMat: matRibbon
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const pinPt = evalVinylHeadPoint(L.headH, 34, 24, 0.022 * S);
    const pinBarGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const pinBar = makeMesh('hairpin_bar_l', pinBarGeo, matMetal, false);
    pinBar.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
    pinBar.rotation.set(0, 0.46, -0.26);
    trunk.headPivot.add(pinBar);
    pinBarGeo.dispose();

    const pinGemGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    const pinGem = makeMesh('hairpin_gem_l', pinGemGeo, matGlow, false);
    pinGem.position.set(pinPt[0] + 0.018 * S, L.headH * 0.46 + pinPt[1] - 0.005 * S, pinPt[2] + 0.006 * S);
    pinGem.rotation.set(0, 0.46, Math.PI * 0.25);
    trunk.headPivot.add(pinGem);
    pinGemGeo.dispose();

    if (headgearStyle === 'hair_ribbon') {
        const ribPt = evalVinylHeadPoint(L.headH, 56, 38, 0.030 * S);
        const ribY = L.headH * 0.46 + ribPt[1];
        const rKnotGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const rKnot = markNamedPart(makeMesh('hair_ribbon_knot', rKnotGeo, matRibbon));
        rKnot.position.set(ribPt[0], ribY, ribPt[2]);
        rKnot.rotation.set(-0.20, 0.85, -0.30);
        trunk.headPivot.add(rKnot);
        rKnotGeo.dispose();
        for (const sgn of [-1, 1]) {
            const wGeo = makeRoundedBox(0.064 * S, 0.040 * S, 0.018 * S, 0.009 * S, 2, 2.4, 0.86);
            const wMesh = makeMesh(`hair_ribbon_wing_${sgn > 0 ? 'l' : 'r'}`, wGeo, matRibbon);
            wMesh.position.set(sgn * 0.042 * S, 0, 0);
            wMesh.rotation.z = -sgn * 0.14;
            rKnot.add(wMesh);
            wGeo.dispose();
        }
    } else if (headgearStyle === 'beret') {
        const beretGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.185 * S, 0.018 * S], [0.228 * S, 0.054 * S],
            [0.212 * S, 0.095 * S], [0.140 * S, 0.122 * S], [0, 0.130 * S]
        ], 24);
        const beret = markNamedPart(makeMesh('school_beret', beretGeo, matUniform));
        beret.position.set(0.016 * S, L.headH * 0.80, -0.012 * S);
        beret.rotation.set(-0.14, 0, 0.16);
        trunk.headPivot.add(beret);
        beretGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0], [0.172 * S, 0], [0.176 * S, 0.020 * S], [0.168 * S, 0.024 * S], [0, 0.024 * S]
        ], 24);
        const beretBand = makeMesh('beret_band', bandGeo, matLeather);
        beretBand.position.set(0, -0.004 * S, 0);
        beret.add(beretBand);
        bandGeo.dispose();

        const stemGeo = makeTaperedTube([[0, 0.126 * S, 0], [0.008 * S, 0.154 * S, -0.006 * S]], [0.008 * S, 0.006 * S], 6, 8);
        beret.add(makeMesh('beret_stem', stemGeo, matUniform, false));
        stemGeo.dispose();

        const bPinGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.012 * S, 0.006 * S, 1, 2.4);
        const bPin = makeMesh('beret_emblem', bPinGeo, matMetal, false);
        bPin.position.set(0.085 * S, 0.056 * S, 0.182 * S);
        bPin.rotation.set(-0.22, 0.42, 0);
        beret.add(bPin);
        bPinGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBlouse, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.054 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.96,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matUniform));
        cuffGeo.dispose();

        const cuffStripeGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.89,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`cuff_stripe_${side}`, cuffStripeGeo, matBlouse, false));
        cuffStripeGeo.dispose();

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.88, yEndFrac: 0.99,
                clearance: 0.010 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh('wrist_watch_band_l', watchBandGeo, matLeather, false));
            watchBandGeo.dispose();

            const watchFaceGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.012 * S, 0.006 * S, 1, 2.4);
            const watchFace = makeMesh('wrist_watch_dial_l', watchFaceGeo, matMetal, false);
            watchFace.position.set(0.044 * S, -L.lowerArmLen * 0.93, 0.008 * S);
            watchFace.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(watchFace);
            watchFaceGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`knee_sock_${side}`, sockGeo, matBlouse));
        sockGeo.dispose();

        const sockBandGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.22,
            clearance: 0.018 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`sock_band_${side}`, sockBandGeo, matUniform, false));
        sockBandGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, hasBuckle: true, hasToeCap: true });
    }

    if (hasBackpack) {
        const packZ = -(L.torsoD * 0.5 + 0.040 * S + L.packD * 0.5);
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.52);

        const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.5);
        const packBody = markNamedPart(makeMesh('randoseru_body', packBodyGeo, matLeather));
        packBody.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(packBody);
        packBodyGeo.dispose();

        const flapGeo = makeRoundedBox(L.packW + 0.012 * S, L.packH * 0.86, 0.022 * S, 0.012 * S, 2, 2.4);
        const packFlap = makeMesh('randoseru_flap', flapGeo, matLeather);
        packFlap.position.set(0, 0.012 * S, -(L.packD * 0.5 + 0.006 * S));
        packBody.add(packFlap);
        flapGeo.dispose();

        const flapBorderGeo = makeRoundedBox(L.packW * 0.84, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.2);
        const flapBorder = makeMesh('randoseru_flap_trim', flapBorderGeo, matRibbon, false);
        flapBorder.position.set(0, -L.packH * 0.34, -(L.packD * 0.5 + 0.016 * S));
        packBody.add(flapBorder);
        flapBorderGeo.dispose();

        const claspGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const clasp = makeMesh('randoseru_clasp', claspGeo, matMetal, false);
        clasp.position.set(0, -L.packH * 0.38, -(L.packD * 0.5 + 0.014 * S));
        packBody.add(clasp);
        claspGeo.dispose();

        const reflGeo = makeRoundedBox(0.056 * S, 0.030 * S, 0.012 * S, 0.006 * S, 1, 2.4);
        const reflector = makeMesh('randoseru_reflector', reflGeo, matGlow, false);
        reflector.position.set(0, L.packH * 0.18, -(L.packD * 0.5 + 0.016 * S));
        packBody.add(reflector);
        reflGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-0.045 * S, L.packH * 0.46, 0],
            [-0.038 * S, L.packH * 0.58, -0.008 * S],
            [0.038 * S, L.packH * 0.58, -0.008 * S],
            [0.045 * S, L.packH * 0.46, 0]
        ], 0.010 * S, 10, 8, { profile: 'strap', aspect: 0.65 });
        packBody.add(makeMesh('randoseru_handle', handleGeo, matLeather, false));
        handleGeo.dispose();

        const sideLoopGeo = makeRoundedBox(0.018 * S, 0.052 * S, 0.038 * S, 0.006 * S, 1, 2.3);
        const sideLoop = makeMesh('randoseru_hook_r', sideLoopGeo, matMetal, false);
        sideLoop.position.set(-(L.packW * 0.5 + 0.006 * S), -0.02 * S, 0);
        packBody.add(sideLoop);
        sideLoopGeo.dispose();

        const charmGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.020 * S, 0.009 * S, 2, 2.5);
        const charm = makeMesh('randoseru_charm_r', charmGeo, matGlow, false);
        charm.position.set(-(L.packW * 0.5 + 0.022 * S), -0.068 * S, 0.006 * S);
        charm.rotation.z = -0.18;
        packBody.add(charm);
        charmGeo.dispose();

        for (const sgn of [-1, 1]) {
            const strapGeo = makeTorsoConformedStrap(
                torsoSpec,
                [sgn * (L.packW * 0.34), L.torsoH * 0.80, -(L.torsoD * 0.5 + 0.034 * S)],
                [sgn * (L.packW * 0.38), L.torsoH * 0.22, -(L.torsoD * 0.5 + 0.034 * S)],
                { mode: 'over_shoulder', clearance: 0.024 * S, strapWidth: 0.028 * S, strapThick: 0.009 * S, inBackMountSpace: false }
            );
            const strapMesh = makeMesh(`randoseru_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
            strapMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
            trunk.upperTorsoHost.add(strapMesh);
            strapGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.02 * S, 0.03 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}