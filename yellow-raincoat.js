// Asset: yellow_raincoat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi waterproof yellow raincoat cape & articulated hood (cape_gear · aquatic_flyer)
// Layout: Back-mount (+Z outer, -Z mount face, -X anatomical Left, +X anatomical Right) with host-envelope clearance

export const meta = {
    id: 'yellow_raincoat',
    name: 'Yellow Raincoat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'weather_gear', 'hooded_cloak'],
    sceneTags: ['raincoat', 'cape', 'wearable', 'rain', 'cozy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'harbor_orange', 'mint_drizzle'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        coatLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hoodOpenAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasRainGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Storm Slicker', values: { colorway: 'classic_yellow', pauldronsTier: 1, coatLength: 1.0, hoodOpenAmount: 0.2, hasRainGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cropped Poncho', values: { colorway: 'mint_drizzle', pauldronsTier: 1, coatLength: 0.75, hoodOpenAmount: 0.0, hasRainGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Harbor Coat', values: { colorway: 'harbor_orange', pauldronsTier: 3, coatLength: 1.25, hoodOpenAmount: 1.0, hasRainGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Hi-Vis Drizzle', values: { colorway: 'classic_yellow', pauldronsTier: 2, coatLength: 1.05, hoodOpenAmount: 0.8, hasRainGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Slicker Cape', values: { colorway: 'mint_drizzle', pauldronsTier: 2, coatLength: 1.15, hoodOpenAmount: 0.4, hasRainGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rain_boots_pair', 'clear_dome_umbrella', 'souwester_rain_hat', 'puddle_splash_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'harbor_orange', 'mint_drizzle'], 'classic_yellow');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const coatLength = clamp(options.coatLength, 0.75, 1.25, 1.0);
    const hoodOpenAmount = clamp(options.hoodOpenAmount, 0.0, 1.0, 0.2);
    const hasRainGear = options.hasRainGear !== undefined ? Boolean(options.hasRainGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, coatLength, hoodOpenAmount, hasRainGear, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: { coat: '#F4C430', trim: '#2B3E52', hardware: '#D4A24C', leather: '#4E3624', reflective: '#E8F2F7', beacon: '#FF9E2C', badgeBg: '#2B3E52', badgeFg: '#F4C430' },
        harbor_orange: { coat: '#E8682C', trim: '#2B333E', hardware: '#D4A24C', leather: '#4A3122', reflective: '#EDF5FA', beacon: '#00E5FF', badgeBg: '#2B333E', badgeFg: '#FF9E2C' },
        mint_drizzle: { coat: '#5CC2A6', trim: '#FFF3C4', hardware: '#B8C4D0', leather: '#6E4F35', reflective: '#F2F9FC', beacon: '#FF9E2C', badgeBg: '#2E5B52', badgeFg: '#FFF3C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        headH: 0.40 * S,
        collarHalfW: Math.max(0.22 * S, (clr.collarHalfW || 0.23) * S),
        archLiftY: Math.max(0.035 * S, (clr.shoulderArchLiftY || 0.04) * S),
        backClearZ: Math.max(0.048 * S, (clr.backClearZ || 0.052) * S),
        capeW: Math.max(0.46 * S, (clr.collarHalfW || 0.23) * 2.15 * S),
        capeH: 0.78 * S * coatLength,
        capeThick: 0.016 * S,
        capeCurveZ: 0.068 * S,
        capeSlopeZ: 0.095 * S,
        yokeW: Math.max(0.44 * S, (clr.collarHalfW || 0.23) * 2.02 * S),
        yokeH: 0.14 * S,
        yokeD: 0.055 * S,
        hoodRotX: (1.0 - hoodOpenAmount) * 0.92,
        rSnap: 0.018 * S,
        rCord: 0.006 * S,
        rBeacon: 0.022 * S
    });

    const matCoat = makeMat('mat_coat_primary', 'primary_surface', {
        color: pal.coat, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.28,
        microKind: 'rubber', normalScale: 0.28, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_coat_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.45
    });
    const matHardware = makeMat('mat_coat_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_coat_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', normalScale: 0.4
    });
    const matReflective = makeMat('mat_coat_reflective', 'secondary_trim', {
        color: pal.reflective, roughness: 0.22, metalness: 0.32,
        emissive: '#D8F4FF', emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#D8F4FF', nightEmissiveIntensity: 0.85
    });
    const matBeacon = makeMat('mat_coat_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.5 : 0.15,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('decal_rain_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.055;
        ctx.strokeStyle = pal.badgeFg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#8FD3F4';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.52);
        ctx.bezierCurveTo(cx + rOuter * 0.36, cy - rOuter * 0.02, cx + rOuter * 0.32, cy + rOuter * 0.42, cx, cy + rOuter * 0.44);
        ctx.bezierCurveTo(cx - rOuter * 0.32, cy + rOuter * 0.42, cx - rOuter * 0.36, cy - rOuter * 0.02, cx, cy - rOuter * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cx - rOuter * 0.11, cy + rOuter * 0.04, rOuter * 0.06, rOuter * 0.14, -0.35, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        if (matByName.mat_coat_primary) matByName.mat_coat_primary.color.set(p.coat);
        if (matByName.mat_coat_trim) matByName.mat_coat_trim.color.set(p.trim);
        if (matByName.mat_coat_hardware) matByName.mat_coat_hardware.color.set(p.hardware);
        if (matByName.mat_coat_leather) matByName.mat_coat_leather.color.set(p.leather);
        if (matByName.mat_coat_reflective) {
            matByName.mat_coat_reflective.color.set(p.reflective);
            setDayEmissive(matByName.mat_coat_reflective, '#000000', 0.0);
            setNightEmissive(matByName.mat_coat_reflective, '#D8F4FF', 0.85);
        }
        if (matByName.mat_coat_beacon) {
            matByName.mat_coat_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_coat_beacon, p.beacon, 0.15);
            setNightEmissive(matByName.mat_coat_beacon, p.beacon, 1.5);
        }
    });

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.archLiftY, L.backClearZ], {
        role: 'collar_mount', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const collarPts = [
        [-L.collarHalfW * 0.92, -0.025 * S, -0.085 * S],
        [-L.collarHalfW * 0.84, 0.018 * S, -0.020 * S],
        [-L.collarHalfW * 0.48, 0.042 * S, 0.032 * S],
        [0, 0.048 * S, 0.042 * S],
        [L.collarHalfW * 0.48, 0.042 * S, 0.032 * S],
        [L.collarHalfW * 0.84, 0.018 * S, -0.020 * S],
        [L.collarHalfW * 0.92, -0.025 * S, -0.085 * S]
    ];
    const collarArch = markNamedPart(makeMesh('raincoat_collar_arch', makeTaperedTube(collarPts, [0.028 * S, 0.034 * S, 0.038 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.028 * S], 18, 10, { profile: 'd_trim', aspect: 1.2 }), matCoat));
    collarClaspPivot.add(collarArch);

    const liningPts = collarPts.map((pt) => [pt[0] * 0.92, pt[1] + 0.008 * S, pt[2] - 0.014 * S]);
    const collarLining = makeMesh('raincoat_collar_lining', makeTaperedTube(liningPts, 0.020 * S, 14, 8), matTrim);
    collarClaspPivot.add(collarLining);

    const yokeMesh = markNamedPart(makeMesh('raincoat_shoulder_yoke', makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.020 * S, 2, 2.4, 0.90), matCoat));
    yokeMesh.position.set(0, -0.032 * S, 0.014 * S);
    collarClaspPivot.add(yokeMesh);

    const mountPad = makeMesh('raincoat_mount_pad', makeRoundedBox(L.yokeW * 0.62, 0.095 * S, 0.026 * S, 0.010 * S, 2, 2.4), matTrim);
    mountPad.position.set(0, -0.028 * S, -0.026 * S);
    collarClaspPivot.add(mountPad);

    const snapGeo = makeLatheProfile([[0, 0], [L.rSnap, 0], [L.rSnap * 1.06, 0.006 * S], [L.rSnap * 0.86, 0.013 * S], [0, 0.014 * S]], 12);
    const grommetGeo = makeLatheProfile([[0, 0], [L.rSnap * 0.72, 0], [L.rSnap * 0.72, 0.009 * S], [0, 0.009 * S]], 10);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const tab = makeMesh(`clasp_tab_${side}`, makeRoundedBox(0.056 * S, 0.044 * S, 0.032 * S, 0.011 * S, 2, 2.4), matLeather);
        tab.position.set(sgn * L.collarHalfW * 0.84, -0.022 * S, -0.056 * S);
        tab.rotation.y = sgn * 0.42;
        collarClaspPivot.add(tab);

        const snap = makeMesh(`clasp_snap_${side}`, snapGeo, matHardware);
        snap.position.set(sgn * L.collarHalfW * 0.86, -0.022 * S, -0.042 * S);
        snap.rotation.x = Math.PI * 0.5;
        snap.rotation.z = -sgn * 0.42;
        collarClaspPivot.add(snap);

        const cordPts = [
            [sgn * L.collarHalfW * 0.76, -0.018 * S, -0.068 * S],
            [sgn * L.collarHalfW * 0.79, -0.075 * S, -0.076 * S],
            [sgn * L.collarHalfW * 0.75, -0.145 * S, -0.070 * S]
        ];
        const cord = makeMesh(`hood_drawstring_${side}`, makeTaperedTube(cordPts, L.rCord, 10, 6), matTrim);
        collarClaspPivot.add(cord);

        const aglet = makeMesh(`hood_aglet_${side}`, makeLatheProfile([[0, 0], [L.rCord * 1.6, 0.003 * S], [L.rCord * 1.5, 0.026 * S], [0, 0.028 * S]], 8), matHardware);
        aglet.position.set(sgn * L.collarHalfW * 0.75, -0.168 * S, -0.070 * S);
        collarClaspPivot.add(aglet);
    }

    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', collarClaspPivot, [0, 0.042 * S, 0.015 * S], {
        role: 'hood_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-60, 25] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [L.hoodRotX, 0, 0], pos: [0, 0, 0] });

    const hoodShellGeo = makeHoodShell(L.headH, {
        style: 'nomad_drape',
        expand: 1.15,
        crownExpand: 1.18,
        sideExpand: 1.12,
        backExpand: 1.18,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 42,
        faceBotElevDeg: -34,
        browPeak: 0.032 * S,
        browOverhang: 0.055 * S,
        tailLength: 0.11 * S,
        tailDroop: 0.06 * S,
        neckDrapeDrop: 0.04 * S,
        foldAmp: 0.009 * S,
        foldFreq: 4
    });
    const hoodShell = markNamedPart(makeMesh('raincoat_hood_shell', hoodShellGeo, matCoat));
    hoodShell.position.set(0, L.headH * 0.38, -0.038 * S);
    hoodShell.rotation.y = Math.PI;
    hoodOffset.add(hoodShell);

    const brimPts = [
        [-L.headH * 0.44, L.headH * 0.24, -L.headH * 0.46],
        [-L.headH * 0.36, L.headH * 0.56, -L.headH * 0.52],
        [0, L.headH * 0.72, -L.headH * 0.56],
        [L.headH * 0.36, L.headH * 0.56, -L.headH * 0.52],
        [L.headH * 0.44, L.headH * 0.24, -L.headH * 0.46]
    ];
    const hoodBrim = markNamedPart(makeMesh('raincoat_hood_brim', makeTaperedTube(brimPts, [0.014 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.014 * S], 14, 8, { profile: 'd_trim', aspect: 1.35 }), matCoat));
    hoodOffset.add(hoodBrim);

    const hoodTrimRim = makeMesh('raincoat_hood_lining_rim', makeTaperedTube(brimPts.map((pt) => [pt[0] * 0.93, pt[1] - 0.012 * S, pt[2] + 0.018 * S]), 0.012 * S, 12, 6), matTrim);
    hoodOffset.add(hoodTrimRim);

    const crownSeamPts = [
        [0, L.headH * 0.72, -L.headH * 0.54],
        [0, L.headH * 0.84, -L.headH * 0.14],
        [0, L.headH * 0.74, L.headH * 0.30],
        [0, L.headH * 0.36, L.headH * 0.46]
    ];
    const crownSeam = makeMesh('raincoat_hood_seam', makeTaperedTube(crownSeamPts, 0.011 * S, 12, 6, { profile: 'strap', aspect: 1.8 }), matTrim);
    hoodOffset.add(crownSeam);

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -0.025 * S, 0.018 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 50], z: [-18, 18] }
    }));

    const capeGeo = makeSubdividedSheet(L.capeW, L.capeH, L.capeThick, {
        segX: 12,
        segY: 16,
        topWidthRatio: 0.76,
        bottomWidthRatio: 1.24,
        curveZ: L.capeCurveZ,
        slopeZ: L.capeSlopeZ,
        wrapCurvX: 0.95,
        pleatAmp: 0.012 * S,
        pleatCount: 4,
        centered: false
    });
    const capeRig = bindAutoSkinByAxis('raincoat_cape_body', capeGeo, matCoat, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capePivot
    });
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const boneUpper = capeRig.bones[0];
    const boneMid = capeRig.bones[1] || capeRig.bones[0];
    const boneLower = capeRig.bones[2] || boneMid;

    const stormFlapW = L.capeW * 0.74;
    const stormFlapH = 0.21 * S;
    const stormFlap = markNamedPart(makeMesh('raincoat_back_storm_flap', makeRoundedBox(stormFlapW, stormFlapH, 0.024 * S, 0.010 * S, 2, 2.4, 0.92), matCoat));
    stormFlap.position.set(0, -0.105 * S, 0.044 * S);
    stormFlap.rotation.x = -0.14;
    boneUpper.add(stormFlap);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const ventSnap = makeMesh(`storm_flap_snap_${side}`, snapGeo, matHardware);
        ventSnap.position.set(sgn * stormFlapW * 0.34, -0.175 * S, 0.064 * S);
        ventSnap.rotation.x = Math.PI * 0.5 - 0.14;
        boneUpper.add(ventSnap);
    }

    const hiVisUpper = markNamedPart(makeMesh('hi_vis_stripe_upper', makeRoundedBox(stormFlapW * 0.88, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.4), matReflective));
    hiVisUpper.position.set(0, -0.192 * S, 0.060 * S);
    hiVisUpper.rotation.x = -0.14;
    boneUpper.add(hiVisUpper);

    const hiVisLower = markNamedPart(makeMesh('hi_vis_stripe_lower', makeRoundedBox(L.capeW * 0.92, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), matReflective));
    hiVisLower.position.set(0, -L.capeH * 0.22, 0.095 * S);
    hiVisLower.rotation.x = -0.12;
    boneLower.add(hiVisLower);

    const hemTrimBar = makeMesh('raincoat_hem_trim', makeRoundedBox(L.capeW * 0.98, 0.028 * S, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
    hemTrimBar.position.set(0, -L.capeH * 0.29, 0.102 * S);
    hemTrimBar.rotation.x = -0.12;
    boneLower.add(hemTrimBar);

    mountSurfaceDecal('rain_badge_decal', stormFlap, matBadgeDecal, [0.105 * S, 0.105 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        parent: boneUpper
    });

    if (hasRainGear) {
        const pocketBody = markNamedPart(makeMesh('rain_pocket_l', makeRoundedBox(0.145 * S, 0.155 * S, 0.042 * S, 0.014 * S, 2, 2.4), matCoat));
        pocketBody.position.set(-L.capeW * 0.26, -0.09 * S, 0.088 * S);
        pocketBody.rotation.set(-0.12, -0.24, 0.04);
        boneMid.add(pocketBody);

        const pocketFlap = makeMesh('rain_pocket_flap_l', makeRoundedBox(0.152 * S, 0.046 * S, 0.048 * S, 0.012 * S, 2, 2.4), matTrim);
        pocketFlap.position.set(-L.capeW * 0.26, -0.022 * S, 0.086 * S);
        pocketFlap.rotation.set(-0.12, -0.24, 0.04);
        boneMid.add(pocketFlap);

        const pocketSnap = makeMesh('rain_pocket_snap_l', snapGeo, matHardware);
        pocketSnap.position.set(-L.capeW * 0.268, -0.028 * S, 0.112 * S);
        pocketSnap.rotation.set(Math.PI * 0.5 - 0.12, 0, 0.24);
        boneMid.add(pocketSnap);

        const beaconClip = markNamedPart(makeMesh('safety_beacon_clip_r', makeRoundedBox(0.056 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.4), matLeather));
        beaconClip.position.set(L.yokeW * 0.34, -0.035 * S, 0.044 * S);
        beaconClip.rotation.y = 0.22;
        collarClaspPivot.add(beaconClip);

        const beaconRing = makeMesh('safety_beacon_bezel_r', grommetGeo, matHardware);
        beaconRing.position.set(L.yokeW * 0.345, -0.035 * S, 0.056 * S);
        beaconRing.rotation.set(Math.PI * 0.5, 0, -0.22);
        collarClaspPivot.add(beaconRing);

        const beaconLens = markNamedPart(makeMesh('safety_beacon_lens_r', makeLatheProfile([[0, 0], [L.rBeacon * 0.85, 0], [L.rBeacon * 0.92, 0.008 * S], [L.rBeacon * 0.55, 0.017 * S], [0, 0.020 * S]], 12), matBeacon, false));
        beaconLens.position.set(L.yokeW * 0.348, -0.035 * S, 0.060 * S);
        beaconLens.rotation.set(Math.PI * 0.5, 0, -0.22);
        collarClaspPivot.add(beaconLens);

        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [-L.yokeW * 0.36, -0.055 * S, 0.042 * S], {
            role: 'ribbon_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 45], z: [-25, 25] }
        }));
        const ribbonPts = [
            [0, 0, 0],
            [-0.024 * S, -0.10 * S, 0.026 * S],
            [-0.042 * S, -0.21 * S, 0.048 * S],
            [-0.028 * S, -0.32 * S, 0.064 * S]
        ];
        const ribbonRig = makeSkinnedTube('raincoat_tag_ribbon_l', ribbonPts, [0.015 * S, 0.018 * S, 0.016 * S, 0.011 * S], matTrim, {
            boneCount: 2,
            bonePrefix: 'ribbon_l',
            parent: ribbonPivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 0.35,
            normalHint: [0, 0, 1]
        });
        for (const rBone of ribbonRig.bones) {
            registerJoint(rBone, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-15, 55], z: [-25, 25] }
            });
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_raincoat_collar',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, 0.01 * S, 0.015 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.11 * S, 0.08 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_raincoat_cape',
        type: 'box',
        parentNode: boneMid,
        center: [0, -0.04 * S, 0.065 * S],
        halfExtents: [L.capeW * 0.54, L.capeH * 0.44, 0.075 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}