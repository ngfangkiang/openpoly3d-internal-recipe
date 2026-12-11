// Asset: lifeguard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi beach lifeguard with sun visor / straw hat, whistle, rescue radio, first-aid pouch & torpedo buoy.
export const meta = {
    id: 'lifeguard',
    name: 'Beach Lifeguard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'lifeguard', 'beach', 'rescue', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baywatch_red', options: ['baywatch_red', 'coast_orange', 'aqua_patrol'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        gearTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sun_visor', options: ['sun_visor', 'straw_hat', 'none'] },
        hasRescueBuoy: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Baywatch Patrol',
            values: { colorway: 'baywatch_red', accentColor: '', buildWidth: 1.04, gearTier: 2, headgearStyle: 'sun_visor', hasRescueBuoy: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Off-Duty Swimmer',
            values: { colorway: 'baywatch_red', accentColor: '', buildWidth: 0.90, gearTier: 1, headgearStyle: 'none', hasRescueBuoy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Chief Surf Rescuer',
            values: { colorway: 'coast_orange', accentColor: '', buildWidth: 1.20, gearTier: 3, headgearStyle: 'straw_hat', hasRescueBuoy: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Surf Watch',
            values: { colorway: 'aqua_patrol', accentColor: '#00E5FF', buildWidth: 1.04, gearTier: 3, headgearStyle: 'sun_visor', hasRescueBuoy: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pier Spotter',
            values: { colorway: 'coast_orange', accentColor: '#FF9E2C', buildWidth: 0.96, gearTier: 2, headgearStyle: 'straw_hat', hasRescueBuoy: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rescue_torpedo_buoy', 'lifeguard_watchtower', 'beach_rescue_jet_ski', 'first_aid_medkit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baywatch_red', 'coast_orange', 'aqua_patrol'], 'baywatch_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const gearTier = clampInt(options.gearTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sun_visor', 'straw_hat', 'none'], 'sun_visor');
    const hasRescueBuoy = options.hasRescueBuoy !== undefined ? Boolean(options.hasRescueBuoy) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, gearTier, headgearStyle, hasRescueBuoy, nightMode, scale: S });

    const PALETTES = {
        baywatch_red: {
            suit: '#D6333B', shorts: '#B8252E', trim: '#F6F2E9', accent: '#F5B82E', buoy: '#E63B32',
            skin: '#E9B58F', hair: '#C99648', straw: '#DFC086', metal: '#C2CDD8', dark: '#2A303A',
            iris: '#2B7AC4', beacon: '#FF9E2C'
        },
        coast_orange: {
            suit: '#E66A24', shorts: '#284978', trim: '#FFF6E5', accent: '#FFD23F', buoy: '#F05A24',
            skin: '#E2AC84', hair: '#3B2820', straw: '#D9B675', metal: '#D4A24C', dark: '#232933',
            iris: '#3B8C5A', beacon: '#FF9E2C'
        },
        aqua_patrol: {
            suit: '#1E8AA8', shorts: '#1A365D', trim: '#EEF5FB', accent: '#FF6B4A', buoy: '#FF4B3E',
            skin: '#F2C1A0', hair: '#262A34', straw: '#E2C894', metal: '#B8C4D0', dark: '#1E242E',
            iris: '#00B8D4', beacon: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.baywatch_red;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.042 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matSuit = makeMat('mat_char_suit', 'cloth_accent', { color: pal.suit, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matShorts = makeMat('mat_char_shorts', 'primary_surface', { color: pal.shorts, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_char_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.03, microKind: 'cloth' });
    const matAccent = makeMat('mat_char_accent', 'cloth_accent', { color: pal.accent, roughness: 0.64, metalness: 0.04, microKind: 'cloth' });
    const matBuoy = makeMat('mat_char_buoy', 'primary_surface', { color: pal.buoy, roughness: 0.32, metalness: 0.06, clearcoat: 0.30, clearcoatRoughness: 0.24 });
    const matStraw = makeMat('mat_char_straw', 'wood_natural', { color: pal.straw, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matDark = makeMat('mat_char_dark', 'secondary_trim', { color: pal.dark, roughness: 0.74, metalness: 0.05, microKind: 'rubber' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_char_glass', 'glass_clear', { color: '#1B2D3E', roughness: 0.10, metalness: 0.42, transparent: true, opacity: 0.84, depthWrite: false });
    const matBeacon = makeMat('mat_char_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22, nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalChest = makeCanvasDecal('decal_lifeguard_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.38;
        const armW = w * 0.12;
        const armL = w * 0.36;
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUARD', cx, h * 0.78, w * 0.88);
    }, { size: 256, roughness: 0.78, alphaTest: 0.35 });

    const decalBack = makeCanvasDecal('decal_lifeguard_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        ctx.fillStyle = '#FFF8EC';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIFEGUARD', cx, h * 0.24, w * 0.90);
        const cy = h * 0.62;
        const armW = w * 0.13;
        const armL = w * 0.38;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);
    }, { size: 256, roughness: 0.78, alphaTest: 0.35 });

    const decalBadge = makeCanvasDecal('decal_rescue_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D6333B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF8EC';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(w * 0.42, h * 0.24, w * 0.16, h * 0.52);
        ctx.fillRect(w * 0.24, h * 0.42, w * 0.52, h * 0.16);
    }, { size: 128, roughness: 0.65, clipCircle: true, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baywatch_red;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_char_suit) matByName.mat_char_suit.color.set(p.suit);
        if (matByName.mat_char_shorts) matByName.mat_char_shorts.color.set(p.shorts);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_accent) matByName.mat_char_accent.color.set(p.accent);
        if (matByName.mat_char_buoy) matByName.mat_char_buoy.color.set(p.buoy);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_straw) matByName.mat_char_straw.color.set(p.straw);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_dark) matByName.mat_char_dark.color.set(p.dark);
        if (matByName.mat_char_beacon) {
            matByName.mat_char_beacon.color.set(b);
            setDayEmissive(matByName.mat_char_beacon, b, 0.22);
            setNightEmissive(matByName.mat_char_beacon, b, 1.45);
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

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tankGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.012 * S });
    const tankMesh = markNamedPart(makeMesh('char_tank_top', tankGeo, matSuit));
    trunk.torsoPivot.add(tankMesh);
    tankGeo.dispose();

    mountSurfaceDecal('decal_chest_guard', tankMesh, decalChest, [0.16 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.03 * S]
    });
    mountSurfaceDecal('decal_back_guard', tankMesh, decalBack, [0.18 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.04 * S]
    });

    const waistGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, 0.095 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waistband', waistGeo, matTrim)));
    waistGeo.dispose();

    const drawKnotPos = torsoSpec.evalOuterSurfaceAt(0.056 * S, 0, 0.004 * S);
    const drawKnotGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const drawKnot = makeMesh('waist_drawstring_knot', drawKnotGeo, matTrim);
    drawKnot.position.set(drawKnotPos[0], drawKnotPos[1], drawKnotPos[2]);
    trunk.torsoPivot.add(drawKnot);
    drawKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cordPts = [
            [drawKnotPos[0] + sgn * 0.008 * S, drawKnotPos[1] - 0.006 * S, drawKnotPos[2] + 0.002 * S],
            [drawKnotPos[0] + sgn * 0.022 * S, drawKnotPos[1] - 0.038 * S, drawKnotPos[2] + 0.006 * S],
            [drawKnotPos[0] + sgn * 0.028 * S, drawKnotPos[1] - 0.070 * S, drawKnotPos[2] + 0.004 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, [0.0055 * S, 0.005 * S, 0.0045 * S], 8, 6);
        trunk.torsoPivot.add(makeMesh(`waist_drawstring_${sgn > 0 ? 'l' : 'r'}`, cordGeo, matTrim));
        cordGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const whistleHostY = trunk.toUpperTorsoY(0);
    const chestTopFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const neckCollarY = L.torsoH + 0.005 * S;
    const lanyardPts = [
        [0, neckCollarY, -0.066 * S],
        [0.068 * S, neckCollarY - 0.008 * S, 0.012 * S],
        [0.034 * S, L.torsoH * 0.84, chestTopFront[2] + 0.004 * S],
        [0.004 * S, L.torsoH * 0.69, chestTopFront[2] + 0.008 * S],
        [-0.034 * S, L.torsoH * 0.84, chestTopFront[2] + 0.004 * S],
        [-0.068 * S, neckCollarY - 0.008 * S, 0.012 * S],
        [0, neckCollarY, -0.066 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0065 * S, 24, 6, { profile: 'strap', aspect: 0.45 });
    const lanyardMesh = markNamedPart(makeMesh('whistle_lanyard', lanyardGeo, matAccent));
    lanyardMesh.position.set(0, whistleHostY, 0);
    trunk.upperTorsoHost.add(lanyardMesh);
    lanyardGeo.dispose();

    const whistleGroup = makeGroup('lifeguard_whistle_grp');
    whistleGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.67), chestTopFront[2] + 0.014 * S);
    whistleGroup.rotation.set(0.18, 0, -0.14);
    trunk.upperTorsoHost.add(whistleGroup);

    const wChamberGeo = makeLatheProfile([
        [0, -0.016 * S], [0.014 * S, -0.015 * S], [0.017 * S, 0], [0.014 * S, 0.015 * S], [0, 0.016 * S]
    ], 12);
    const wChamber = markNamedPart(makeMesh('whistle_chamber', wChamberGeo, matMetal));
    wChamber.rotation.z = Math.PI * 0.5;
    whistleGroup.add(wChamber);
    wChamberGeo.dispose();

    const wMouthGeo = makeRoundedBox(0.016 * S, 0.018 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    const wMouth = makeMesh('whistle_mouthpiece', wMouthGeo, matMetal);
    wMouth.position.set(0, 0.016 * S, 0.006 * S);
    whistleGroup.add(wMouth);
    wMouthGeo.dispose();

    const wRingGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 6, 12);
    const wRing = makeMesh('whistle_ring', wRingGeo, matMetal, false);
    wRing.position.set(0, 0.026 * S, -0.002 * S);
    whistleGroup.add(wRing);
    wRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeLatheProfile([
            [0, -0.003 * S], [0.024 * S, -0.002 * S], [0.026 * S, 0.001 * S], [0, 0.003 * S]
        ], 12, [1.25, 0.72, 1.0]);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.0015 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, {
        hasAhoge: headgearStyle !== 'straw_hat', underHelmet: headgearStyle === 'straw_hat'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const buildSunglassesOnHead = (elevDeg, normalOff, tiltX) => {
        const sgGroup = makeGroup('sunglasses_grp');
        const anchor = evalVinylHeadPoint(L.headH, 0, elevDeg, normalOff);
        sgGroup.position.set(anchor[0], L.headH * 0.46 + anchor[1], anchor[2]);
        sgGroup.rotation.set(tiltX, 0, 0);
        trunk.headPivot.add(sgGroup);

        const bridgeGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        sgGroup.add(markNamedPart(makeMesh('sunglasses_bridge', bridgeGeo, matDark)));
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const frameGeo = makeRoundedBox(0.088 * S, 0.052 * S, 0.018 * S, 0.012 * S, 2, 2.4);
            const frameMesh = makeMesh(`sunglasses_frame_${sgn > 0 ? 'l' : 'r'}`, frameGeo, matDark);
            frameMesh.position.set(sgn * 0.058 * S, 0, -0.006 * S);
            frameMesh.rotation.y = -sgn * 0.22;
            sgGroup.add(frameMesh);
            frameGeo.dispose();

            const lensGeo = makeRoundedBox(0.072 * S, 0.038 * S, 0.012 * S, 0.008 * S, 2, 2.4);
            const lensMesh = makeMesh(`sunglasses_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lensMesh.position.set(sgn * 0.058 * S, 0, -0.001 * S);
            lensMesh.rotation.y = -sgn * 0.22;
            sgGroup.add(lensMesh);
            lensGeo.dispose();

            const templePts = [
                [sgn * 0.098 * S, 0.008 * S, -0.016 * S],
                [sgn * 0.132 * S, 0.006 * S, -0.088 * S],
                [sgn * 0.124 * S, -0.012 * S, -0.155 * S]
            ];
            const templeGeo = makeTaperedTube(templePts, [0.008 * S, 0.007 * S, 0.006 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
            sgGroup.add(makeMesh(`sunglasses_temple_${sgn > 0 ? 'l' : 'r'}`, templeGeo, matDark));
            templeGeo.dispose();
        }
    };

    if (headgearStyle === 'sun_visor') {
        const visorGroup = makeGroup('sun_visor_grp');
        visorGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorGroup);

        const bandPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -170 + (340 * i) / 18;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 23, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 28, 8, { profile: 'strap', aspect: 0.42, closed: true });
        const bandMesh = markNamedPart(makeMesh('visor_headband', bandGeo, matSuit));
        visorGroup.add(bandMesh);
        bandGeo.dispose();

        const brimAnchor = evalVinylHeadPoint(L.headH, 0, 21, 0.020 * S);
        const brimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.29 * S, 0.145 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.29 * S), 0.35 / Math.max(0.05, 0.145 * S), { oval: 0.78 }), 0.10);
        const brimMesh = markNamedPart(makeMesh('visor_brim', brimGeo, matSuit));
        brimMesh.rotation.set(-Math.PI * 0.44, 0, 0);
        brimMesh.position.set(0, brimAnchor[1] - 0.006 * S, brimAnchor[2] + 0.068 * S);
        visorGroup.add(brimMesh);
        brimGeo.dispose();

        const badgeGeo = makeLatheProfile([
            [0, -0.004 * S], [0.024 * S, -0.003 * S], [0.025 * S, 0.003 * S], [0, 0.004 * S]
        ], 14);
        const badgeMesh = makeMesh('visor_front_badge', badgeGeo, matTrim);
        badgeMesh.rotation.x = Math.PI * 0.5;
        badgeMesh.position.set(0, brimAnchor[1] + 0.008 * S, brimAnchor[2] + 0.010 * S);
        visorGroup.add(badgeMesh);
        badgeGeo.dispose();

        mountSurfaceDecal('decal_visor_badge', badgeMesh, decalBadge, [0.042 * S, 0.042 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        buildSunglassesOnHead(34, 0.036 * S, -0.32);
    } else if (headgearStyle === 'straw_hat') {
        const hatGroup = makeGroup('straw_hat_grp');
        hatGroup.position.set(0, L.headH * 0.46 + 0.115 * S, -0.008 * S);
        hatGroup.rotation.set(-0.08, 0, 0.055);
        trunk.headPivot.add(hatGroup);

        const hatProfile = [
            [0, 0.175 * S], [0.085 * S, 0.172 * S], [0.165 * S, 0.155 * S],
            [0.210 * S, 0.095 * S], [0.228 * S, 0.022 * S], [0.295 * S, 0.002 * S],
            [0.375 * S, -0.018 * S], [0.392 * S, -0.028 * S], [0.372 * S, -0.040 * S],
            [0.275 * S, -0.020 * S], [0.212 * S, -0.006 * S], [0.195 * S, 0.080 * S],
            [0, 0.140 * S]
        ];
        const hatGeo = makeLatheProfile(hatProfile, 24, [1.04, 1.0, 1.0]);
        hatGroup.add(markNamedPart(makeMesh('lifeguard_straw_hat', hatGeo, matStraw)));
        hatGeo.dispose();

        const ribbonGeo = makeLatheProfile([
            [0.212 * S, 0.022 * S], [0.226 * S, 0.022 * S], [0.222 * S, 0.068 * S], [0.208 * S, 0.068 * S]
        ], 24, [1.04, 1.0, 1.0]);
        hatGroup.add(markNamedPart(makeMesh('straw_hat_band', ribbonGeo, matSuit)));
        ribbonGeo.dispose();

        const patchGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.014 * S, 0.008 * S, 2, 2.4);
        const patchMesh = makeMesh('straw_hat_patch', patchGeo, matTrim);
        patchMesh.position.set(0, 0.086 * S, 0.210 * S);
        patchMesh.rotation.x = -0.18;
        hatGroup.add(patchMesh);
        patchGeo.dispose();

        mountSurfaceDecal('decal_hat_badge', patchMesh, decalBadge, [0.036 * S, 0.036 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        for (const sgn of [-1, 1]) {
            const cordPts = [
                [sgn * 0.205 * S, 0.010 * S, 0.015 * S],
                [sgn * 0.165 * S, -0.145 * S, 0.085 * S],
                [sgn * 0.024 * S, -0.255 * S, 0.135 * S]
            ];
            const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 10, 6);
            hatGroup.add(makeMesh(`hat_chin_cord_${sgn > 0 ? 'l' : 'r'}`, cordGeo, matSuit));
            cordGeo.dispose();
        }
        const toggleGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5);
        const toggleMesh = makeMesh('hat_cord_toggle', toggleGeo, matDark);
        toggleMesh.position.set(0, -0.258 * S, 0.138 * S);
        hatGroup.add(toggleMesh);
        toggleGeo.dispose();
    } else {
        buildSunglassesOnHead(38, 0.030 * S, -0.40);
    }

    if (gearTier >= 2) {
        const slingGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.34, L.torsoH * 0.94, 0.02 * S],
            [-L.torsoW * 0.44, 0.08 * S, -0.02 * S],
            { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.040 * S, strapThick: 0.010 * S }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('rescue_sling_strap', slingGeo, matAccent)));
        slingGeo.dispose();

        const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, Math.PI * 0.34, 0.018 * S);
        const pouchGroup = makeGroup('hip_medpack_grp');
        pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
        pouchGroup.rotation.set(0, Math.PI * 0.34, 0);
        trunk.torsoPivot.add(pouchGroup);

        const pouchGeo = makeRoundedBox(0.115 * S, 0.082 * S, 0.056 * S, 0.016 * S, 2, 2.4);
        pouchGroup.add(markNamedPart(makeMesh('hip_medpack_body', pouchGeo, matSuit)));
        pouchGeo.dispose();

        const zipGeo = makeRoundedBox(0.118 * S, 0.012 * S, 0.058 * S, 0.004 * S, 2, 2.4);
        const zipMesh = makeMesh('hip_medpack_zip', zipGeo, matDark);
        zipMesh.position.set(0, 0.026 * S, 0);
        pouchGroup.add(zipMesh);
        zipGeo.dispose();

        const crossV = makeMesh('hip_medpack_cross_v', makeRoundedBox(0.014 * S, 0.040 * S, 0.008 * S, 0.003 * S, 1, 2.2), matTrim, false);
        crossV.position.set(0, -0.006 * S, 0.030 * S);
        pouchGroup.add(crossV);

        const crossH = makeMesh('hip_medpack_cross_h', makeRoundedBox(0.040 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.2), matTrim, false);
        crossH.position.set(0, -0.006 * S, 0.030 * S);
        pouchGroup.add(crossH);

        const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, -Math.PI * 0.24, 0.016 * S);
        const radioGroup = makeGroup('shoulder_radio_grp');
        radioGroup.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
        radioGroup.rotation.set(0.08, -Math.PI * 0.22, 0.08);
        trunk.upperTorsoHost.add(radioGroup);

        const radioBodyGeo = makeRoundedBox(0.052 * S, 0.086 * S, 0.032 * S, 0.009 * S, 2, 2.4);
        radioGroup.add(markNamedPart(makeMesh('rescue_radio_body', radioBodyGeo, matDark)));
        radioBodyGeo.dispose();

        const radioGrillGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.2);
        const radioGrill = makeMesh('rescue_radio_speaker', radioGrillGeo, matMetal, false);
        radioGrill.position.set(0, -0.014 * S, 0.016 * S);
        radioGroup.add(radioGrill);
        radioGrillGeo.dispose();

        const radioLedGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.5);
        const radioLed = makeMesh('rescue_radio_beacon', radioLedGeo, matBeacon, false);
        radioLed.position.set(0.012 * S, 0.026 * S, 0.016 * S);
        radioGroup.add(radioLed);
        radioLedGeo.dispose();

        const antPts = [[-0.014 * S, 0.036 * S, 0], [-0.018 * S, 0.115 * S, -0.008 * S]];
        const antGeo = makeTaperedTube(antPts, [0.0055 * S, 0.0032 * S], 8, 6);
        radioGroup.add(makeMesh('rescue_radio_antenna', antGeo, matDark));
        antGeo.dispose();
    }

    if (hasRescueBuoy) {
        const buoyGroup = makeGroup('rescue_buoy_grp');
        buoyGroup.position.set(-0.02 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.072 * S));
        buoyGroup.rotation.set(0.06, 0, 0.62);
        trunk.upperTorsoHost.add(buoyGroup);

        const buoyProfile = [
            [0, -0.34 * S], [0.028 * S, -0.32 * S], [0.056 * S, -0.24 * S],
            [0.070 * S, -0.10 * S], [0.074 * S, 0], [0.070 * S, 0.10 * S],
            [0.056 * S, 0.24 * S], [0.028 * S, 0.32 * S], [0, 0.34 * S]
        ];
        const buoyGeo = makeLatheProfile(buoyProfile, 18, [1.22, 1.0, 0.68]);
        buoyGroup.add(markNamedPart(makeMesh('torpedo_rescue_buoy', buoyGeo, matBuoy)));
        buoyGeo.dispose();

        for (const sgn of [-1, 1]) {
            const handlePts = [
                [sgn * 0.070 * S, -0.13 * S, 0],
                [sgn * 0.104 * S, -0.10 * S, 0],
                [sgn * 0.104 * S, 0.10 * S, 0],
                [sgn * 0.070 * S, 0.13 * S, 0]
            ];
            const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 12, 8);
            buoyGroup.add(makeMesh(`buoy_grip_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBuoy));
            handleGeo.dispose();
        }

        const stripeGeo = makeLatheProfile([
            [0.071 * S, -0.036 * S], [0.077 * S, -0.036 * S], [0.077 * S, 0.036 * S], [0.071 * S, 0.036 * S]
        ], 18, [1.22, 1.0, 0.68]);
        buoyGroup.add(makeMesh('buoy_reflective_band', stripeGeo, matTrim));
        stripeGeo.dispose();

        const mountBracketGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.058 * S, 0.014 * S, 2, 2.4);
        const mountBracket = makeMesh('buoy_mount_bracket', mountBracketGeo, matDark);
        mountBracket.position.set(0, 0, 0.048 * S);
        buoyGroup.add(mountBracket);
        mountBracketGeo.dispose();

        const buoyStrobeGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.008 * S, 2, 2.5);
        const buoyStrobe = makeMesh('buoy_night_strobe', buoyStrobeGeo, matBeacon, false);
        buoyStrobe.position.set(0, 0.21 * S, -0.044 * S);
        buoyGroup.add(buoyStrobe);
        buoyStrobeGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_band_${side}`, sleeveGeo, matSuit));
        sleeveGeo.dispose();

        if (side === 'l') {
            const watchBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.66, yEndFrac: 0.86, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(markNamedPart(makeMesh('dive_watch_strap', watchBandGeo, matDark)));
            watchBandGeo.dispose();

            const watchFaceGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.016 * S, 0.008 * S, 2, 2.5);
            const watchFace = makeMesh('dive_watch_bezel', watchFaceGeo, matDark);
            watchFace.position.set(0.048 * S, -L.lowerArmLen * 0.76, 0.008 * S);
            arm.lowerAttachFrame.add(watchFace);
            watchFaceGeo.dispose();

            const watchDialGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.2);
            const watchDial = makeMesh('dive_watch_dial', watchDialGeo, matBeacon, false);
            watchDial.position.set(0.053 * S, -L.lowerArmLen * 0.76, 0.008 * S);
            arm.lowerAttachFrame.add(watchDial);
            watchDialGeo.dispose();
        } else {
            const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.66, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.004 * S });
            arm.lowerAttachFrame.add(makeMesh('wristband_r', cuffGeo, matAccent));
            cuffGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (gearTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.125 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`rescue_shoulder_pad_${side}`, pGeo, matAccent));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.054 * S, 0.014 * S, 0.028 * S, 0.005 * S, 2, 2.4);
            const pTrim = makeMesh(`rescue_shoulder_reflector_${side}`, pTrimGeo, matTrim, false);
            pTrim.position.set(sgn * (pW * 0.38), 0.034 * S, 0);
            pTrim.rotation.z = -sgn * 0.42;
            pPivot.add(pTrim);
            pTrimGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shortLegGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.74, clearance: 0.016 * S, flareTop: 0.008 * S, flareBot: 0.016 * S });
        leg.upperAttachFrame.add(markNamedPart(makeMesh(`boardshorts_leg_${side}`, shortLegGeo, matShorts)));
        shortLegGeo.dispose();

        const sideStripeGeo = makeRoundedBox(0.012 * S, L.upperLegLen * 0.62, 0.024 * S, 0.004 * S, 1, 2.2);
        const sideStripe = makeMesh(`boardshorts_stripe_${side}`, sideStripeGeo, matTrim, false);
        sideStripe.position.set(sgn * (0.078 * S), -L.upperLegLen * 0.38, 0);
        leg.upperAttachFrame.add(sideStripe);
        sideStripeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matDark, sole: matTrim, hardware: matAccent
        }, { leg, soleH: L.soleH, bootH: 0.115 * S, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: gearTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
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