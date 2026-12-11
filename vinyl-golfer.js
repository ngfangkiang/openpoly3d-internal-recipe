// Asset: vinyl_golfer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Pro Golfer with interchangeable headwear, layered knit vest, GPS watch & slung caddie bag
export const meta = {
    id: 'vinyl_golfer',
    name: 'Vinyl Pro Golfer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'golfer', 'sports', 'country_club', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'masters_green', options: ['masters_green', 'royal_links', 'sunset_resort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.07 },
        headgearStyle: { type: 'select', group: 'structure', default: 'golf_cap', options: ['golf_cap', 'sun_visor', 'flat_cap'] },
        hasCaddieBag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Masters Classic', values: { colorway: 'masters_green', accentColor: '', buildWidth: 1.0, headgearStyle: 'golf_cap', hasCaddieBag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Caddy', values: { colorway: 'royal_links', accentColor: '', buildWidth: 0.88, headgearStyle: 'sun_visor', hasCaddieBag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tour Champion', values: { colorway: 'masters_green', accentColor: '#D4A24C', buildWidth: 1.16, headgearStyle: 'flat_cap', hasCaddieBag: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Twilight Links', values: { colorway: 'royal_links', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'sun_visor', hasCaddieBag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Resort Casual', values: { colorway: 'sunset_resort', accentColor: '#FF9E2C', buildWidth: 0.95, headgearStyle: 'flat_cap', hasCaddieBag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pro_golf_driver', 'golf_caddie_bag', 'fairway_golf_cart', 'putting_green_flag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeTorsoConformedStrap, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['masters_green', 'royal_links', 'sunset_resort'], 'masters_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['golf_cap', 'sun_visor', 'flat_cap'], 'golf_cap');
    const hasCaddieBag = options.hasCaddieBag !== undefined ? Boolean(options.hasCaddieBag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasCaddieBag, nightMode, scale: S });

    const PALETTES = {
        masters_green: { vest: '#2E6F40', polo: '#FFF6E5', pants: '#D9C3A3', leather: '#6E4726', cap: '#2E6F40', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', accent: '#E6B84C' },
        royal_links: { vest: '#284B8C', polo: '#EEF5FB', pants: '#C8CFD8', leather: '#4A3525', cap: '#284B8C', metal: '#B8C4D0', skin: '#F2C1A0', hair: '#262A34', accent: '#3B8C5A' },
        sunset_resort: { vest: '#C94F4B', polo: '#FFF6E5', pants: '#E2C285', leather: '#7A4E2D', cap: '#C94F4B', metal: '#D4A24C', skin: '#EAB896', hair: '#3A2A22', accent: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.masters_green;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_golf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_golf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matVest = makeMat('mat_golf_vest', 'cloth_accent', { color: pal.vest, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matPolo = makeMat('mat_golf_polo', 'primary_surface', { color: pal.polo, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_golf_pants', 'secondary_trim', { color: pal.pants, roughness: 0.80, metalness: 0.02, microKind: 'cloth' });
    const matCap = makeMat('mat_golf_cap', 'cloth_accent', { color: pal.cap, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_golf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGlove = makeMat('mat_golf_glove', 'primary_surface', { color: '#F5F7FA', roughness: 0.58, metalness: 0.02, microKind: 'leather' });
    const matSole = makeMat('mat_golf_sole', 'stone_mineral', { color: '#2E333B', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matHair = makeMat('mat_golf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_golf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_golf_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_golf_glow', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22, nightEmissive: accentHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_golf_crest', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D4A24C'; ctx.lineWidth = w * 0.06;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#2E6F40'; ctx.lineWidth = w * 0.05;
        ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.72); ctx.lineTo(w * 0.42, h * 0.26); ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.26); ctx.lineTo(w * 0.72, h * 0.37); ctx.lineTo(w * 0.42, h * 0.48); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#2E6F40'; ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`; ctx.textAlign = 'center';
        ctx.fillText('LINKS', w * 0.5, h * 0.84, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.04 });

    const matWatchDial = makeCanvasDecal('mat_golf_watch_dial', (ctx, w, h) => {
        ctx.fillStyle = '#1B222C';
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#00E5FF'; ctx.lineWidth = w * 0.045;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.42, -Math.PI * 0.75, Math.PI * 0.25); ctx.stroke();
        ctx.fillStyle = '#EEF5FB'; ctx.font = `bold ${Math.round(w * 0.24)}px monospace`; ctx.textAlign = 'center';
        ctx.fillText('184Y', w * 0.5, h * 0.56, w * 0.70);
        ctx.fillStyle = '#56A846'; ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('PAR 4', w * 0.5, h * 0.76, w * 0.60);
    }, {
        size: 256, clipCircle: true, roughness: 0.14, metalness: 0.08,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.20, nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.masters_green;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_golf_vest) matByName.mat_golf_vest.color.set(p.vest);
        if (matByName.mat_golf_polo) matByName.mat_golf_polo.color.set(p.polo);
        if (matByName.mat_golf_pants) matByName.mat_golf_pants.color.set(p.pants);
        if (matByName.mat_golf_cap) matByName.mat_golf_cap.color.set(p.cap);
        if (matByName.mat_golf_leather) matByName.mat_golf_leather.color.set(p.leather);
        if (matByName.mat_golf_metal) matByName.mat_golf_metal.color.set(p.metal);
        if (matByName.mat_golf_glow) {
            matByName.mat_golf_glow.color.set(aHex);
            setDayEmissive(matByName.mat_golf_glow, aHex, 0.22);
            setNightEmissive(matByName.mat_golf_glow, aHex, 1.4);
        }
        if (matByName.mat_golf_watch_dial) {
            setDayEmissive(matByName.mat_golf_watch_dial, aHex, 0.20);
            setNightEmissive(matByName.mat_golf_watch_dial, aHex, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis, belt & asymmetric scorecard holder
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('golfer_torso', torsoSpec.makeTorsoGeo(), matPolo));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, { clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.016 * S });
    const vestMesh = markNamedPart(makeMesh('golfer_sweater_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    mountSurfaceDecal('club_crest_decal', vestMesh, matCrestDecal, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.068 * S, 0.095 * S], conformToSurface: 'auto'
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.115 * S, { overOuterGarment: true, thickness: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golfer_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.082 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.048 * S, 0.020 * S, 0.008 * S, 2, 2.5), 0.10);
    const buckle = makeMesh('belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const keeperPos = torsoSpec.evalOuterSurfaceAt(0.082 * S, -0.28, 0.003 * S);
    const keeper = makeMesh('belt_keeper', makeRoundedBox(0.016 * S, 0.056 * S, 0.020 * S, 0.004 * S, 1, 2.2), matLeather);
    keeper.position.set(keeperPos[0], keeperPos[1], keeperPos[2]);
    keeper.rotation.y = -0.28;
    trunk.torsoPivot.add(keeper);

    // Asymmetric right-hip leather scorecard pouch + 2 golf tees
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.48, 0.010 * S);
    const pouchGroup = makeGroup('scorecard_holder_group');
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.y = -Math.PI * 0.48;
    const pouchGeo = makeRoundedBox(0.082 * S, 0.105 * S, 0.028 * S, 0.010 * S, 2, 2.3);
    pouchGroup.add(markNamedPart(makeMesh('scorecard_pouch', pouchGeo, matLeather)));
    pouchGeo.dispose();
    const claspGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const clasp = makeMesh('scorecard_clasp', claspGeo, matMetal);
    clasp.position.set(0, 0.022 * S, 0.014 * S);
    pouchGroup.add(clasp);
    claspGeo.dispose();
    for (let i = 0; i < 2; i++) {
        const tee = makeMesh(`golf_tee_${i + 1}`, new THREE.CylinderGeometry(0.0045 * S, 0.002 * S, 0.048 * S, 6), i === 0 ? matGlow : matPolo);
        tee.position.set((-0.022 + i * 0.016) * S, 0.052 * S, 0.008 * S);
        pouchGroup.add(tee);
    }
    trunk.torsoPivot.add(pouchGroup);

    // Polo collar, front placket & neck column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.052 * S, 0.000], [0.096 * S, 0.004 * S], [0.104 * S, 0.026 * S],
        [0.088 * S, 0.050 * S], [0.062 * S, 0.052 * S], [0.052 * S, 0.030 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('polo_collar', collarGeo, matPolo));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const placketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0, 0.004 * S);
    const placketGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const placket = makeMesh('polo_placket', placketGeo, matPolo);
    placket.position.set(placketPos[0], trunk.toUpperTorsoY(placketPos[1]), placketPos[2]);
    trunk.upperTorsoHost.add(placket);
    placketGeo.dispose();
    for (let i = 0; i < 2; i++) {
        const btn = makeMesh(`placket_btn_${i + 1}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8), matMetal);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(placketPos[0], trunk.toUpperTorsoY(placketPos[1] + (0.022 - i * 0.036) * S), placketPos[2] + 0.006 * S);
        trunk.upperTorsoHost.add(btn);
    }

    // Head, ears, eyes, blush, facial morphs & hairstyle
    const headMesh = markNamedPart(makeMesh('golfer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const earGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.58, scaleY: 1.05, scaleZ: 0.82, seed: 11 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ep = evalVinylHeadPoint(L.headH, sgn * 88, -5, -0.006 * S);
        const ear = makeMesh(`ear_${side}`, earGeo, matSkin);
        ear.position.set(ep[0], L.headH * 0.46 + ep[1], ep[2]);
        trunk.headPivot.add(ear);
    }
    earGeo.dispose();

    const rEye = 0.064 * L.headH;
    const blushGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.25, seed: 7 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, { radius: rEye, irisColor: pal.vest, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
    }
    blushGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity',
        roleHint: roleProfile.roleTrack
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'sun_visor', hasAhoge: headgearStyle === 'sun_visor'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Interchangeable Golf Headgear
    const hatGroup = makeGroup('golfer_headgear');
    hatGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hatGroup);

    if (headgearStyle === 'golf_cap') {
        const crownGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 0.065, crownExpand: 0.09, sideExpand: 0.065, backExpand: 0.075,
            wallThick: 0.010 * S, bottomCutRatio: 0.16, frontCutRatio: 0.18, sideCutRatio: 0.16, backCutRatio: 0.12
        });
        hatGroup.add(markNamedPart(makeMesh('golf_cap_crown', crownGeo, matCap)));
        crownGeo.dispose();

        const brimGeo = makeCurvedPatch(0.26 * S, 0.165 * S, 0.012 * S, 4.2 / S, 1.2 / S, { oval: 0.84 });
        const brim = markNamedPart(makeMesh('golf_cap_brim', brimGeo, matCap));
        brim.rotation.set(-Math.PI * 0.5 + 0.16, 0, 0);
        brim.position.set(0, L.headH * 0.14, L.headRz * 1.18);
        hatGroup.add(brim);
        brimGeo.dispose();

        const topBtn = makeMesh('golf_cap_button', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 10), matPolo);
        topBtn.position.set(0, L.headH * 0.56, 0);
        hatGroup.add(topBtn);

        const capBadge = makeMesh('golf_cap_badge', makeRoundedBox(0.056 * S, 0.036 * S, 0.012 * S, 0.005 * S, 1, 2.2), matPolo);
        const bp = evalVinylHeadPoint(L.headH, 0, 34, 0.022 * S);
        capBadge.position.set(bp[0], bp[1], bp[2]);
        capBadge.rotation.x = -0.35;
        hatGroup.add(capBadge);

        const rearStrap = makeMesh('golf_cap_strap', makeRoundedBox(0.11 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.2), matLeather);
        const rp = evalVinylHeadPoint(L.headH, 180, 14, 0.018 * S);
        rearStrap.position.set(rp[0], rp[1], rp[2]);
        hatGroup.add(rearStrap);
    } else if (headgearStyle === 'sun_visor') {
        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 19, 0.016 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 24, 10, { profile: 'strap', aspect: 1.55, closed: true, normalHint: [0, 1, 0] });
        hatGroup.add(markNamedPart(makeMesh('sun_visor_band', bandGeo, matPolo)));
        bandGeo.dispose();

        const brimGeo = makeCurvedPatch(0.28 * S, 0.17 * S, 0.012 * S, 4.4 / S, 1.0 / S, { oval: 0.86 });
        const brim = markNamedPart(makeMesh('sun_visor_brim', brimGeo, matCap));
        brim.rotation.set(-Math.PI * 0.5 + 0.18, 0, 0);
        brim.position.set(0, L.headH * 0.15, L.headRz * 1.18);
        hatGroup.add(brim);
        brimGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pin = makeMesh(`visor_pin_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 8), matMetal);
            const pp = evalVinylHeadPoint(L.headH, sgn * 62, 19, 0.022 * S);
            pin.position.set(pp[0], pp[1], pp[2]);
            pin.rotation.z = sgn * Math.PI * 0.5;
            hatGroup.add(pin);
        }
    } else {
        const crownGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm', expand: 0.095, crownExpand: 0.055, sideExpand: 0.115, backExpand: 0.115,
            wallThick: 0.012 * S, bottomCutRatio: 0.18, frontCutRatio: 0.14, sideCutRatio: 0.18, backCutRatio: 0.12
        });
        hatGroup.add(markNamedPart(makeMesh('flat_cap_crown', crownGeo, matPants)));
        crownGeo.dispose();

        const peakGeo = makeCurvedPatch(0.23 * S, 0.13 * S, 0.014 * S, 3.6 / S, 1.5 / S, { oval: 0.82 });
        const peak = markNamedPart(makeMesh('flat_cap_peak', peakGeo, matLeather));
        peak.rotation.set(-Math.PI * 0.5 + 0.24, 0, 0);
        peak.position.set(0, L.headH * 0.13, L.headRz * 1.12);
        hatGroup.add(peak);
        peakGeo.dispose();

        const topBtn = makeMesh('flat_cap_button', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.010 * S, 10), matLeather);
        topBtn.position.set(0, L.headH * 0.54, 0);
        hatGroup.add(topBtn);

        const sidePin = makeMesh('flat_cap_crest_pin', makeRoundedBox(0.012 * S, 0.028 * S, 0.028 * S, 0.004 * S, 1, 2.2), matMetal);
        const sp = evalVinylHeadPoint(L.headH, 74, 24, 0.032 * S);
        sidePin.position.set(sp[0], sp[1], sp[2]);
        hatGroup.add(sidePin);
    }

    // Small twilight LED clip on left brim edge (localized <= 10% emissive accent)
    const clipMesh = makeMesh('hat_twilight_clip', makeRoundedBox(0.020 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.2), matGlow, false);
    clipMesh.position.set(0.085 * S, L.headH * 0.155, L.headRz * 1.24);
    hatGroup.add(clipMesh);

    // Arms, polo sleeves, left golf glove + GPS watch, right sport wristband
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

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.72, clearance: 0.015 * S, flareTop: 0.006 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(markNamedPart(makeMesh(`polo_sleeve_${side}`, sleeveGeo, matPolo)));
        sleeveGeo.dispose();

        if (side === 'l') {
            const gloveCuffGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.78, yEndFrac: 1.0, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('golf_glove_cuff_l', gloveCuffGeo, matGlove));
            gloveCuffGeo.dispose();

            const watchBandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.76, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('gps_watch_strap', watchBandGeo, matSole));
            watchBandGeo.dispose();

            const rWatch = 0.024 * S;
            const watchCaseGeo = makeLatheProfile([
                [0, -0.006 * S], [rWatch, -0.006 * S], [rWatch * 1.04, 0.004 * S], [rWatch * 0.92, 0.009 * S], [0, 0.009 * S]
            ], 16);
            watchCaseGeo.rotateX(Math.PI * 0.5);
            const watchCase = markNamedPart(makeMesh('gps_watch_case', watchCaseGeo, matMetal));
            watchCase.position.set(0, -L.lowerArmLen * 0.69, 0.052 * S);
            arm.lowerAttachFrame.add(watchCase);
            watchCaseGeo.dispose();

            mountSurfaceDecal('gps_watch_dial', watchCase, matWatchDial, [rWatch * 1.72, rWatch * 1.72], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
            });
        } else {
            const bandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.70, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(makeMesh('sport_wristband_r', bandGeo, matVest));
            bandGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, side === 'l' ? matGlove : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Legs, chino hem cuffs & two-tone golf shoes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const hemGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`chino_cuff_${side}`, hemGeo, matPants));
        hemGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matGlove, sole: matSole, hardware: matMetal, trim: matLeather
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Back focal anchor: diagonal shoulder strap & slung golf caddie bag with 3 clubs
    if (hasCaddieBag) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [L.torsoW * 0.36, L.torsoH * 0.88, 0],
            [-L.torsoW * 0.44, L.torsoH * 0.14, 0],
            { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.042 * S, strapThick: 0.011 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('caddie_shoulder_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const bagGroup = makeGroup('caddie_bag_assembly');
        bagGroup.position.set(0.01 * S, trunk.toUpperTorsoY(L.torsoH * 0.50), -(L.torsoD * 0.5 + 0.098 * S));
        bagGroup.rotation.set(0.08, 0, -0.34);
        trunk.upperTorsoHost.add(bagGroup);

        const padGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.05 * S, 0.016 * S, 2, 2.3);
        const pad = makeMesh('caddie_back_pad', padGeo, matLeather);
        pad.position.set(0, 0, 0.072 * S);
        bagGroup.add(pad);
        padGeo.dispose();

        const rBag = 0.086 * S;
        const bagGeo = makeLatheProfile([
            [0, -0.24 * S], [rBag * 0.90, -0.24 * S], [rBag * 0.98, -0.21 * S],
            [rBag * 0.94, 0.0], [rBag * 1.02, 0.20 * S], [rBag * 1.08, 0.24 * S],
            [rBag * 0.92, 0.25 * S], [0, 0.23 * S]
        ], 18);
        bagGroup.add(markNamedPart(makeMesh('caddie_bag_body', bagGeo, matVest)));
        bagGeo.dispose();

        for (const [idx, ry] of [[-0.20 * S, rBag * 1.01], [0.21 * S, rBag * 1.08]].entries()) {
            const ringGeo = makeLatheProfile([
                [ry[1] * 0.92, ry[0] - 0.016 * S], [ry[1] * 1.04, ry[0] - 0.012 * S],
                [ry[1] * 1.04, ry[0] + 0.012 * S], [ry[1] * 0.92, ry[0] + 0.016 * S]
            ], 18);
            bagGroup.add(makeMesh(`caddie_ring_${idx + 1}`, ringGeo, matLeather));
            ringGeo.dispose();
        }

        const pocketGeo = makeRoundedBox(0.096 * S, 0.19 * S, 0.056 * S, 0.018 * S, 2, 2.4);
        const pocket = markNamedPart(makeMesh('caddie_ball_pocket', pocketGeo, matPolo));
        pocket.position.set(0, -0.05 * S, -rBag * 0.95);
        bagGroup.add(pocket);
        pocketGeo.dispose();

        const towelGeo = makeRoundedBox(0.068 * S, 0.13 * S, 0.022 * S, 0.008 * S, 2, 2.3);
        const towel = makeMesh('caddie_towel', towelGeo, matPolo);
        towel.position.set(-rBag * 0.98, 0.06 * S, -0.02 * S);
        towel.rotation.set(0.06, 0.25, 0.12);
        bagGroup.add(towel);
        towelGeo.dispose();

        const beaconTag = makeMesh('caddie_beacon_tag', makeRoundedBox(0.032 * S, 0.044 * S, 0.012 * S, 0.005 * S, 1, 2.2), matGlow, false);
        beaconTag.position.set(rBag * 0.94, 0.12 * S, -0.03 * S);
        bagGroup.add(beaconTag);

        // 3 Golf Clubs seated in top divider: Driver, 7-Iron & Mallet Putter
        const driverShaft = makeMesh('club_driver_shaft', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.26 * S, 8), matSole);
        driverShaft.position.set(-0.024 * S, 0.34 * S, -0.015 * S);
        driverShaft.rotation.z = 0.08;
        bagGroup.add(driverShaft);
        const driverHeadGeo = makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.35, scaleY: 0.82, scaleZ: 1.05, seed: 3 });
        const driverHead = markNamedPart(makeMesh('club_driver_head', driverHeadGeo, matMetal));
        driverHead.position.set(-0.046 * S, 0.465 * S, -0.015 * S);
        bagGroup.add(driverHead);
        driverHeadGeo.dispose();

        const ironShaft = makeMesh('club_iron_shaft', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.21 * S, 8), matSteel);
        ironShaft.position.set(0.026 * S, 0.31 * S, 0.012 * S);
        ironShaft.rotation.z = -0.10;
        bagGroup.add(ironShaft);
        const ironHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.4, 0.82), 0.12);
        const ironHead = makeMesh('club_iron_head', ironHeadGeo, matSteel);
        ironHead.position.set(0.048 * S, 0.415 * S, 0.012 * S);
        ironHead.rotation.z = -0.28;
        bagGroup.add(ironHead);
        ironHeadGeo.dispose();

        const putterShaft = makeMesh('club_putter_shaft', new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.17 * S, 8), matSteel);
        putterShaft.position.set(0.0, 0.29 * S, -0.034 * S);
        putterShaft.rotation.x = -0.12;
        bagGroup.add(putterShaft);
        const putterHeadGeo = makeRoundedBox(0.060 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4);
        const putterHead = makeMesh('club_putter_head', putterHeadGeo, matSole);
        putterHead.position.set(0.0, 0.375 * S, -0.048 * S);
        bagGroup.add(putterHead);
        putterHeadGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.95, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.05 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_golfer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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