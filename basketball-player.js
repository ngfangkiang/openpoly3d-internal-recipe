// Asset: basketball_player | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'basketball_player',
    name: 'Basketball Player',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'basketball', 'athlete', 'sports', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_bulls', options: ['crimson_bulls', 'royal_court', 'emerald_street'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.88, max: 1.18, step: 0.06 },
        headgearStyle: { type: 'select', group: 'structure', default: 'headband', options: ['headband', 'none', 'sweat_cap'] },
        hasShootingSleeve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Forward', values: { colorway: 'crimson_bulls', accentColor: '', buildWidth: 1.02, headgearStyle: 'headband', hasShootingSleeve: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Point Guard', values: { colorway: 'royal_court', accentColor: '', buildWidth: 0.88, headgearStyle: 'none', hasShootingSleeve: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Center Giant', values: { colorway: 'crimson_bulls', accentColor: '', buildWidth: 1.18, headgearStyle: 'headband', hasShootingSleeve: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Neon Streetball', values: { colorway: 'emerald_street', accentColor: '#00E5FF', buildWidth: 1.02, headgearStyle: 'sweat_cap', hasShootingSleeve: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Street Captain', values: { colorway: 'royal_court', accentColor: '#FF9E2C', buildWidth: 0.94, headgearStyle: 'sweat_cap', hasShootingSleeve: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['basketball_hoop_stand', 'pro_basketball_prop', 'gym_locker_bench', 'court_scoreboard_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_bulls', 'royal_court', 'emerald_street'], 'crimson_bulls');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.02);
    const headgearStyle = pick(options.headgearStyle, ['headband', 'none', 'sweat_cap'], 'headband');
    const hasShootingSleeve = options.hasShootingSleeve !== undefined ? Boolean(options.hasShootingSleeve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasShootingSleeve, nightMode, scale: S });

    const PALETTES = {
        crimson_bulls: {
            jersey: '#C93B4B', shorts: '#B83242', trim: '#FFF6E5', sleeve: '#2A2F38',
            sneaker: '#F2F4F8', sole: '#2E333B', metal: '#D4A24C', skin: '#E6AE8C',
            hair: '#262A34', neon: '#FF9E2C', team: 'HOOPS', num: '23', player: 'STRIKER'
        },
        royal_court: {
            jersey: '#2F6FD6', shorts: '#255BB5', trim: '#FFD25A', sleeve: '#1F2633',
            sneaker: '#EEF5FB', sole: '#28303D', metal: '#B8C4D0', skin: '#F4C6A8',
            hair: '#3B2820', neon: '#00E5FF', team: 'METRO', num: '07', player: 'ACE'
        },
        emerald_street: {
            jersey: '#2E8555', shorts: '#246B44', trim: '#FFF6E5', sleeve: '#222831',
            sneaker: '#E9EEF2', sole: '#262C34', metal: '#D4A24C', skin: '#C98E6B',
            hair: '#232732', neon: '#00E5FF', team: 'COURT', num: '11', player: 'DRIFT'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_bulls;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.69 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeck: 0.056 * S,
        rEye: 0.066 * 0.42 * S,
        rUpperArm: 0.056 * S,
        rElbow: 0.047 * S,
        rWrist: 0.041 * S,
        rUpperLeg: 0.068 * S,
        rKnee: 0.056 * S,
        rAnkle: 0.047 * S
    });

    const matSkin = makeMat('mat_bball_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_bball_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matJersey = makeMat('mat_bball_jersey', 'cloth_accent', { color: pal.jersey, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_bball_shorts', 'primary_surface', { color: pal.shorts, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_bball_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSleeve = makeMat('mat_bball_sleeve', 'secondary_trim', { color: pal.sleeve, roughness: 0.66, metalness: 0.03, microKind: 'rubber' });
    const matSneaker = makeMat('mat_bball_sneaker', 'primary_surface', { color: pal.sneaker, roughness: 0.36, metalness: 0.06, microKind: 'leather' });
    const matSole = makeMat('mat_bball_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matHardware = makeMat('mat_bball_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_bball_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matNeon = makeMat('mat_bball_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.12,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.18, nightEmissive: neonHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matJerseyFrontDecal = makeCanvasDecal('mat_jersey_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 72px sans-serif';
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#1B1F27';
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeText(pal.team, w * 0.5, h * 0.26, w * 0.84);
        ctx.fillText(pal.team, w * 0.5, h * 0.26, w * 0.84);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.18, h * 0.37, w * 0.64, h * 0.028);
        ctx.font = '900 208px sans-serif';
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#1B1F27';
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeText(pal.num, w * 0.5, h * 0.68, w * 0.80);
        ctx.fillText(pal.num, w * 0.5, h * 0.68, w * 0.80);
    }, { size: 512, roughness: 0.74, metalness: 0.02, transparent: true });

    const matJerseyBackDecal = makeCanvasDecal('mat_jersey_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 62px sans-serif';
        ctx.lineWidth = 9;
        ctx.strokeStyle = '#1B1F27';
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeText(pal.player, w * 0.5, h * 0.22, w * 0.86);
        ctx.fillText(pal.player, w * 0.5, h * 0.22, w * 0.86);
        ctx.font = '900 232px sans-serif';
        ctx.lineWidth = 15;
        ctx.strokeStyle = '#1B1F27';
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeText(pal.num, w * 0.5, h * 0.63, w * 0.82);
        ctx.fillText(pal.num, w * 0.5, h * 0.63, w * 0.82);
    }, { size: 512, roughness: 0.74, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_bulls;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_bball_skin) matByName.mat_bball_skin.color.set(p.skin);
        if (matByName.mat_bball_jersey) matByName.mat_bball_jersey.color.set(p.jersey);
        if (matByName.mat_bball_shorts) matByName.mat_bball_shorts.color.set(p.shorts);
        if (matByName.mat_bball_trim) matByName.mat_bball_trim.color.set(p.trim);
        if (matByName.mat_bball_sleeve) matByName.mat_bball_sleeve.color.set(p.sleeve);
        if (matByName.mat_bball_sneaker) matByName.mat_bball_sneaker.color.set(p.sneaker);
        if (matByName.mat_bball_sole) matByName.mat_bball_sole.color.set(p.sole);
        if (matByName.mat_bball_hardware) matByName.mat_bball_hardware.color.set(p.metal);
        if (matByName.mat_bball_hair) matByName.mat_bball_hair.color.set(p.hair);
        if (matByName.mat_bball_neon) {
            matByName.mat_bball_neon.color.set(nHex);
            setDayEmissive(matByName.mat_bball_neon, nHex, 0.18);
            setNightEmissive(matByName.mat_bball_neon, nHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rUpperLeg * 1.35);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matShorts);
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const jerseyGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.016 * S });
    const jerseyMesh = markNamedPart(makeMesh('char_jersey', jerseyGeo, matJersey));
    trunk.torsoPivot.add(jerseyMesh);
    jerseyGeo.dispose();

    const hemTrimGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, 0.056 * S, { isTrimBand: true, thickness: 0.009 * S });
    trunk.torsoPivot.add(makeMesh('jersey_hem_trim', hemTrimGeo, matTrim));
    hemTrimGeo.dispose();

    const waistGeo = makeConformedGarmentShell(torsoSpec, 0.0, 0.068 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shorts_waistband', waistGeo, matTrim)));
    waistGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stripePts = [];
        for (let i = 0; i <= 5; i++) {
            const y = (0.075 + (i / 5) * 0.30) * S;
            stripePts.push(torsoSpec.evalOuterSurfaceAt(y, sgn * Math.PI * 0.5, 0.002 * S));
        }
        const stripeGeo = makeTaperedTube(stripePts, 0.012 * S, 10, 6, { profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1] });
        trunk.torsoPivot.add(makeMesh(`jersey_side_stripe_${side}`, stripeGeo, matTrim));
        stripeGeo.dispose();

        const dsOrigin = torsoSpec.evalOuterSurfaceAt(0.036 * S, sgn * 0.14, 0.003 * S);
        const dsPts = [
            dsOrigin,
            [dsOrigin[0] + sgn * 0.012 * S, dsOrigin[1] - 0.042 * S, dsOrigin[2] + 0.010 * S],
            [dsOrigin[0] + sgn * 0.018 * S, dsOrigin[1] - 0.085 * S, dsOrigin[2] + 0.006 * S]
        ];
        const dsGeo = makeTaperedTube(dsPts, 0.0045 * S, 8, 6);
        trunk.torsoPivot.add(makeMesh(`shorts_drawstring_${side}`, dsGeo, matTrim, false));
        dsGeo.dispose();

        const aglet = makeMesh(`shorts_aglet_${side}`, new THREE.CylinderGeometry(0.0052 * S, 0.0048 * S, 0.016 * S, 8), matHardware, false);
        aglet.position.set(dsPts[2][0], dsPts[2][1] - 0.006 * S, dsPts[2][2]);
        trunk.torsoPivot.add(aglet);
    }

    const backYokePts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = Math.PI - 0.65 + (i / 8) * 1.30;
        backYokePts.push(torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, ang, 0.002 * S));
    }
    const backYokeGeo = makeTaperedTube(backYokePts, 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.55 });
    trunk.torsoPivot.add(makeMesh('back_yoke_trim', backYokeGeo, matTrim));
    backYokeGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.89, Math.PI, 0.004 * S);
    const backBadgeGeo = makeRoundedBox(0.048 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.5);
    const backBadge = makeMesh('back_league_badge', backBadgeGeo, matHardware, false);
    backBadge.position.set(badgePos[0], badgePos[1], badgePos[2]);
    trunk.torsoPivot.add(backBadge);
    backBadgeGeo.dispose();

    mountSurfaceDecal('jersey_front_decal', jerseyMesh, matJerseyFrontDecal, [0.18 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.025 * S], parent: trunk.torsoPivot
    });
    mountSurfaceDecal('jersey_back_decal', jerseyMesh, matJerseyBackDecal, [0.185 * S, 0.215 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.018 * S], parent: trunk.torsoPivot
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    const rCollar = L.rNeck * 1.48;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const vDip = Math.cos(a) > 0 ? Math.pow(Math.cos(a), 2) * 0.036 * S : 0;
        collarPts.push([Math.sin(a) * rCollar, trunk.toUpperTorsoY(L.torsoH * 0.94) - vDip, Math.cos(a) * (rCollar * 1.06)]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.012 * S, 20, 8, { closed: true, profile: 'strap', aspect: 0.65 });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('jersey_collar_ring', collarGeo, matTrim)));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: colorway === 'royal_court' ? '#2F6FD6' : '#3B2820',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.6);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'vinyl_button' : 'vinyl_button',
        mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: false,
        underHelmet: headgearStyle === 'sweat_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'headband') {
        const bandPts = [];
        for (let i = 0; i < 20; i++) {
            const az = (i / 20) * 360 - 180;
            const el = 24 - Math.cos((az * Math.PI) / 180) * 4;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
            bandPts.push([p[0], p[1] + L.headH * 0.46, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.021 * S, 28, 8, { closed: true, profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('athletic_headband', bandGeo, matTrim)));
        bandGeo.dispose();

        const emblemPt = evalVinylHeadPoint(L.headH, 16, 21, 0.025 * S);
        const bezelGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.4);
        const bezelMesh = makeMesh('headband_emblem_bezel', bezelGeo, matHardware, false);
        bezelMesh.position.set(emblemPt[0], emblemPt[1] + L.headH * 0.46, emblemPt[2]);
        bezelMesh.rotation.set(0, 0.26, 0);
        trunk.headPivot.add(bezelMesh);
        bezelGeo.dispose();

        const coreGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const coreMesh = makeMesh('headband_emblem_core', coreGeo, matNeon, false);
        coreMesh.position.set(emblemPt[0] + 0.001 * S, emblemPt[1] + L.headH * 0.46, emblemPt[2] + 0.002 * S);
        coreMesh.rotation.set(0, 0.26, 0);
        trunk.headPivot.add(coreMesh);
        coreGeo.dispose();
    } else if (headgearStyle === 'sweat_cap') {
        const capGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.07, sideExpand: 1.05, backExpand: 1.06,
            bottomCutRatio: 0.22, wallThick: 0.016 * S
        });
        const capMesh = markNamedPart(makeMesh('street_cap_dome', capGeo, matJersey));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.145 * S, 0.015 * S, 2.2 / (0.24 * S), 0.35 / (0.145 * S), { oval: 0.82 }), 0.10);
        const brimMesh = makeMesh('street_cap_brim', brimGeo, matTrim);
        brimMesh.rotation.set(Math.PI * 0.5 + 0.14, 0, 0);
        brimMesh.position.set(0, L.headH * 0.46 + 0.088 * S, L.headRz * 1.06);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const btnPt = evalVinylHeadPoint(L.headH, 0, 88, 0.024 * S);
        const btnMesh = makeMesh('street_cap_button', new THREE.SphereGeometry(0.014 * S, 10, 8), matHardware, false);
        btnMesh.position.set(btnPt[0], btnPt[1] + L.headH * 0.46, btnPt[2]);
        trunk.headPivot.add(btnMesh);

        const snapPt = evalVinylHeadPoint(L.headH, 180, 14, 0.018 * S);
        const snapGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const snapMesh = makeMesh('street_cap_snapback', snapGeo, matSleeve, false);
        snapMesh.position.set(snapPt[0], snapPt[1] + L.headH * 0.46, snapPt[2]);
        trunk.headPivot.add(snapMesh);
        snapGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rUpperArm, rJoint: L.rElbow, rEnd: L.rWrist,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armholeGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.22,
            clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`jersey_armhole_trim_${side}`, armholeGeo, matTrim));
        armholeGeo.dispose();

        if (hasShootingSleeve && side === 'r') {
            const sleeveUpGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.96,
                clearance: 0.009 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.upperAttachFrame.add(markNamedPart(makeMesh('shooting_sleeve_upper_r', sleeveUpGeo, matSleeve)));
            sleeveUpGeo.dispose();

            const sleeveLoGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.88,
                clearance: 0.009 * S, flareTop: 0.004 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('shooting_sleeve_lower_r', sleeveLoGeo, matSleeve)));
            sleeveLoGeo.dispose();

            const padGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.0, yEndFrac: 0.24,
                clearance: 0.015 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(makeMesh('shooting_elbow_pad_r', padGeo, matJersey));
            padGeo.dispose();

            const cuffGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.82, yEndFrac: 0.92,
                clearance: 0.013 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh('shooting_sleeve_cuff_r', cuffGeo, matNeon));
            cuffGeo.dispose();
        } else if (side === 'l') {
            const wristGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.64, yEndFrac: 0.90,
                clearance: 0.014 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('wrist_sweatband_l', wristGeo, matTrim)));
            wristGeo.dispose();

            const bicepGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.56, yEndFrac: 0.72,
                clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.upperAttachFrame.add(makeMesh('bicep_band_l', bicepGeo, matJersey));
            bicepGeo.dispose();
        } else {
            const loopGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.90,
                clearance: 0.012 * S, flareTop: 0.003 * S, flareBot: 0.003 * S
            });
            arm.lowerAttachFrame.add(makeMesh('wrist_band_r', loopGeo, matNeon));
            loopGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool', 'pickup'] : ['shield', 'weapon_melee', 'tool', 'pickup'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rUpperLeg, rJoint: L.rKnee, rEnd: L.rAnkle,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shortLegGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.84,
            clearance: 0.022 * S, flareTop: 0.008 * S, flareBot: 0.024 * S
        });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`shorts_leg_${side}`, shortLegGeo, matShorts)));
        shortLegGeo.dispose();

        const shortHemGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.74, yEndFrac: 0.86,
            clearance: 0.027 * S, flareTop: 0.018 * S, flareBot: 0.026 * S
        });
        leg.upperAttachFrame.add(makeMesh(`shorts_hem_${side}`, shortHemGeo, matTrim));
        shortHemGeo.dispose();

        if (hasShootingSleeve && side === 'l') {
            const kneeGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.0, yEndFrac: 0.30,
                clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
            });
            leg.lowerAttachFrame.add(markNamedPart(makeMesh('knee_pad_sleeve_l', kneeGeo, matSleeve)));
            kneeGeo.dispose();
        }

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.38, yEndFrac: 0.88,
            clearance: 0.008 * S, flareTop: 0.004 * S, flareBot: 0.003 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`crew_sock_${side}`, sockGeo, matTrim));
        sockGeo.dispose();

        const sockStripeGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.42, yEndFrac: 0.52,
            clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`crew_sock_stripe_${side}`, sockStripeGeo, matJersey));
        sockStripeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSneaker, sole: matSole, hardware: matHardware, trim: matJersey
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });

        if (bootRes && bootRes.group) {
            const airPodGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, 2.5);
            const airPod = makeMesh(`sneaker_airpod_${side}`, airPodGeo, matNeon, false);
            airPod.position.set(sgn * 0.048 * S, L.soleH * 0.56, -0.022 * S);
            bootRes.group.add(airPod);
            airPodGeo.dispose();

            const tongueGeo = makeRoundedBox(0.064 * S, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.4);
            const tongue = makeMesh(`sneaker_tongue_${side}`, tongueGeo, matJersey, false);
            tongue.position.set(0, L.soleH + 0.072 * S, 0.056 * S);
            tongue.rotation.set(-0.22, 0, 0);
            bootRes.group.add(tongue);
            tongueGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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