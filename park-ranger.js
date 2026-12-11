// Asset: park_ranger | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Park Ranger — Montana campaign hat, utility vest, field rucksack, walkie-talkie & trail boots.
export const meta = {
    id: 'park_ranger',
    name: 'Park Ranger',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'park_ranger', 'ranger', 'outdoor', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pine_warden', options: ['pine_warden', 'canyon_scout', 'alpine_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'campaign_hat', options: ['campaign_hat', 'patrol_cap', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pine Warden', values: { colorway: 'pine_warden', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'campaign_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trail Recruit', values: { colorway: 'pine_warden', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'patrol_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition Chief', values: { colorway: 'canyon_scout', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'campaign_hat', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Patrol', values: { colorway: 'alpine_rescue', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'patrol_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Off-Duty Guide', values: { colorway: 'canyon_scout', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ranger_watchtower', 'field_compass_lantern', 'trailhead_signpost', 'ranger_patrol_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidScarf,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pine_warden', 'canyon_scout', 'alpine_rescue'], 'pine_warden');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['campaign_hat', 'patrol_cap', 'bare_head'], 'campaign_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        pine_warden: {
            shirt: '#C8B892', vest: '#2F6E49', pants: '#365842', leather: '#5A3A22',
            hat: '#8E6B47', scarf: '#C94A38', metal: '#D4A24C', skin: '#F4C6A8',
            hair: '#3B2820', bedroll: '#D98A3C', beacon: '#FF9E2C', eye: '#3B7A57'
        },
        canyon_scout: {
            shirt: '#D8C5A0', vest: '#A6543A', pants: '#6E5A48', leather: '#4B3221',
            hat: '#A8875E', scarf: '#2F6FD6', metal: '#E0B04B', skin: '#EBB896',
            hair: '#2C303A', bedroll: '#4C7E63', beacon: '#00E5FF', eye: '#4A6FA5'
        },
        alpine_rescue: {
            shirt: '#D4D9DF', vest: '#C43E38', pants: '#3A4352', leather: '#3B2B22',
            hat: '#3D4858', scarf: '#E0A832', metal: '#B8C4D0', skin: '#F4C6A8',
            hair: '#4D3022', bedroll: '#2F6FD6', beacon: '#FF9E2C', eye: '#2F6FD6'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.pine_warden;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S, buildWidth, pauldronsTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_ranger_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_ranger_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matShirt = makeMat('mat_ranger_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_ranger_vest', 'cloth_accent', { color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_ranger_pants', 'primary_surface', { color: pal.pants, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_ranger_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBedroll = makeMat('mat_ranger_bedroll', 'cloth_accent', { color: pal.bedroll, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_ranger_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHat = makeMat('mat_ranger_hat', 'secondary_trim', { color: pal.hat, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_ranger_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkIron = makeMat('mat_ranger_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82 });
    const matHair = makeMat('mat_ranger_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_ranger_glass', 'glass_clear', { color: '#263442', roughness: 0.12, metalness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.1 });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('decal_ranger_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4B16';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#235334';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.34, cy + r * 0.10);
        ctx.lineTo(cx + r * 0.14, cy + r * 0.10);
        ctx.lineTo(cx + r * 0.40, cy + r * 0.46);
        ctx.lineTo(cx - r * 0.40, cy + r * 0.46);
        ctx.lineTo(cx - r * 0.14, cy + r * 0.10);
        ctx.lineTo(cx - r * 0.34, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(cx - r * 0.09, cy + r * 0.46, r * 0.18, r * 0.22);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    const decalBackPatchMat = makeCanvasDecal('decal_ranger_patch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#244A34';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 26);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGER', w * 0.5, h * 0.36, w * 0.78);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('PARK SERVICE', w * 0.5, h * 0.68, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.78, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pine_warden;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ranger_shirt) matByName.mat_ranger_shirt.color.set(p.shirt);
        if (matByName.mat_ranger_vest) matByName.mat_ranger_vest.color.set(p.vest);
        if (matByName.mat_ranger_pants) matByName.mat_ranger_pants.color.set(p.pants);
        if (matByName.mat_ranger_leather) matByName.mat_ranger_leather.color.set(p.leather);
        if (matByName.mat_ranger_hat) matByName.mat_ranger_hat.color.set(p.hat);
        if (matByName.mat_ranger_scarf) matByName.mat_ranger_scarf.color.set(p.scarf);
        if (matByName.mat_ranger_bedroll) matByName.mat_ranger_bedroll.color.set(p.bedroll);
        if (matByName.mat_ranger_metal) matByName.mat_ranger_metal.color.set(p.metal);
        if (matByName.mat_ranger_skin) matByName.mat_ranger_skin.color.set(p.skin);
        if (matByName.mat_ranger_hair) matByName.mat_ranger_hair.color.set(p.hair);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(b);
            setDayEmissive(matByName.mat_beacon_glow, b, 0.18);
            setNightEmissive(matByName.mat_beacon_glow, b, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('ranger_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(ang) * 0.072 * S, trunk.toUpperTorsoY(L.torsoH + 0.008 * S) - Math.cos(ang) * 0.006 * S, Math.cos(ang) * 0.068 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.015 * S, 24, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('shirt_collar', collarGeo, matShirt));
    collarGeo.dispose();

    const chestFrontMid = torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, 0.004 * S);
    const placketGeo = makeRoundedBox(0.036 * S, 0.22 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const placket = makeMesh('shirt_placket', placketGeo, matShirt, false);
    placket.position.set(0, L.torsoH * 0.62, chestFrontMid[2]);
    trunk.torsoPivot.add(placket);
    placketGeo.dispose();

    for (const [idx, yFrac] of [0.56, 0.72].entries()) {
        const bPos = torsoSpec.evalSurfaceAt(L.torsoH * yFrac, 0, 0.012 * S);
        const btnGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.007 * S, 8);
        const btn = makeMesh(`shirt_btn_${idx + 1}`, btnGeo, matMetal, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ranger_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('belt_buckle_frame', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pinGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pin = makeMesh('belt_buckle_pin', pinGeo, matLeather, false);
    pin.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(pin);
    pinGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.55, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.05, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('crossbody_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.44, 0.005 * S);
    const rBadge = 0.028 * S;
    const badgePts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
        const rad = i % 2 === 0 ? rBadge : rBadge * 0.62;
        badgePts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(badgePts, 0.011 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const badgeMesh = markNamedPart(makeMesh('ranger_badge', badgeGeo, matMetal, false));
    badgeMesh.position.set(badgePos[0], badgePos[1], badgePos[2]);
    badgeMesh.rotation.y = 0.38;
    trunk.torsoPivot.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('badge_emblem_decal', badgeMesh, decalBadgeMat, [rBadge * 1.55, rBadge * 1.55], {
        face: '+z', shape: 'circle', surfaceOffset: 0.003, parent: badgeMesh
    });

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, -0.52, 0.018 * S);
    const radioBodyGeo = makeRoundedBox(0.044 * S, 0.078 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const radioBody = markNamedPart(makeMesh('ranger_radio', radioBodyGeo, matDarkIron));
    radioBody.position.set(radioPos[0], radioPos[1], radioPos[2]);
    radioBody.rotation.set(0, -0.45, 0.12);
    trunk.torsoPivot.add(radioBody);
    radioBodyGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0.032 * S, 0], [0.004 * S, 0.115 * S, -0.004 * S]], [0.0045 * S, 0.0025 * S], 6, 6);
    radioBody.add(makeMesh('radio_antenna', antGeo, matDarkIron, false));
    antGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 8);
    const ledMesh = makeMesh('radio_led', ledGeo, matBeacon, false);
    ledMesh.position.set(0.011 * S, 0.024 * S, 0.014 * S);
    radioBody.add(ledMesh);
    ledGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, 1.38, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.084 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pFlapGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.088 * S, 0.010 * S, 2, 2.4);
    const pFlap = makeMesh('hip_pouch_flap_l', pFlapGeo, matLeather, false);
    pFlap.position.set(0.004 * S, 0.028 * S, 0);
    hipPouch.add(pFlap);
    pFlapGeo.dispose();

    const pClaspGeo = makeRoundedBox(0.012 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.4);
    const pClasp = makeMesh('hip_pouch_clasp_l', pClaspGeo, matMetal, false);
    pClasp.position.set(0.028 * S, 0.014 * S, 0);
    hipPouch.add(pClasp);
    pClaspGeo.dispose();

    const flashPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, -1.32, 0.016 * S);
    const rFlash = 0.018 * S;
    const flashGeo = makeLatheProfile([
        [0, -0.055 * S], [rFlash * 0.85, -0.055 * S], [rFlash * 0.90, 0.025 * S],
        [rFlash * 1.18, 0.042 * S], [rFlash * 1.18, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const beltFlash = makeMesh('belt_flashlight', flashGeo, matDarkIron);
    beltFlash.position.set(flashPos[0], flashPos[1], flashPos[2]);
    beltFlash.rotation.set(0.35, 0, -0.18);
    trunk.torsoPivot.add(beltFlash);
    flashGeo.dispose();

    const flashLensGeo = new THREE.CylinderGeometry(rFlash * 0.94, rFlash * 0.94, 0.006 * S, 10);
    const flashLens = makeMesh('belt_flashlight_lens', flashLensGeo, matBeacon, false);
    flashLens.position.set(0, 0.059 * S, 0);
    beltFlash.add(flashLens);
    flashLensGeo.dispose();

    const backYokePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, Math.PI, 0.004 * S);
    const backYokeGeo = makeRoundedBox(L.torsoW * 0.72, 0.14 * S, 0.020 * S, 0.008 * S, 2, 2.4);
    const backYoke = makeMesh('vest_back_yoke', backYokeGeo, matVest);
    backYoke.position.set(0, trunk.toUpperTorsoY(backYokePos[1]), backYokePos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(backYoke);
    backYokeGeo.dispose();
    if (pauldronsTier < 2) {
        mountSurfaceDecal('vest_back_patch', backYoke, decalBackPatchMat, [0.14 * S, 0.085 * S], {
            face: '-z', surfaceOffset: 0.004, parent: backYoke
        });
    }

    if (pauldronsTier >= 2) {
        const packZ = -L.torsoD * 0.5 - 0.078 * S;
        const packY = trunk.toUpperTorsoY(L.torsoH * 0.52);
        const packW = 0.24 * S * (pauldronsTier >= 3 ? 1.12 : 1.0);
        const packH = 0.27 * S * (pauldronsTier >= 3 ? 1.08 : 1.0);
        const packD = 0.13 * S;
        const packGeo = makeRoundedBox(packW, packH, packD, 0.028 * S, 2, 2.4, 0.94);
        const rucksack = markNamedPart(makeMesh('ranger_rucksack', packGeo, matHat));
        rucksack.position.set(0, packY, packZ);
        trunk.upperTorsoHost.add(rucksack);
        packGeo.dispose();

        const flapGeo = makeRoundedBox(packW * 1.03, packH * 0.38, packD * 0.88, 0.022 * S, 2, 2.4);
        const packFlap = makeMesh('rucksack_flap', flapGeo, matVest);
        packFlap.position.set(0, packH * 0.34, -0.012 * S);
        rucksack.add(packFlap);
        flapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sGeo = makeRoundedBox(0.024 * S, packH * 0.78, 0.014 * S, 0.004 * S, 2, 2.4);
            const sMesh = makeMesh(`rucksack_strap_${sgn > 0 ? 'l' : 'r'}`, sGeo, matLeather, false);
            sMesh.position.set(sgn * packW * 0.27, -0.01 * S, -packD * 0.5 - 0.004 * S);
            rucksack.add(sMesh);
            sGeo.dispose();

            const bGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.4);
            const bMesh = makeMesh(`rucksack_buckle_${sgn > 0 ? 'l' : 'r'}`, bGeo, matMetal, false);
            bMesh.position.set(sgn * packW * 0.27, 0.02 * S, -packD * 0.5 - 0.010 * S);
            rucksack.add(bMesh);
            bGeo.dispose();
        }

        const rRoll = 0.044 * S;
        const rollGeo = makeLatheProfile([
            [0, -packW * 0.56], [rRoll * 0.92, -packW * 0.56], [rRoll, -packW * 0.44],
            [rRoll, packW * 0.44], [rRoll * 0.92, packW * 0.56], [0, packW * 0.56]
        ], 14);
        const bedroll = markNamedPart(makeMesh('rucksack_bedroll', rollGeo, matBedroll));
        bedroll.rotation.z = Math.PI * 0.5;
        bedroll.position.set(0, packH * 0.54 + rRoll * 0.65, 0.004 * S);
        rucksack.add(bedroll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cinchGeo = new THREE.TorusGeometry(rRoll + 0.004 * S, 0.006 * S, 6, 14);
            const cinch = makeMesh(`bedroll_cinch_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matLeather, false);
            cinch.rotation.y = Math.PI * 0.5;
            cinch.position.set(sgn * packW * 0.28, packH * 0.54 + rRoll * 0.65, 0.004 * S);
            rucksack.add(cinch);
            cinchGeo.dispose();
        }

        if (pauldronsTier >= 3) {
            const rCanteen = 0.040 * S;
            const cantGeo = makeRoundedBox(0.048 * S, rCanteen * 2.1, rCanteen * 1.9, 0.018 * S, 2, 2.4);
            const canteen = makeMesh('pack_canteen', cantGeo, matMetal);
            canteen.position.set(packW * 0.5 + 0.022 * S, -0.02 * S, 0);
            rucksack.add(canteen);
            cantGeo.dispose();

            const capGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.020 * S, 10);
            const cap = makeMesh('pack_canteen_cap', capGeo, matLeather, false);
            cap.position.set(0, rCanteen * 1.15, 0);
            canteen.add(cap);
            capGeo.dispose();

            const rLantern = 0.028 * S;
            const lantTopGeo = makeLatheProfile([
                [0, -0.045 * S], [rLantern, -0.045 * S], [rLantern, -0.032 * S],
                [rLantern * 0.72, -0.030 * S], [rLantern * 0.72, 0.026 * S],
                [rLantern * 1.15, 0.032 * S], [rLantern * 0.55, 0.052 * S], [0, 0.056 * S]
            ], 10);
            const lanternFrame = makeMesh('pack_lantern_frame', lantTopGeo, matDarkIron);
            lanternFrame.position.set(-packW * 0.5 - 0.030 * S, -0.02 * S, -0.008 * S);
            rucksack.add(lanternFrame);
            lantTopGeo.dispose();

            const lantCoreGeo = new THREE.CylinderGeometry(rLantern * 0.66, rLantern * 0.66, 0.050 * S, 10);
            const lantCore = makeMesh('pack_lantern_core', lantCoreGeo, matBeacon, false);
            lantCore.position.set(0, -0.002 * S, 0);
            lanternFrame.add(lantCore);
            lantCoreGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.68, 0.35);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_head',
        hasAhoge: headgearStyle === 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'campaign_hat') {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'ranger_campaign_hat_group';
        hatGroup.position.set(0, L.headH * 0.80, -0.006 * S);
        hatGroup.rotation.set(-0.08, 0, -0.055);
        trunk.headPivot.add(hatGroup);

        const rHatBrim = L.headRx * 1.66;
        const rHatCrown = L.headRx * 0.94;
        const brimGeo = makeLatheProfile([
            [0, -0.006 * S], [rHatBrim * 0.96, -0.006 * S], [rHatBrim, 0.002 * S],
            [rHatBrim * 0.96, 0.012 * S], [rHatCrown * 0.96, 0.014 * S], [0, 0.014 * S]
        ], 24);
        hatGroup.add(markNamedPart(makeMesh('campaign_hat_brim', brimGeo, matHat)));
        brimGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.010 * S], [rHatCrown, 0.010 * S], [rHatCrown * 0.92, 0.068 * S],
            [rHatCrown * 0.62, 0.132 * S], [rHatCrown * 0.24, 0.168 * S], [0, 0.176 * S]
        ], 16, [1.0, 1.0, 1.06]);
        hatGroup.add(markNamedPart(makeMesh('campaign_hat_crown', crownGeo, matHat)));
        crownGeo.dispose();

        const bandGeo = makeLatheProfile([
            [rHatCrown * 0.95, 0.012 * S], [rHatCrown * 1.01, 0.012 * S],
            [rHatCrown * 0.99, 0.044 * S], [rHatCrown * 0.93, 0.044 * S]
        ], 20, [1.0, 1.0, 1.05]);
        hatGroup.add(makeMesh('campaign_hat_band', bandGeo, matLeather, false));
        bandGeo.dispose();

        const hatEmblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.012 * S, 0.006 * S, 2, 2.5), 0.12);
        const hatEmblem = makeMesh('campaign_hat_emblem', hatEmblemGeo, matMetal, false);
        hatEmblem.position.set(0, 0.030 * S, rHatCrown * 1.05);
        hatGroup.add(hatEmblem);
        hatEmblemGeo.dispose();
    } else if (headgearStyle === 'patrol_cap') {
        const capGroup = new THREE.Group();
        capGroup.name = 'ranger_patrol_cap_group';
        capGroup.position.set(0, L.headH * 0.78, -0.004 * S);
        capGroup.rotation.set(-0.10, 0, -0.04);
        trunk.headPivot.add(capGroup);

        const rCap = L.headRx * 1.03;
        const capCrownGeo = makeLatheProfile([
            [0, -0.012 * S], [rCap, -0.012 * S], [rCap * 0.98, 0.045 * S],
            [rCap * 0.76, 0.095 * S], [rCap * 0.35, 0.116 * S], [0, 0.120 * S]
        ], 20, [1.0, 1.0, 1.04]);
        capGroup.add(markNamedPart(makeMesh('patrol_cap_crown', capCrownGeo, matVest)));
        capCrownGeo.dispose();

        const billGeo = makeCurvedPatch(rCap * 1.48, 0.125 * S, 0.014 * S, 2.2 / Math.max(0.05, rCap * 1.48), 0.6, { oval: 0.85 });
        const billMesh = makeMesh('patrol_cap_bill', billGeo, matLeather);
        billMesh.rotation.x = Math.PI * 0.44;
        billMesh.position.set(0, -0.004 * S, rCap * 1.05);
        capGroup.add(billMesh);
        billGeo.dispose();

        const patchGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.012 * S, 0.006 * S, 2, 2.4);
        const capPatch = makeMesh('patrol_cap_patch', patchGeo, matMetal, false);
        capPatch.position.set(0, 0.042 * S, rCap * 1.02);
        capGroup.add(capPatch);
        patchGeo.dispose();
    } else {
        const glassesGroup = new THREE.Group();
        glassesGroup.name = 'ranger_sunglasses_group';
        glassesGroup.position.set(0, L.headH * 0.72, L.headRz * 0.92);
        glassesGroup.rotation.x = -0.32;
        trunk.headPivot.add(glassesGroup);

        const bridgeGeo = makeRoundedBox(0.16 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        glassesGroup.add(makeMesh('sunglasses_bridge', bridgeGeo, matDarkIron, false));
        bridgeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lensGeo = makeRoundedBox(0.062 * S, 0.040 * S, 0.012 * S, 0.010 * S, 2, 2.4);
            const lens = makeMesh(`sunglasses_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass, false);
            lens.position.set(sgn * 0.046 * S, -0.008 * S, 0.004 * S);
            glassesGroup.add(lens);
            lensGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`shirt_sleeve_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const rollCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.70, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_roll_${side}`, rollCuffGeo, matShirt));
        rollCuffGeo.dispose();

        if (side === 'l') {
            const watchStrapGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.88, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
            });
            arm.lowerAttachFrame.add(makeMesh('watch_strap_l', watchStrapGeo, matLeather, false));
            watchStrapGeo.dispose();

            const watchDialGeo = new THREE.CylinderGeometry(0.019 * S, 0.020 * S, 0.010 * S, 12);
            const watchDial = makeMesh('watch_dial_l', watchDialGeo, matMetal, false);
            watchDial.rotation.z = Math.PI * 0.5;
            watchDial.position.set(0.056 * S, -L.lowerArmLen * 0.78, 0);
            arm.lowerAttachFrame.add(watchDial);
            watchDialGeo.dispose();
        } else {
            const bracerGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.45, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
            });
            arm.lowerAttachFrame.add(makeMesh('wrist_guard_r', bracerGeo, matLeather));
            bracerGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const epGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.4);
        const epMesh = makeMesh(`epaulette_${side}`, epGeo, matVest, false);
        epMesh.position.set(sgn * (L.shoulderHalfW - 0.032 * S), trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0);
        epMesh.rotation.z = -sgn * 0.16;
        trunk.upperTorsoHost.add(epMesh);
        epGeo.dispose();

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.125 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matLeather : matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    let rightLegUpperBone = trunk.hipsPivot;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const relaxedUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: [-28, 28] } };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLegUpperBone = leg.upperBone;

        const cargoGeo = makeRoundedBox(0.026 * S, 0.095 * S, 0.078 * S, 0.008 * S, 2, 2.4);
        const cargoPocket = makeMesh(`cargo_pocket_${side}`, cargoGeo, matPants);
        cargoPocket.position.set(sgn * 0.064 * S, -L.upperLegLen * 0.56, 0.004 * S);
        leg.upperAttachFrame.add(cargoPocket);
        cargoGeo.dispose();

        const sockGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.34, yEndFrac: 0.52, clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`hiking_sock_${side}`, sockGeo, matShirt, false));
        sockGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matMetal });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    addSocket('thigh_holster_r', rightLegUpperBone, [-0.072 * S, -L.upperLegLen * 0.45, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_melee']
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