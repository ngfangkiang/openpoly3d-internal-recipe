// Asset: football_player | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'football_player',
    name: 'Vinyl Football Striker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'football', 'soccer', 'sports', 'athlete', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_striker', options: ['crimson_striker', 'royal_united', 'emerald_athletic', 'night_allstar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'spiky_hero', options: ['spiky_hero', 'headband_crop', 'ponytail'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Striker', values: { colorway: 'crimson_striker', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'spiky_hero', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Youth Winger', values: { colorway: 'emerald_athletic', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'headband_crop', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pro Goalkeeper', values: { colorway: 'royal_united', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'spiky_hero', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Floodlight All-Star', values: { colorway: 'night_allstar', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'headband_crop', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Team Captain', values: { colorway: 'royal_united', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'ponytail', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classic_soccer_ball', 'stadium_goal_net', 'football_corner_flag', 'team_dugout_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_striker', 'royal_united', 'emerald_athletic', 'night_allstar'], 'crimson_striker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['spiky_hero', 'headband_crop', 'ponytail'], 'spiky_hero');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_striker: { jersey: '#C93B4B', shorts: '#F4F6FA', sock: '#C93B4B', trim: '#FFD166', cleat: '#2E333B', skin: '#F4C6A8', hair: '#2E231E', glow: '#FF9E2C', eye: '#3B6FD6' },
        royal_united: { jersey: '#2F6FD6', shorts: '#1E2A44', sock: '#2F6FD6', trim: '#F4F6FA', cleat: '#232832', skin: '#F2C1A0', hair: '#3B2820', glow: '#00E5FF', eye: '#2F6FD6' },
        emerald_athletic: { jersey: '#2E8B57', shorts: '#F5F7FA', sock: '#246B43', trim: '#E6B84C', cleat: '#2B313B', skin: '#E9B794', hair: '#262A34', glow: '#3FB950', eye: '#2E8B57' },
        night_allstar: { jersey: '#252D3D', shorts: '#1B212E', sock: '#252D3D', trim: '#00E5FF', cleat: '#1C222C', skin: '#F0C0A0', hair: '#222630', glow: '#00E5FF', eye: '#00C8E6' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_striker;
    const glowHex = resolveHex(accentColor, pal.glow);
    const trimHex = resolveHex(accentColor, pal.trim);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.042 * S
    });

    const matSkin = makeMat('mat_player_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matJersey = makeMat('mat_player_jersey', 'cloth_accent', { color: pal.jersey, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_player_shorts', 'secondary_trim', { color: pal.shorts, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matSock = makeMat('mat_player_sock', 'primary_surface', { color: pal.sock, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_player_trim', 'cloth_accent', { color: trimHex, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matWhite = makeMat('mat_player_white', 'secondary_trim', { color: '#F4F6FA', roughness: 0.76, metalness: 0.02 });
    const matCleat = makeMat('mat_player_cleat', 'secondary_trim', { color: pal.cleat, roughness: 0.38, metalness: 0.08, microKind: 'leather' });
    const matSole = makeMat('mat_player_sole', 'stone_mineral', { color: '#262B33', roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matMetal = makeMat('mat_player_metal', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_player_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_player_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_player_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    const jerseyFrontDecal = makeCanvasDecal('decal_jersey_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = trimHex;
        ctx.fillRect(w * 0.08, h * 0.44, w * 0.84, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('10', w * 0.5, h * 0.72, w * 0.70);
        // Club crest shield on left chest (viewer right -> +X)
        ctx.save();
        ctx.translate(w * 0.74, h * 0.24);
        ctx.beginPath();
        ctx.moveTo(0, -48);
        ctx.lineTo(42, -32);
        ctx.lineTo(34, 24);
        ctx.lineTo(0, 52);
        ctx.lineTo(-34, 24);
        ctx.lineTo(-42, -32);
        ctx.closePath();
        ctx.fillStyle = '#1E2636';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = trimHex;
        ctx.stroke();
        ctx.fillStyle = trimHex;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, { size: 512, roughness: 0.74, alphaTest: 0.35, transparent: true });

    const jerseyBackDecal = makeCanvasDecal('decal_jersey_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STRIKER', w * 0.5, h * 0.20, w * 0.82);
        ctx.fillStyle = trimHex;
        ctx.fillRect(w * 0.16, h * 0.30, w * 0.68, h * 0.03);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 230px sans-serif';
        ctx.fillText('10', w * 0.5, h * 0.64, w * 0.78);
    }, { size: 512, roughness: 0.74, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_striker;
        const g = rHex(applied.accentColor, p.glow);
        const t = rHex(applied.accentColor, p.trim);
        if (matByName.mat_player_jersey) matByName.mat_player_jersey.color.set(p.jersey);
        if (matByName.mat_player_shorts) matByName.mat_player_shorts.color.set(p.shorts);
        if (matByName.mat_player_sock) matByName.mat_player_sock.color.set(p.sock);
        if (matByName.mat_player_trim) matByName.mat_player_trim.color.set(t);
        if (matByName.mat_player_cleat) matByName.mat_player_cleat.color.set(p.cleat);
        if (matByName.mat_player_glow) {
            matByName.mat_player_glow.color.set(g);
            setDayEmissive(matByName.mat_player_glow, g, 0.18);
            setNightEmissive(matByName.mat_player_glow, g, 1.30);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Athletic Shorts
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_shorts', pelvisGeo, matShorts));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const waistBandGeo = makeRoundedBox(pelvisW + 0.014 * S, 0.038 * S, pelvisD + 0.014 * S, 0.014 * S, 2, 2.4, 1.0);
    const waistBand = makeMesh('shorts_waistband', waistBandGeo, matTrim);
    waistBand.position.set(0, 0.088 * S, 0);
    trunk.hipsPivot.add(waistBand);
    waistBandGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringGeo = makeRoundedBox(0.010 * S, 0.055 * S, 0.010 * S, 0.004 * S, 2, 2.2);
        const stringMesh = makeMesh(`shorts_drawstring_${tag}`, stringGeo, matWhite);
        stringMesh.position.set(sgn * 0.014 * S, 0.062 * S, pelvisD * 0.5 + 0.008 * S);
        stringMesh.rotation.z = sgn * 0.14;
        trunk.hipsPivot.add(stringMesh);
        stringGeo.dispose();

        const sideStripeGeo = makeRoundedBox(0.012 * S, 0.105 * S, 0.032 * S, 0.004 * S, 2, 2.2);
        const sideStripe = makeMesh(`shorts_side_stripe_${tag}`, sideStripeGeo, matTrim);
        sideStripe.position.set(sgn * (pelvisW * 0.5 + 0.003 * S), 0.024 * S, 0);
        trunk.hipsPivot.add(sideStripe);
        sideStripeGeo.dispose();
    }

    // Asymmetric tucked sideline towel at right hip (-X)
    const towelGeo = makeRoundedBox(0.032 * S, 0.115 * S, 0.072 * S, 0.012 * S, 2, 2.3, 1.12);
    const towelMesh = markNamedPart(makeMesh('hip_sideline_towel_r', towelGeo, matWhite));
    towelMesh.position.set(-(pelvisW * 0.5 + 0.010 * S), 0.012 * S, -0.025 * S);
    towelMesh.rotation.set(0.08, 0.12, -0.14);
    trunk.hipsPivot.add(towelMesh);
    towelGeo.dispose();

    // Base Torso & Jersey Shell
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jerseyGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.96, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.016 * S });
    const jerseyMesh = markNamedPart(makeMesh('char_jersey', jerseyGeo, matJersey));
    trunk.torsoPivot.add(jerseyMesh);
    jerseyGeo.dispose();

    const hemTrimGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, 0.062 * S, { overOuterGarment: true, thickness: 0.008 * S });
    trunk.torsoPivot.add(makeMesh('jersey_hem_trim', hemTrimGeo, matTrim));
    hemTrimGeo.dispose();

    mountSurfaceDecal('jersey_front_decal', jerseyMesh, jerseyFrontDecal, [0.22 * S * buildWidth, 0.24 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.025 * S], parent: trunk.torsoPivot
    });
    mountSurfaceDecal('jersey_back_decal', jerseyMesh, jerseyBackDecal, [0.23 * S * buildWidth, 0.25 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.030 * S], parent: trunk.torsoPivot
    });

    // Neck Column & Sculpted Athletic Collar (closed watertight lathe ring)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0.0],
        [0.086 * S, -0.004 * S],
        [0.088 * S, 0.026 * S],
        [0.064 * S, 0.030 * S],
        [0.060 * S, 0.0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('jersey_collar_ring', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarVGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.2);
    const collarV = makeMesh('jersey_vneck_tab', collarVGeo, matWhite);
    collarV.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), L.torsoD * 0.44);
    collarV.rotation.x = 0.22;
    trunk.upperTorsoHost.add(collarV);
    collarVGeo.dispose();

    // Head, Eyes, Blush, Facial Features & Hairstyle
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const resolvedHairStyle = headgearStyle === 'headband_crop' ? 'short_crop' : headgearStyle;
    const hair = buildStylizedHairstyle(L.headH, resolvedHairStyle, matHair, {
        hasAhoge: headgearStyle === 'spiky_hero',
        claspMat: matTrim
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'headband_crop') {
        const rBand = L.headRx * 1.035;
        const bandGeo = makeLatheProfile([
            [rBand - 0.012 * S, -0.022 * S],
            [rBand + 0.010 * S, -0.020 * S],
            [rBand + 0.012 * S, 0.020 * S],
            [rBand - 0.012 * S, 0.022 * S],
            [rBand - 0.012 * S, -0.022 * S]
        ], 24, [1.0, 1.0, (L.headRz / L.headRx) * 1.02]);
        const bandMesh = markNamedPart(makeMesh('athletic_headband', bandGeo, matTrim));
        bandMesh.position.set(0, L.headH * 0.62, 0);
        bandMesh.rotation.x = -0.14;
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, -150, 20, 0.016 * S);
        const knotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.010 * S, 2, 2.4);
        const knotMesh = makeMesh('headband_knot', knotGeo, matTrim);
        knotMesh.position.set(knotPt[0], L.headH * 0.46 + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tailGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.010 * S, 0.004 * S, 2, 2.2, 1.18);
            const tailMesh = makeMesh(`headband_tail_${idx}`, tailGeo, matGlow);
            tailMesh.position.set(knotPt[0] + sgn * 0.014 * S, L.headH * 0.46 + knotPt[1] - 0.052 * S, knotPt[2] - 0.018 * S);
            tailMesh.rotation.set(0.32, sgn * 0.18, sgn * 0.22);
            trunk.headPivot.add(tailMesh);
            tailGeo.dispose();
        }
    }

    // Arms, Jersey Sleeves, Captain Armband, Wristbands, Keeper Pads & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(`jersey_sleeve_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        }), matJersey));

        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_stripe_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.72, yEndFrac: 0.88, clearance: 0.021 * S, flareTop: 0.004 * S, flareBot: 0.006 * S
        }), matTrim));

        if (side === 'l') {
            arm.lowerAttachFrame.add(makeMesh('wrist_sweatband_l', makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            }), matGlow));
            if (pauldronsTier >= 2) {
                arm.upperAttachFrame.add(markNamedPart(makeMesh('captain_armband_l', makeConformedLimbCuff(arm, {
                    segment: 'upper', yStartFrac: 0.44, yEndFrac: 0.70, clearance: 0.024 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
                }), matGlow)));
            }
        } else {
            arm.lowerAttachFrame.add(makeMesh('wrist_tape_r', makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.76, yEndFrac: 0.94, clearance: 0.012 * S, flareTop: 0.002 * S, flareBot: 0.002 * S
            }), matWhite));
        }

        const handMat = pauldronsTier >= 3 ? matWhite : matSkin;
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, handMat, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.13 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.022 * S, 2.6 / pW, 1.4 / (0.125 * S), { oval: 0.76 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`keeper_pad_${side}`, pGeo, matCleat));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.2);
            const pTrim = makeMesh(`keeper_pad_stripe_${side}`, pTrimGeo, matGlow);
            pTrim.position.set(sgn * (pW * 0.36), 0.034 * S, 0);
            pTrim.rotation.z = -sgn * 0.38;
            pPivot.add(pTrim);
            pTrimGeo.dispose();
        }
    }

    // Legs, Shorts Legs, High Football Socks, Shin Guards & Football Cleats
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.upperAttachFrame.add(makeMesh(`shorts_leg_${side}`, makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.64, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.016 * S
        }), matShorts));

        leg.lowerAttachFrame.add(makeMesh(`football_sock_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matSock));

        leg.lowerAttachFrame.add(makeMesh(`sock_stripe_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.28, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        }), matWhite));

        if (pauldronsTier >= 2) {
            const sgGeo = makeCurvedPatch(0.088 * S, 0.145 * S, 0.014 * S, 6.5 / S, 1.2 / S, { oval: 0.68 });
            const sgMesh = markNamedPart(makeMesh(`shin_guard_${side}`, sgGeo, matTrim));
            sgMesh.position.set(0, -L.lowerLegLen * 0.48, 0.068 * S);
            leg.lowerAttachFrame.add(sgMesh);
            sgGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, { leather: matCleat, sole: matSole, hardware: matGlow }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false
        });

        const footBaseY = footPivot ? 0 : -L.lowerLegLen;
        const tongueGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.068 * S, 0.010 * S, 2, 2.2);
        const tongueMesh = makeMesh(`cleat_tongue_${side}`, tongueGeo, matGlow);
        tongueMesh.position.set(0, footBaseY + 0.022 * S, 0.062 * S);
        tongueMesh.rotation.x = 0.34;
        bootHost.add(tongueMesh);
        tongueGeo.dispose();

        const heelGeo = makeRoundedBox(0.086 * S, 0.044 * S, 0.048 * S, 0.012 * S, 2, 2.2);
        const heelMesh = makeMesh(`cleat_heel_counter_${side}`, heelGeo, matTrim);
        heelMesh.position.set(0, footBaseY + 0.012 * S, -0.042 * S);
        bootHost.add(heelMesh);
        heelGeo.dispose();
    }

    // Standard & Role Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.015 * S, 0.055 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_football_player_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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