// Asset: tennis_player | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Grand Slam Tennis Player with Hybrid Skinned Limbs, Visor/Sweatband Headgear & Modular Court Gear
// 11-Joint / 15-Joint Tiered Biped Rig | 6-Channel Facial Morphs | Zero-Offset Weapon & Back Sockets

export const meta = {
    id: 'tennis_player',
    name: 'Grand Slam Tennis Player',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'tennis', 'athlete', 'sport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wimbledon_white', options: ['wimbledon_white', 'clay_court_navy', 'us_open_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'visor_cap', options: ['visor_cap', 'sweatband', 'none'] },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wimbledon Pro', values: { colorway: 'wimbledon_white', accentColor: '', buildWidth: 1.0, headgearStyle: 'visor_cap', gearTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Starter', values: { colorway: 'wimbledon_white', accentColor: '', buildWidth: 0.90, headgearStyle: 'none', gearTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tour Champion', values: { colorway: 'clay_court_navy', accentColor: '', buildWidth: 1.16, headgearStyle: 'visor_cap', gearTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Session', values: { colorway: 'us_open_neon', accentColor: '#C6FF00', buildWidth: 1.0, headgearStyle: 'sweatband', gearTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clay Baseline', values: { colorway: 'clay_court_navy', accentColor: '#FF6D3B', buildWidth: 0.96, headgearStyle: 'sweatband', gearTier: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pro_tennis_racket', 'tennis_ball_canister', 'umpire_high_chair', 'court_net_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, bakeConvexEdgeHighlight,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wimbledon_white', 'clay_court_navy', 'us_open_neon'], 'wimbledon_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['visor_cap', 'sweatband', 'none'], 'visor_cap');
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, gearTier, nightMode, scale: S });

    const PALETTES = {
        wimbledon_white: {
            jersey: '#F4F7FA', trim: '#1F5E3B', shorts: '#1C3F2D', shoe: '#F2F5F8',
            rubber: '#2E333B', bag: '#244A36', skin: '#F4C6A8', hair: '#3B2820',
            metal: '#B8C4D0', accent: '#C6FF00', iris: '#2E6F40'
        },
        clay_court_navy: {
            jersey: '#243B6B', trim: '#C85A32', shorts: '#1E2942', shoe: '#E8EDF2',
            rubber: '#3A2E2A', bag: '#8F3F26', skin: '#EDC09F', hair: '#262A34',
            metal: '#D4A24C', accent: '#FF9E2C', iris: '#2F6FD6'
        },
        us_open_neon: {
            jersey: '#232B3D', trim: '#2F6FD6', shorts: '#1B202E', shoe: '#2A3346',
            rubber: '#1F242D', bag: '#28334A', skin: '#F0C2A2', hair: '#222630',
            metal: '#9BA8B8', accent: '#C6FF00', iris: '#00C8E8'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.wimbledon_white;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rBall: 0.036 * S
    });

    const matSkin = makeMat('mat_tennis_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_tennis_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matJersey = makeMat('mat_tennis_jersey', 'primary_surface', { color: pal.jersey, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_tennis_trim', 'cloth_accent', { color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_tennis_shorts', 'secondary_trim', { color: pal.shorts, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShoe = makeMat('mat_tennis_shoe', 'primary_surface', { color: pal.shoe, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_tennis_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.78, metalness: 0.02, microKind: 'rubber' });
    const matBag = makeMat('mat_tennis_bag', 'secondary_trim', { color: pal.bag, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_tennis_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_tennis_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBall = makeMat('mat_tennis_ball', 'cloth_accent', { color: '#C6FF00', roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matAccentGlow = makeMat('mat_tennis_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.18, nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('mat_decal_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.74);
        ctx.lineTo(w * 0.76, h * 0.26);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    const decalBackNumMat = makeCanvasDecal('mat_decal_back_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.09);
        ctx.fillStyle = colorway === 'wimbledon_white' ? pal.trim : '#FFFFFF';
        ctx.font = `900 ${Math.round(h * 0.48)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.54, w * 0.8);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.22, h * 0.82, w * 0.56, h * 0.07);
    }, { size: 256, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wimbledon_white;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_tennis_jersey) matByName.mat_tennis_jersey.color.set(p.jersey);
        if (matByName.mat_tennis_trim) matByName.mat_tennis_trim.color.set(p.trim);
        if (matByName.mat_tennis_shorts) matByName.mat_tennis_shorts.color.set(p.shorts);
        if (matByName.mat_tennis_shoe) matByName.mat_tennis_shoe.color.set(p.shoe);
        if (matByName.mat_tennis_rubber) matByName.mat_tennis_rubber.color.set(p.rubber);
        if (matByName.mat_tennis_bag) matByName.mat_tennis_bag.color.set(p.bag);
        if (matByName.mat_tennis_metal) matByName.mat_tennis_metal.color.set(p.metal);
        if (matByName.mat_tennis_glow) {
            matByName.mat_tennis_glow.color.set(aHex);
            setDayEmissive(matByName.mat_tennis_glow, aHex, 0.18);
            setNightEmissive(matByName.mat_tennis_glow, aHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matShorts));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matJersey));
    trunk.torsoPivot.add(torsoMesh);

    const poloGeo = makeConformedGarmentShell(torsoSpec, 0.025 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.016 * S });
    const poloMesh = markNamedPart(makeMesh('polo_jersey', poloGeo, matJersey));
    trunk.torsoPivot.add(poloMesh);
    poloGeo.dispose();

    const waistBandGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, 0.088 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(makeMesh('athletic_waistband', waistBandGeo, matTrim));
    waistBandGeo.dispose();

    const drawCordCenter = torsoSpec.evalOuterSurfaceAt(0.054 * S, 0, 0.004 * S);
    for (const sgn of [-1, 1]) {
        const cordGeo = makeTaperedTube([
            [drawCordCenter[0], drawCordCenter[1], drawCordCenter[2] - 0.006 * S],
            [drawCordCenter[0] + sgn * 0.018 * S, drawCordCenter[1] - 0.032 * S, drawCordCenter[2] + 0.010 * S],
            [drawCordCenter[0] + sgn * 0.026 * S, drawCordCenter[1] - 0.062 * S, drawCordCenter[2] + 0.006 * S]
        ], [0.006 * S, 0.005 * S, 0.0045 * S], 8, 6);
        trunk.torsoPivot.add(makeMesh(`drawstring_${sgn > 0 ? 'l' : 'r'}`, cordGeo, matShoe, false));
        cordGeo.dispose();
    }

    const chestCenterPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.001 * S);
    const placketGeo = makeRoundedBox(0.044 * S, 0.135 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const placket = makeMesh('polo_placket', placketGeo, matTrim);
    placket.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.78), chestCenterPos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(placket);
    placketGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const btnGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.009 * S, 8);
        const btn = makeMesh(`polo_button_${i + 1}`, btnGeo, matMetal, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(0, trunk.toUpperTorsoY(L.torsoH * (0.83 - i * 0.075)), chestCenterPos[2] + 0.006 * S);
        trunk.upperTorsoHost.add(btn);
        btnGeo.dispose();
    }

    mountSurfaceDecal('decal_chest_crest', poloMesh, decalCrestMat, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.078 * S, 0.115 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });
    if (gearTier < 3) {
        mountSurfaceDecal('decal_back_number', poloMesh, decalBackNumMat, [0.16 * S, 0.16 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.065 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
        });
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
        const ang = (0.16 + (i / 14) * 1.68) * Math.PI;
        collarPts.push([Math.sin(ang) * 0.078 * S, trunk.toUpperTorsoY(L.torsoH - 0.008 * S) + Math.cos(ang) * -0.010 * S, Math.cos(ang) * 0.074 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 8, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('polo_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([[0, -0.003 * S], [0.020 * S, -0.002 * S], [0.022 * S, 0.002 * S], [0, 0.003 * S]], 10);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blush.rotation.x = Math.PI * 0.5;
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'ponytail', matHair, { hasAhoge: true, claspMat: matTrim });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'visor_cap' || headgearStyle === 'sweatband') {
        const bandPts = [];
        const bandSegs = 22;
        for (let i = 0; i <= bandSegs; i++) {
            const az = -180 + (i / bandSegs) * 360;
            const el = 23 + Math.cos((az * Math.PI) / 180) * 3.5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.011 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, headgearStyle === 'sweatband' ? 0.022 * S : 0.018 * S, 28, 8, {
            closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(headgearStyle === 'visor_cap' ? 'tennis_visor_band' : 'athletic_sweatband', bandGeo, headgearStyle === 'visor_cap' ? matJersey : matTrim)));
        bandGeo.dispose();

        const frontBandPt = evalVinylHeadPoint(L.headH, 0, 26.5, 0.024 * S);
        const pipGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const pipMesh = makeMesh('headgear_accent_pip', pipGeo, matAccentGlow, false);
        pipMesh.position.set(frontBandPt[0], frontBandPt[1] + L.headH * 0.46, frontBandPt[2]);
        trunk.headPivot.add(pipMesh);
        pipGeo.dispose();

        if (headgearStyle === 'visor_cap') {
            const brimW = 0.245 * S;
            const brimLen = 0.145 * S;
            const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(brimW, brimLen, 0.014 * S, 3.6 / Math.max(0.05, brimW), 0.9 / Math.max(0.05, brimLen), { oval: 0.78 }), 0.10);
            const brimMesh = markNamedPart(makeMesh('tennis_visor_brim', brimGeo, matTrim));
            const brimAnchor = evalVinylHeadPoint(L.headH, 0, 22, 0.008 * S);
            brimMesh.position.set(0, brimAnchor[1] + L.headH * 0.46 - 0.008 * S, brimAnchor[2] + brimLen * 0.40);
            brimMesh.rotation.set(Math.PI * 0.5 + 0.18, 0, 0);
            trunk.headPivot.add(brimMesh);
            brimGeo.dispose();
        } else {
            const stripePts = [];
            for (let i = 0; i <= bandSegs; i++) {
                const az = -180 + (i / bandSegs) * 360;
                const el = 23 + Math.cos((az * Math.PI) / 180) * 3.5;
                const pt = evalVinylHeadPoint(L.headH, az, el, 0.021 * S);
                stripePts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
            }
            const stripeGeo = makeTaperedTube(stripePts, 0.0065 * S, 26, 6, { closed: true, profile: 'strap', aspect: 1.2, normalHint: [0, 1, 0] });
            trunk.headPivot.add(makeMesh('sweatband_stripe', stripeGeo, matJersey, false));
            stripeGeo.dispose();
        }
    }

    const rArmTop = 0.055 * S;
    const rArmJoint = 0.045 * S;
    const rArmEnd = 0.039 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: rArmTop, rJoint: rArmJoint, rEnd: rArmEnd,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.64, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`polo_sleeve_${side}`, sleeveGeo, matJersey)));
        sleeveGeo.dispose();

        const sleeveTrimGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.66, clearance: 0.019 * S, flareTop: 0.006 * S, flareBot: 0.008 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_trim_${side}`, sleeveTrimGeo, matTrim, false));
        sleeveTrimGeo.dispose();

        if (gearTier >= 2) {
            const wbGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.64, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh(`wristband_${side}`, wbGeo, matTrim)));
            wbGeo.dispose();
        }

        if (side === 'l') {
            const watchBezelGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.018 * S, 0.006 * S, 2, 2.6);
            const watchBezel = makeMesh('smartwatch_bezel_l', watchBezelGeo, matRubber);
            watchBezel.position.set(rArmEnd + 0.010 * S, -L.lowerArmLen * 0.56, 0.010 * S);
            watchBezel.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(watchBezel);
            watchBezelGeo.dispose();

            const watchFaceGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.008 * S, 0.003 * S, 2, 2.4);
            const watchFace = makeMesh('smartwatch_face_l', watchFaceGeo, matAccentGlow, false);
            watchFace.position.set(rArmEnd + 0.016 * S, -L.lowerArmLen * 0.56, 0.012 * S);
            watchFace.rotation.y = Math.PI * 0.42;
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

    const rLegTop = 0.068 * S;
    const rLegJoint = 0.055 * S;
    const rLegEnd = 0.046 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: rLegTop, rJoint: rLegJoint, rEnd: rLegEnd,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shortsCuffGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.58, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.015 * S });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`shorts_leg_${side}`, shortsCuffGeo, matShorts)));
        shortsCuffGeo.dispose();

        const shortsStripeGeo = makeRoundedBox(0.012 * S, L.upperLegLen * 0.52, 0.022 * S, 0.004 * S, 2, 2.4);
        const shortsStripe = makeMesh(`shorts_stripe_${side}`, shortsStripeGeo, matTrim, false);
        shortsStripe.position.set(sgn * (rLegTop + 0.017 * S), -L.upperLegLen * 0.30, 0);
        leg.upperAttachFrame.add(shortsStripe);
        shortsStripeGeo.dispose();

        const sockGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.88, clearance: 0.010 * S, flareTop: 0.005 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`crew_sock_${side}`, sockGeo, matShoe)));
        sockGeo.dispose();

        const sockStripeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.46, yEndFrac: 0.53, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        leg.lowerAttachFrame.add(makeMesh(`sock_stripe_${side}`, sockStripeGeo, matTrim, false));
        sockStripeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        const bootYBase = footPivot ? 0 : -L.lowerLegLen;
        buildStylizedBoot(side, bootHost, { leather: matShoe, sole: matRubber, hardware: matMetal, trim: matTrim }, {
            leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, isFootPivot: Boolean(footPivot), hasToeCap: true, hasBuckle: false
        });

        const heelPipGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const heelPip = makeMesh(`shoe_heel_pip_${side}`, heelPipGeo, matAccentGlow, false);
        heelPip.position.set(0, bootYBase + 0.024 * S, -0.068 * S);
        bootHost.add(heelPip);
        heelPipGeo.dispose();

        const laceGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.048 * S, 0.004 * S, 2, 2.4);
        const laceMesh = makeMesh(`shoe_lace_bar_${side}`, laceGeo, matTrim, false);
        laceMesh.position.set(0, bootYBase + 0.054 * S, 0.052 * S);
        laceMesh.rotation.x = 0.28;
        bootHost.add(laceMesh);
        laceGeo.dispose();
    }

    if (gearTier >= 2) {
        const clipPos = torsoSpec.evalOuterSurfaceAt(0.045 * S, -Math.PI * 0.46, 0.008 * S);
        const clipGeo = makeRoundedBox(0.036 * S, 0.064 * S, 0.044 * S, 0.008 * S, 2, 2.5);
        const ballClip = markNamedPart(makeMesh('hip_ball_clip_r', clipGeo, matMetal));
        ballClip.position.set(clipPos[0] - 0.006 * S, clipPos[1], clipPos[2]);
        trunk.torsoPivot.add(ballClip);
        clipGeo.dispose();

        const ballGeo = makeLatheProfile([
            [0, -L.rBall], [L.rBall * 0.58, -L.rBall * 0.82], [L.rBall * 0.94, -L.rBall * 0.34],
            [L.rBall, 0], [L.rBall * 0.94, L.rBall * 0.34], [L.rBall * 0.58, L.rBall * 0.82], [0, L.rBall]
        ], 14);
        const hipBall = markNamedPart(makeMesh('hip_tennis_ball', ballGeo, matBall));
        hipBall.position.set(clipPos[0] - L.rBall * 0.72, clipPos[1] - 0.006 * S, clipPos[2]);
        trunk.torsoPivot.add(hipBall);
        ballGeo.dispose();

        const seamPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            seamPts.push([
                Math.cos(a) * L.rBall * 0.98,
                Math.sin(a * 2) * L.rBall * 0.32,
                Math.sin(a) * L.rBall * 0.98
            ]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.0038 * S, 20, 6, { closed: true });
        const ballSeam = makeMesh('hip_ball_seam', seamGeo, matShoe, false);
        ballSeam.position.copy(hipBall.position);
        trunk.torsoPivot.add(ballSeam);
        seamGeo.dispose();

        const towelPos = torsoSpec.evalOuterSurfaceAt(0.048 * S, Math.PI * 0.52, 0.002 * S);
        const towelGeo = makeSubdividedSheet(0.092 * S, 0.195 * S, 0.016 * S, {
            segX: 6, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.08, curveZ: 0.018 * S, pleatAmp: 0.007 * S, pleatCount: 2, centered: false
        });
        const hipTowel = markNamedPart(makeMesh('court_towel_l', towelGeo, matShoe));
        hipTowel.position.set(towelPos[0] + 0.004 * S, towelPos[1] + 0.012 * S, towelPos[2]);
        hipTowel.rotation.set(0.06, Math.PI * 0.5, 0.10);
        trunk.torsoPivot.add(hipTowel);
        towelGeo.dispose();
    }

    if (gearTier >= 3) {
        const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -Math.PI * 0.34, 0.004 * S);
        const strapEnd = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.42, 0.004 * S);
        const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh('racket_sling_strap', strapGeo, matRubber)));
        strapGeo.dispose();

        const bagBackZ = -(L.torsoD * 0.5 + 0.058 * S);
        const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.36 * S, 0.115 * S, 0.034 * S, 2, 2.5, 0.86), 0.10);
        const slingBag = markNamedPart(makeMesh('back_racket_sling', bagGeo, matBag));
        slingBag.position.set(-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.54), bagBackZ);
        slingBag.rotation.z = -0.18;
        trunk.upperTorsoHost.add(slingBag);
        bagGeo.dispose();

        const pocketGeo = makeRoundedBox(0.145 * S, 0.155 * S, 0.042 * S, 0.018 * S, 2, 2.4);
        const slingPocket = makeMesh('sling_outer_pocket', pocketGeo, matTrim);
        slingPocket.position.set(-0.032 * S, trunk.toUpperTorsoY(L.torsoH * 0.42), bagBackZ - 0.048 * S);
        slingPocket.rotation.z = -0.18;
        trunk.upperTorsoHost.add(slingPocket);
        pocketGeo.dispose();

        mountSurfaceDecal('decal_bag_crest', slingPocket, decalCrestMat, [0.074 * S, 0.074 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
        });

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.095 * S], [0.022 * S, 0.125 * S], [0.016 * S, 0.135 * S], [0, 0.135 * S]
        ], 12);
        const bottle = makeMesh('sling_water_bottle', bottleGeo, matAccentGlow);
        bottle.position.set(0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.34), bagBackZ - 0.008 * S);
        bottle.rotation.z = -0.18;
        trunk.upperTorsoHost.add(bottle);
        bottleGeo.dispose();

        const capGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.008 * S, 2, 2.4);
        const bottleCap = makeMesh('sling_bottle_cap', capGeo, matRubber, false);
        bottleCap.position.set(0.112 * S, trunk.toUpperTorsoY(L.torsoH * 0.34) + 0.138 * S, bagBackZ - 0.008 * S);
        bottleCap.rotation.z = -0.18;
        trunk.upperTorsoHost.add(bottleCap);
        capGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.085 * S, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_tennis_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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