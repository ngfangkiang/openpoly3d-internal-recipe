// Asset: urban_mannequin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Urban Streetwear Mannequin with Articulated BJD Joint Rings & Techwear Layering
// Unified Skeleton (lite_11 / standard_15), Facial Morphs, Conformed Headgear & Back Harness

export const meta = {
    id: 'urban_mannequin',
    name: 'Urban Mannequin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'urban', 'mannequin', 'streetwear', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_ivory', options: ['concrete_ivory', 'midnight_tech', 'street_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'beanie', options: ['none', 'beanie', 'visor_helm', 'hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Concrete Streetwear',
            values: { colorway: 'concrete_ivory', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'beanie', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Studio',
            values: { colorway: 'concrete_ivory', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Techwear',
            values: { colorway: 'street_cobalt', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'visor_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Neon',
            values: { colorway: 'midnight_tech', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'visor_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Runner',
            values: { colorway: 'street_cobalt', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['urban_display_pedestal', 'streetwear_backpack', 'graffiti_spray_can', 'boutique_clothing_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        makeHelmetShell, makeHelmetVisor, makeHoodShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_ivory', 'midnight_tech', 'street_cobalt'], 'concrete_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['none', 'beanie', 'visor_helm', 'hood'], 'beanie');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        concrete_ivory: {
            shell: '#EDE7DC', jacket: '#3D444E', trim: '#252930', metal: '#D4A24C',
            hair: '#2B303A', headgear: '#C93B4B', sole: '#2E333B', accent: '#FF9E2C', blush: '#F09A8E'
        },
        midnight_tech: {
            shell: '#434B57', jacket: '#222730', trim: '#171A21', metal: '#B8C4D0',
            hair: '#242934', headgear: '#2B3342', sole: '#1E222A', accent: '#00E5FF', blush: '#D48787'
        },
        street_cobalt: {
            shell: '#E8E4DC', jacket: '#2F6FD6', trim: '#282E38', metal: '#C8D2DC',
            hair: '#322925', headgear: '#232833', sole: '#2B3038', accent: '#FF9E2C', blush: '#F29B91'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.concrete_ivory;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matShell = makeMat('mat_mannequin_shell', 'organic_skin', { color: pal.shell, roughness: 0.42, metalness: 0.04 });
    const matBlush = makeMat('mat_mannequin_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matJacket = makeMat('mat_urban_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matHeadgear = makeMat('mat_urban_headgear', 'cloth_accent', { color: pal.headgear, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_urban_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_bjd_hardware', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_mannequin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_urban_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matVisor = makeMat('mat_urban_visor', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matAccent = makeMat('mat_urban_led', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matChestBadgeDecal = makeCanvasDecal('decal_urban_chest_tag', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = Math.max(4, w * 0.04);
        ctx2d.strokeRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('URB-01', w * 0.5, h * 0.40, w * 0.76);
        ctx2d.fillStyle = accentHex;
        ctx2d.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx2d.fillText('MODEL // V1', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

    const matBackPlateDecal = makeCanvasDecal('decal_urban_back_serial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.10);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('URBAN MANNEQUIN', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx2d.fillText('SERIES // 01-METRO', w * 0.5, h * 0.66, w * 0.80);
        for (let i = 0; i < 14; i++) {
            const bw = (i % 3 === 0 ? 0.032 : 0.016) * w;
            ctx2d.fillRect(w * (0.14 + i * 0.052), h * 0.78, bw, h * 0.12);
        }
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_ivory;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_mannequin_shell) matByName.mat_mannequin_shell.color.set(p.shell);
        if (matByName.mat_mannequin_blush) matByName.mat_mannequin_blush.color.set(p.blush);
        if (matByName.mat_urban_jacket) matByName.mat_urban_jacket.color.set(p.jacket);
        if (matByName.mat_urban_headgear) matByName.mat_urban_headgear.color.set(p.headgear);
        if (matByName.mat_urban_trim) matByName.mat_urban_trim.color.set(p.trim);
        if (matByName.mat_bjd_hardware) matByName.mat_bjd_hardware.color.set(p.metal);
        if (matByName.mat_mannequin_hair) matByName.mat_mannequin_hair.color.set(p.hair);
        if (matByName.mat_urban_sole) matByName.mat_urban_sole.color.set(p.sole);
        if (matByName.mat_urban_led) {
            matByName.mat_urban_led.color.set(aHex);
            setDayEmissive(matByName.mat_urban_led, aHex, 0.22);
            setNightEmissive(matByName.mat_urban_led, aHex, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const waistRingPts = [];
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        waistRingPts.push(torsoSpec.evalSurfaceAt(0.012 * S, ang, 0.005 * S));
    }
    const waistRingGeo = makeTaperedTube(waistRingPts, 0.009 * S, 24, 8, { closed: true, profile: 'round' });
    trunk.torsoPivot.add(makeMesh('waist_seam_ring', waistRingGeo, matMetal));
    waistRingGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShell));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const beltLedGeo = makeRoundedBox(0.040 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    const beltLed = makeMesh('belt_led_strip', beltLedGeo, matAccent, false);
    beltLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(beltLed);
    beltLedGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.004 * S);
    const badgePlateGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const badgePlate = makeMesh('chest_badge_plate', badgePlateGeo, matTrim);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.y = 0.42;
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('chest_badge_decal', badgePlate, matChestBadgeDecal, [0.060 * S, 0.030 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const slingStart = [L.torsoW * 0.40, L.torsoH * 0.90, 0];
    const slingEnd = [-L.torsoW * 0.44, 0.11 * S, 0];
    const slingGeo = makeTorsoConformedStrap(torsoSpec, slingStart, slingEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('sling_strap', slingGeo, matTrim)));
    slingGeo.dispose();

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.14 * S, -1.18, 0.018 * S);
    const pouchBodyGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.098 * S, 0.014 * S, 2, 2.4);
    const pouchBody = markNamedPart(makeMesh('sling_pouch_body', pouchBodyGeo, matTrim));
    pouchBody.position.set(pouchAnchor[0], pouchAnchor[1], pouchAnchor[2]);
    pouchBody.rotation.y = -0.25;
    trunk.torsoPivot.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.074 * S, 0.042 * S, 0.104 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('sling_pouch_flap', pouchFlapGeo, matJacket);
    pouchFlap.position.set(0, 0.030 * S, 0);
    pouchBody.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.024 * S, 0.004 * S, 1, 2.2);
    const pouchClasp = makeMesh('sling_pouch_clasp', pouchClaspGeo, matMetal);
    pouchClasp.position.set(-0.036 * S, 0.014 * S, 0);
    pouchBody.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.008 * S);
    const backPlateW = L.torsoW * 0.56;
    const backPlateH = L.torsoH * 0.44;
    const backPlateD = 0.034 * S;
    const backPlateGeo = makeRecessedPanel(backPlateW, backPlateH, backPlateD, 0.018 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matTrim));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + backPlateD * 0.38));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('back_serial_decal', backPlate, matBackPlateDecal, [backPlateW * 0.76, backPlateH * 0.76], {
        face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 16);
        const dRing = makeMesh(`back_ring_${side}`, dRingGeo, matMetal);
        dRing.position.set(sgn * (backPlateW * 0.42), -backPlateH * 0.32, -backPlateD * 0.46);
        backPlate.add(dRing);
        dRingGeo.dispose();

        const bStrapGeo = makeRoundedBox(0.024 * S, backPlateH * 0.92, 0.012 * S, 0.003 * S, 1, 2.2);
        const bStrap = makeMesh(`back_strap_${side}`, bStrapGeo, matJacket);
        bStrap.position.set(sgn * (backPlateW * 0.46), 0, 0.006 * S);
        backPlate.add(bStrap);
        bStrapGeo.dispose();
    }

    const collarPts = [];
    const rCollar = 0.078 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, 0, Math.cos(a) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 24, 10, { closed: true, profile: 'round' });
    const collarMesh = markNamedPart(makeMesh('neck_collar', collarGeo, matJacket));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.010 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matShell);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckRingGeo = new THREE.TorusGeometry(0.060 * S, 0.007 * S, 8, 18);
    const neckRing = makeMesh('neck_joint_ring', neckRingGeo, matMetal);
    neckRing.rotation.x = Math.PI * 0.5;
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.020 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matShell));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: accentHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.shell, skinMat: matShell
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.012 * S, 0.006 * S, 1, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matShell }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'none',
        hasAhoge: headgearStyle === 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'beanie') {
        const beanieGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.09,
            frontCutRatio: 0.28, sideCutRatio: 0.16, backCutRatio: -0.08, wallThick: 0.016 * S
        });
        const beanieMesh = markNamedPart(makeMesh('urban_beanie', beanieGeo, matHeadgear));
        beanieMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(beanieMesh);
        beanieGeo.dispose();

        const brimPts = [];
        for (let i = 0; i < 20; i++) {
            const az = (i / 20) * 360 - 180;
            const elev = 18 + Math.cos((az * Math.PI) / 180) * 10;
            brimPts.push(evalVinylHeadPoint(L.headH, az, elev, 0.020 * S));
        }
        const brimGeo = makeTaperedTube(brimPts, 0.016 * S, 28, 10, { closed: true, profile: 'round' });
        const brimMesh = makeMesh('beanie_cuff_brim', brimGeo, matHeadgear);
        brimMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 46, 26, 0.032 * S);
        const pinGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
        const pinMesh = makeMesh('beanie_tag_pin', pinGeo, matMetal);
        pinMesh.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        pinMesh.rotation.y = 0.72;
        trunk.headPivot.add(pinMesh);
        pinGeo.dispose();
    } else if (headgearStyle === 'visor_helm') {
        const helmCfg = {
            style: 'open_face',
            crownExpand: 1.13,
            sideExpand: 1.11,
            backExpand: 1.12,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 58,
            faceTopElevDeg: 28,
            faceBotElevDeg: -38
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('urban_helm', helmGeo, matHeadgear));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', visorBotElevDeg: -14
        });
        const visorMesh = markNamedPart(makeMesh('urban_helm_visor', visorGeo, matVisor, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const ledStripPt = evalVinylHeadPoint(L.headH, 0, 42, 0.040 * S);
        const helmLedGeo = makeRoundedBox(0.080 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.2);
        const helmLed = makeMesh('helm_brow_led', helmLedGeo, matAccent, false);
        helmLed.position.set(ledStripPt[0], L.headH * 0.46 + ledStripPt[1], ledStripPt[2]);
        trunk.headPivot.add(helmLed);
        helmLedGeo.dispose();
    } else if (headgearStyle === 'hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, browPeak: 0.014 * S, browOverhang: 0.022 * S
        });
        const hoodMesh = markNamedPart(makeMesh('urban_hood', hoodGeo, matHeadgear));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShell, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sRingGeo = new THREE.TorusGeometry(0.056 * S, 0.0065 * S, 8, 16);
        const sRing = makeMesh(`shoulder_ring_${side}`, sRingGeo, matMetal);
        sRing.rotation.x = Math.PI * 0.5;
        sRing.position.set(0, -0.014 * S, 0);
        arm.upperAttachFrame.add(sRing);
        sRingGeo.dispose();

        const eRingGeo = new THREE.TorusGeometry(0.048 * S, 0.006 * S, 8, 16);
        const eRing = makeMesh(`elbow_ring_${side}`, eRingGeo, matMetal);
        eRing.rotation.x = Math.PI * 0.5;
        arm.lowerAttachFrame.add(eRing);
        eRingGeo.dispose();

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matJacket));
        cuffGeo.dispose();

        const wRingGeo = new THREE.TorusGeometry(0.042 * S, 0.0055 * S, 8, 16);
        const wRing = makeMesh(`wrist_ring_${side}`, wRingGeo, matMetal);
        wRing.rotation.x = Math.PI * 0.5;
        wRing.position.set(0, -(L.lowerArmLen - 0.014 * S), 0);
        arm.lowerAttachFrame.add(wRing);
        wRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matShell, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.12 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matJacket);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.72, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.2);
                const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
                trimMesh.position.set(sgn * (pW * 0.38), 0.036 * S, 0);
                trimMesh.rotation.z = -sgn * 0.36;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matShell, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kRingGeo = new THREE.TorusGeometry(0.058 * S, 0.007 * S, 8, 16);
        const kRing = makeMesh(`knee_ring_${side}`, kRingGeo, matMetal);
        kRing.rotation.x = Math.PI * 0.5;
        leg.lowerAttachFrame.add(kRing);
        kRingGeo.dispose();

        const cargoGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        leg.upperAttachFrame.add(makeMesh(`cargo_thigh_${side}`, cargoGeo, matTrim));
        cargoGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matJacket, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(backSlice.rz + backPlateD)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.52, 0.04 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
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