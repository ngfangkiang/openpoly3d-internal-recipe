// Asset: flight_attendant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Cabin Flight Attendant with tailored airline blazer, silk scarf, pillbox cap / comms headset & 11/15-bone hybrid rig.

export const meta = {
    id: 'flight_attendant',
    name: 'Cabin Flight Attendant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'aviation', 'airport', 'service', 'uniform', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'skyline_navy', options: ['skyline_navy', 'crimson_firstclass', 'emerald_charter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'pillbox_hat', options: ['pillbox_hat', 'comms_headset', 'none'] },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Skyline Navy', values: { colorway: 'skyline_navy', accentColor: '', buildWidth: 1.0, headgearStyle: 'pillbox_hat', hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Off-Duty Compact', values: { colorway: 'skyline_navy', accentColor: '', buildWidth: 0.90, headgearStyle: 'none', hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'First-Class Senior', values: { colorway: 'crimson_firstclass', accentColor: '', buildWidth: 1.14, headgearStyle: 'pillbox_hat', hasScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Flight Comms', values: { colorway: 'emerald_charter', accentColor: '#00E5FF', buildWidth: 1.0, headgearStyle: 'comms_headset', hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Charter Crew', values: { colorway: 'crimson_firstclass', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'comms_headset', hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cabin_service_trolley', 'pilot_captain', 'rolling_cabin_suitcase', 'airport_boarding_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeCanvasDecal, mountSurfaceDecal, evalVinylHeadPoint,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['skyline_navy', 'crimson_firstclass', 'emerald_charter'], 'skyline_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['pillbox_hat', 'comms_headset', 'none'], 'pillbox_hat');
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasScarf, nightMode, scale: S });

    const PALETTES = {
        skyline_navy: {
            suit: '#1E355E', shirt: '#F2F5FA', scarf: '#D93848', leather: '#2B2E38',
            stocking: '#333A48', brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820',
            iris: '#2F6FD6', led: '#00E5FF', blush: '#FF8A80'
        },
        crimson_firstclass: {
            suit: '#8F2434', shirt: '#FFF6E5', scarf: '#D4A24C', leather: '#332528',
            stocking: '#3E3236', brass: '#E6B84C', skin: '#F2C1A0', hair: '#262A34',
            iris: '#6E4726', led: '#FF9E2C', blush: '#FF8A80'
        },
        emerald_charter: {
            suit: '#1E5B4C', shirt: '#F0F6F2', scarf: '#E07A3C', leather: '#232C2B',
            stocking: '#2E3A38', brass: '#D4A24C', skin: '#E8BCA0', hair: '#2B303C',
            iris: '#2E6F40', led: '#00E5FF', blush: '#FF8A80'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.skyline_navy;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.042 * S
    });

    const matSkin = makeMat('mat_fa_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_fa_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matSuit = makeMat('mat_fa_suit', 'primary_surface', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_fa_shirt', 'secondary_trim', { color: pal.shirt, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matScarf = makeMat('mat_fa_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_fa_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matStocking = makeMat('mat_fa_stocking', 'secondary_trim', { color: pal.stocking, roughness: 0.64, metalness: 0.02, microKind: 'cloth' });
    const matSole = makeMat('mat_fa_sole', 'secondary_trim', { color: '#1F232B', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_fa_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_fa_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matLed = makeMat('mat_fa_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.12,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matNameTagDecal = makeCanvasDecal('mat_fa_nametag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(22, 24, w - 44, 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CREW', w * 0.5, h * 0.62, w - 48);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.skyline_navy;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_fa_suit) matByName.mat_fa_suit.color.set(p.suit);
        if (matByName.mat_fa_shirt) matByName.mat_fa_shirt.color.set(p.shirt);
        if (matByName.mat_fa_scarf) matByName.mat_fa_scarf.color.set(p.scarf);
        if (matByName.mat_fa_leather) matByName.mat_fa_leather.color.set(p.leather);
        if (matByName.mat_fa_stocking) matByName.mat_fa_stocking.color.set(p.stocking);
        if (matByName.mat_fa_brass) matByName.mat_fa_brass.color.set(p.brass);
        if (matByName.mat_fa_hair) matByName.mat_fa_hair.color.set(p.hair);
        if (matByName.mat_fa_led) {
            matByName.mat_fa_led.color.set(glow);
            setDayEmissive(matByName.mat_fa_led, glow, 0.22);
            setNightEmissive(matByName.mat_fa_led, glow, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const rSkirtTop = Math.max(pelvisW * 0.51, 0.148 * S * buildWidth);
    const skirtProfile = [
        [0, -0.22 * S],
        [rSkirtTop * 1.06, -0.22 * S],
        [rSkirtTop * 1.09, -0.11 * S],
        [rSkirtTop * 1.03, 0.02 * S],
        [rSkirtTop * 0.96, 0.095 * S],
        [0, 0.095 * S]
    ];
    const skirtGeo = makeLatheProfile(skirtProfile, 22, [1.0, 1.0, (pelvisD / Math.max(0.1, pelvisW)) * 1.04]);
    const skirtMesh = markNamedPart(makeMesh('uniform_skirt', skirtGeo, matSuit));
    skirtMesh.position.set(0, 0.0, 0);
    trunk.hipsPivot.add(skirtMesh);
    skirtGeo.dispose();

    const hemTrimGeo = makeLatheProfile([
        [0, -0.228 * S],
        [rSkirtTop * 1.075, -0.228 * S],
        [rSkirtTop * 1.075, -0.212 * S],
        [0, -0.212 * S]
    ], 22, [1.0, 1.0, (pelvisD / Math.max(0.1, pelvisW)) * 1.04]);
    const hemTrim = makeMesh('skirt_hem_trim', hemTrimGeo, matScarf);
    trunk.hipsPivot.add(hemTrim);
    hemTrimGeo.dispose();

    const pleatGeo = makeRoundedBox(0.042 * S, 0.17 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const pleatMesh = makeMesh('skirt_back_pleat', pleatGeo, matSuit);
    pleatMesh.position.set(0, -0.125 * S, -(pelvisD * 0.54));
    trunk.hipsPivot.add(pleatMesh);
    pleatGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('fa_shirt_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const blazerGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 38, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    const blazerMesh = markNamedPart(makeMesh('fa_blazer_shell', blazerGeo, matSuit));
    trunk.torsoPivot.add(blazerMesh);
    blazerGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.115 * S, {
        overOuterGarment: true, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('fa_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.020 * S, 0.007 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('fa_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const btnGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 8);
    btnGeo.rotateX(Math.PI * 0.5);
    for (const [rowIdx, by] of [0.16 * S, 0.25 * S].entries()) {
        for (const [colIdx, ang] of [-0.34, 0.34].entries()) {
            const p = torsoSpec.evalOuterSurfaceAt(by, ang, 0.004 * S);
            const btn = makeMesh(`blazer_btn_${rowIdx}_${colIdx}`, btnGeo, matBrass, false);
            btn.position.set(p[0], p[1], p[2]);
            btn.rotation.y = ang;
            trunk.torsoPivot.add(btn);
        }
    }
    btnGeo.dispose();

    const backTabY = 0.18 * S;
    const backTabPos = torsoSpec.evalOuterSurfaceAt(backTabY, Math.PI, 0.004 * S);
    const backTabGeo = makeRoundedBox(0.14 * S * buildWidth, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const backTab = makeMesh('blazer_back_tab', backTabGeo, matSuit);
    backTab.position.set(backTabPos[0], backTabPos[1], backTabPos[2]);
    trunk.torsoPivot.add(backTab);
    backTabGeo.dispose();

    const backBtnGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 8);
    backBtnGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const bBtn = makeMesh(`blazer_back_btn_${sgn > 0 ? 'l' : 'r'}`, backBtnGeo, matBrass, false);
        bBtn.position.set(sgn * 0.048 * S * buildWidth, backTabPos[1], backTabPos[2] - 0.008 * S);
        trunk.torsoPivot.add(bBtn);
    }
    backBtnGeo.dispose();

    const wingPos = torsoSpec.evalOuterSurfaceAt(0.325 * S, 0.44, 0.006 * S);
    const wingGroup = K.makeGroup('aviation_wing_badge');
    wingGroup.position.set(wingPos[0], trunk.toUpperTorsoY(wingPos[1]), wingPos[2]);
    wingGroup.rotation.y = 0.44;
    trunk.upperTorsoHost.add(wingGroup);

    const wingCoreGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    wingGroup.add(makeMesh('wing_badge_core', wingCoreGeo, matBrass, false));
    wingCoreGeo.dispose();
    const wingLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const wingLed = makeMesh('wing_badge_led', wingLedGeo, matLed, false);
    wingLed.position.set(0, 0, 0.004 * S);
    wingGroup.add(wingLed);
    wingLedGeo.dispose();
    const wingBladeGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.008 * S, 0.003 * S, 2, 2.4, 0.85);
    for (const sgn of [-1, 1]) {
        const wb = makeMesh(`wing_badge_${sgn > 0 ? 'l' : 'r'}`, wingBladeGeo, matBrass, false);
        wb.position.set(sgn * 0.022 * S, 0.003 * S, 0);
        wb.rotation.z = sgn * 0.18;
        wingGroup.add(wb);
    }
    wingBladeGeo.dispose();

    const tagPos = torsoSpec.evalOuterSurfaceAt(0.275 * S, 0.42, 0.006 * S);
    const tagGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.010 * S, 0.003 * S, 2, 2.5);
    const tagMesh = makeMesh('crew_name_tag', tagGeo, matBrass, false);
    tagMesh.position.set(tagPos[0], trunk.toUpperTorsoY(tagPos[1]), tagPos[2]);
    tagMesh.rotation.y = 0.42;
    trunk.upperTorsoHost.add(tagMesh);
    tagGeo.dispose();
    mountSurfaceDecal('crew_name_tag_decal', tagMesh, matNameTagDecal, [0.050 * S, 0.023 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagMesh
    });

    const pouchPos = [-pelvisW * 0.52, -0.02 * S, 0.015 * S];
    const pouchGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.072 * S, 0.010 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.08;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.076 * S, 0.008 * S, 2, 2.4);
    const flapMesh = makeMesh('hip_pouch_flap_r', flapGeo, matSuit);
    flapMesh.position.set(pouchPos[0] - 0.003 * S, pouchPos[1] + 0.036 * S, pouchPos[2]);
    flapMesh.rotation.z = -0.08;
    trunk.hipsPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.4);
    const claspMesh = makeMesh('hip_pouch_clasp_r', claspGeo, matBrass, false);
    claspMesh.position.set(pouchPos[0] - 0.022 * S, pouchPos[1] + 0.022 * S, pouchPos[2]);
    trunk.hipsPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchLedGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const pouchLed = makeMesh('hip_pouch_led_r', pouchLedGeo, matLed, false);
    pouchLed.position.set(pouchPos[0] - 0.018 * S, pouchPos[1] + 0.046 * S, pouchPos[2] + 0.022 * S);
    trunk.hipsPivot.add(pouchLed);
    pouchLedGeo.dispose();

    const rNeck = 0.056 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck, rNeck * 1.10, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.076 * S, 0.028 * S],
        [0.068 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 18);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const backCollarGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.4);
    const backCollar = makeMesh('blazer_collar_back', backCollarGeo, matSuit);
    backCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), -0.058 * S);
    backCollar.rotation.x = 0.18;
    trunk.upperTorsoHost.add(backCollar);
    backCollarGeo.dispose();

    const epGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.048 * S, 0.005 * S, 2, 2.4);
    const epBarGeo = makeRoundedBox(0.010 * S, 0.012 * S, 0.044 * S, 0.002 * S, 2, 2.4);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const epBase = makeMesh(`epaulette_${side}`, epGeo, matSuit);
        epBase.position.set(sgn * (L.shoulderHalfW - 0.032 * S), trunk.toUpperTorsoY(L.torsoH - 0.006 * S), -0.004 * S);
        epBase.rotation.z = -sgn * 0.14;
        trunk.upperTorsoHost.add(epBase);
        for (const [bIdx, bx] of [-0.016 * S, 0.008 * S].entries()) {
            const bar = makeMesh(`epaulette_bar_${side}_${bIdx}`, epBarGeo, matBrass, false);
            bar.position.set(sgn * (L.shoulderHalfW - 0.032 * S) + sgn * bx, trunk.toUpperTorsoY(L.torsoH + 0.003 * S), -0.004 * S);
            bar.rotation.z = -sgn * 0.14;
            trunk.upperTorsoHost.add(bar);
        }
    }
    epGeo.dispose();
    epBarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'topknot', matHair, {
        hasAhoge: false, hasTail: false, claspMat: matScarf
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'pillbox_hat') {
        const hatAnchor = evalVinylHeadPoint(L.headH, 14, 72, 0.004 * S);
        const hatGroup = K.makeGroup('pillbox_hat_group');
        hatGroup.position.set(hatAnchor[0], L.headH * 0.46 + hatAnchor[1], hatAnchor[2]);
        hatGroup.rotation.set(0.16, 0.12, -0.22);
        trunk.headPivot.add(hatGroup);

        const rHat = 0.118 * S;
        const hatBodyGeo = makeLatheProfile([
            [0, -0.018 * S],
            [rHat * 1.04, -0.018 * S],
            [rHat * 1.02, 0.038 * S],
            [rHat * 0.92, 0.072 * S],
            [rHat * 0.72, 0.082 * S],
            [0, 0.082 * S]
        ], 20, [1.0, 1.0, 1.08]);
        hatGroup.add(markNamedPart(makeMesh('fa_pillbox_hat', hatBodyGeo, matSuit)));
        hatBodyGeo.dispose();

        const hatBandGeo = makeLatheProfile([
            [0, -0.008 * S],
            [rHat * 1.08, -0.008 * S],
            [rHat * 1.07, 0.018 * S],
            [0, 0.018 * S]
        ], 20, [1.0, 1.0, 1.08]);
        hatGroup.add(makeMesh('fa_hat_band', hatBandGeo, matScarf));
        hatBandGeo.dispose();

        const hatPipingGeo = makeLatheProfile([
            [0, 0.068 * S],
            [rHat * 0.95, 0.068 * S],
            [rHat * 0.91, 0.078 * S],
            [0, 0.078 * S]
        ], 20, [1.0, 1.0, 1.08]);
        hatGroup.add(makeMesh('fa_hat_piping', hatPipingGeo, matBrass, false));
        hatPipingGeo.dispose();

        const hatEmblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
        const hatEmblem = makeMesh('fa_hat_emblem', hatEmblemGeo, matBrass, false);
        hatEmblem.position.set(0, 0.036 * S, rHat * 1.06);
        hatGroup.add(hatEmblem);
        hatEmblemGeo.dispose();

        const hatLedGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.4);
        const hatLed = makeMesh('fa_hat_led', hatLedGeo, matLed, false);
        hatLed.position.set(0, 0.036 * S, rHat * 1.12);
        hatGroup.add(hatLed);
        hatLedGeo.dispose();
    } else if (headgearStyle === 'comms_headset') {
        const hsGroup = K.makeGroup('comms_headset_group');
        hsGroup.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hsGroup);

        const bandPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = i / 8;
            const az = -90 + t * 180;
            const el = Math.sin(t * Math.PI) * 86;
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.018 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.012 * S, 18, 8, { profile: 'strap', aspect: 0.45 });
        hsGroup.add(markNamedPart(makeMesh('fa_headset_band', bandGeo, matLeather)));
        bandGeo.dispose();

        const rCup = 0.044 * S;
        const cupGeo = new THREE.CylinderGeometry(rCup, rCup * 0.92, 0.028 * S, 14);
        cupGeo.rotateZ(Math.PI * 0.5);
        const padGeo = new THREE.CylinderGeometry(rCup * 1.06, rCup * 1.06, 0.016 * S, 14);
        padGeo.rotateZ(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.008 * S);
            const cup = makeMesh(`fa_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matSuit);
            cup.position.set(earPt[0] + sgn * 0.012 * S, earPt[1], earPt[2]);
            hsGroup.add(cup);
            const pad = makeMesh(`fa_earpad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matLeather);
            pad.position.set(earPt[0], earPt[1], earPt[2]);
            hsGroup.add(pad);
        }
        cupGeo.dispose();
        padGeo.dispose();

        const earL = evalVinylHeadPoint(L.headH, 90, -4, 0.022 * S);
        const cheekL = evalVinylHeadPoint(L.headH, 48, -22, 0.026 * S);
        const mouthTip = evalVinylHeadPoint(L.headH, 14, -26, 0.028 * S);
        const boomGeo = makeTaperedTube([earL, cheekL, mouthTip], [0.007 * S, 0.005 * S, 0.005 * S], 12, 6);
        hsGroup.add(makeMesh('fa_mic_boom', boomGeo, matBrass, false));
        boomGeo.dispose();

        const micTipGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const micTip = makeMesh('fa_mic_tip', micTipGeo, matLeather, false);
        micTip.position.set(mouthTip[0], mouthTip[1], mouthTip[2]);
        hsGroup.add(micTip);
        micTipGeo.dispose();

        const hsLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.4);
        const hsLed = makeMesh('fa_headset_led', hsLedGeo, matLed, false);
        hsLed.position.set(earL[0] + 0.010 * S, earL[1] + 0.012 * S, earL[2] + 0.014 * S);
        hsGroup.add(hsLed);
        hsLedGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(
            `sleeve_cuff_${side}`,
            makeConformedLimbCuff(arm, { yStartFrac: 0.56, yEndFrac: 0.88, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.006 * S }),
            matSuit
        ));
        arm.lowerAttachFrame.add(makeMesh(
            `rank_stripe_${side}`,
            makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.80, clearance: 0.017 * S, flareTop: 0.004 * S, flareBot: 0.004 * S }),
            matBrass, false
        ));
        arm.lowerAttachFrame.add(makeMesh(
            `shirt_cuff_${side}`,
            makeConformedLimbCuff(arm, { yStartFrac: 0.86, yEndFrac: 0.96, clearance: 0.008 * S, flareTop: 0.002 * S, flareBot: 0.004 * S }),
            matShirt
        ));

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
        const leg = makeSkinnedLimb(`leg_${side}`, matStocking, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, bootH: 0.095 * S, scale: S, hasBuckle: true, hasToeCap: true });
    }

    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matScarf, {
            scale: S, side: 'l', frontDrapeLen: 0.16 * S, tailLen: 0.22 * S, tasselMat: matBrass
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, -0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_fa_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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