// Asset: alpine_ski_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted knit alpine balaclava ski mask with ribbed collar, stitched emblem, optional pom-pom & flip-up ski goggles.

export const meta = {
    id: 'alpine_ski_mask',
    name: 'Alpine Knit Ski Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_up_goggles'],
    sceneTags: ['ski_mask', 'balaclava', 'wearable', 'winter', 'headgear', 'goggles'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_crimson', options: ['alpine_crimson', 'arctic_navy', 'tactical_charcoal'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.98, max: 1.14, step: 0.04 },
        hasGoggles: { type: 'boolean', group: 'structure', default: true },
        hasPomPom: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Hero',
            values: { colorway: 'alpine_crimson', fitClearance: 1.04, hasGoggles: true, hasPomPom: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Balaclava',
            values: { colorway: 'tactical_charcoal', fitClearance: 0.98, hasGoggles: false, hasPomPom: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Expedition Fit',
            values: { colorway: 'arctic_navy', fitClearance: 1.14, hasGoggles: true, hasPomPom: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Slope Patrol',
            values: { colorway: 'arctic_navy', fitClearance: 1.04, hasGoggles: true, hasPomPom: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Goggles Up Rest',
            values: { colorway: 'alpine_crimson', fitClearance: 1.08, hasGoggles: true, hasPomPom: false, openAmount: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alpine_winter_backpack', 'insulated_ski_gloves', 'retro_snow_goggles', 'carved_wooden_skis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_crimson', 'arctic_navy', 'tactical_charcoal'], 'alpine_crimson');
    const fitClearance = clamp(options.fitClearance, 0.98, 1.14, 1.04);
    const hasGoggles = options.hasGoggles !== undefined ? Boolean(options.hasGoggles) : true;
    const hasPomPom = options.hasPomPom !== undefined ? Boolean(options.hasPomPom) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasGoggles, hasPomPom, openAmount, nightMode, scale: S });

    const PALETTES = {
        alpine_crimson: {
            knit: '#C93B4B', trim: '#FFF6E5', liner: '#2B2F36',
            frame: '#3A414A', lens: '#FF9E2C', strap: '#2E333B',
            leather: '#5A3A22', metal: '#D4A24C', led: '#FF9E2C', badgeBg: '#2E333B'
        },
        arctic_navy: {
            knit: '#2B4C7E', trim: '#EEF5FB', liner: '#222831',
            frame: '#EEF5FB', lens: '#00E5FF', strap: '#1E2D44',
            leather: '#6E4726', metal: '#B8C4D0', led: '#00E5FF', badgeBg: '#1B2E4B'
        },
        tactical_charcoal: {
            knit: '#3A414A', trim: '#525964', liner: '#1F2329',
            frame: '#2E333B', lens: '#FF9E2C', strap: '#262B32',
            leather: '#4B3A2C', metal: '#9AA4B0', led: '#00E5FF', badgeBg: '#242930'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 0.0
    });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headCenterY: -0.42 * S * 0.48,
        expandBase: 1.08 * fitClearance,
        crownExpand: 1.12 * fitClearance,
        sideExpand: 1.09 * fitClearance,
        backExpand: 1.10 * fitClearance,
        wallThick: 0.014 * S,
        rNeckInner: Math.max(0.112 * S, (clr.innerRx || 0.16 * S) * 0.64),
        rNeckOuter: Math.max(0.145 * S, (clr.innerRx || 0.16 * S) * 0.80),
        neckTopY: -0.42 * S * 0.48 - 0.42 * S * 0.37,
        neckBotY: -0.42 * S * 0.48 - 0.42 * S * 0.68,
        visorPivotY: -0.42 * S * 0.48 + 0.42 * S * 0.08,
        visorPivotZ: 0.012 * S,
        openRad: openAmount * (72 * Math.PI / 180)
    });

    const matKnit = makeMat('mat_knit_primary', 'cloth_accent', {
        color: pal.knit, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', normalScale: 0.85, weathering: 'none'
    });
    const matTrim = makeMat('mat_knit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.75, weathering: 'none'
    });
    const matLiner = makeMat('mat_fleece_liner', 'primary_surface', {
        color: pal.liner, roughness: 0.92, metalness: 0.0, microKind: 'cloth', normalScale: 0.55, weathering: 'none'
    });
    const matFrame = makeMat('mat_goggle_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.05, microKind: 'rubber', normalScale: 0.45, weathering: 'subtle'
    });
    const matStrap = makeMat('mat_goggle_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth', normalScale: 0.6, weathering: 'none'
    });
    const matLeather = makeMat('mat_leather_tab', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', normalScale: 0.65, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matLens = makeMat('mat_goggle_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.24, hdrMetalness: 0.42,
        transparent: true, opacity: 0.70, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_emissive_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_alpine_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 36);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.68);
        ctx.lineTo(w * 0.44, h * 0.28);
        ctx.lineTo(w * 0.56, h * 0.48);
        ctx.lineTo(w * 0.68, h * 0.34);
        ctx.lineTo(w * 0.82, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.led;
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.24, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALPINE', w * 0.5, h * 0.84, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
        if (matByName.mat_knit_primary) matByName.mat_knit_primary.color.set(p.knit);
        if (matByName.mat_knit_trim) matByName.mat_knit_trim.color.set(p.trim);
        if (matByName.mat_fleece_liner) matByName.mat_fleece_liner.color.set(p.liner);
        if (matByName.mat_goggle_frame) matByName.mat_goggle_frame.color.set(p.frame);
        if (matByName.mat_goggle_strap) matByName.mat_goggle_strap.color.set(p.strap);
        if (matByName.mat_leather_tab) matByName.mat_leather_tab.color.set(p.leather);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.metal);
        if (matByName.mat_goggle_lens) matByName.mat_goggle_lens.color.set(p.lens);
        if (matByName.mat_emissive_led) {
            matByName.mat_emissive_led.color.set(p.led);
            setDayEmissive(matByName.mat_emissive_led, p.led, 0.18);
            setNightEmissive(matByName.mat_emissive_led, p.led, 1.35);
        }
    });

    const evalShellPt = (azDeg, elDeg, extraOffset = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const rxScale = L.sideExpand;
        const ryScale = elDeg > 0 ? L.crownExpand : L.expandBase;
        const rzScale = Math.abs(azDeg) > 95 ? L.backExpand : L.expandBase;
        const sx = p[0] * rxScale;
        const sy = p[1] * ryScale;
        const sz = p[2] * rzScale;
        const len = Math.hypot(sx, sy, sz) || 1;
        return [
            sx + (sx / len) * extraOffset,
            L.headCenterY + sy + (sy / len) * extraOffset,
            sz + (sz / len) * extraOffset
        ];
    };

    // 1. Primary Knit Balaclava Shell & Inner Thermal Fleece Liner
    const helmCfg = {
        style: 'combat_helm',
        expand: L.expandBase,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 48,
        faceTopElevDeg: 22,
        faceBotElevDeg: -10,
        aperturePower: 2.6,
        chinGuard: true,
        bottomCutRatio: -0.56,
        cheekDropDeg: 18,
        napeDropDeg: 24,
        rimBevel: 0.008 * S,
        browPeak: 0.005 * S
    };
    const maskShell = markNamedPart(makeMesh('ski_mask_shell', makeHelmetShell(L.headH, helmCfg), matKnit));
    maskShell.position.set(0, L.headCenterY, 0);
    animGroup.add(maskShell);

    const linerCfg = {
        ...helmCfg,
        expand: L.expandBase - 0.025,
        crownExpand: L.crownExpand - 0.025,
        sideExpand: L.sideExpand - 0.025,
        backExpand: L.backExpand - 0.025,
        wallThick: 0.006 * S,
        faceOpenHalfWDeg: 50,
        faceTopElevDeg: 24,
        faceBotElevDeg: -12
    };
    const innerLiner = makeMesh('mask_inner_liner', makeHelmetShell(L.headH, linerCfg), matLiner);
    innerLiner.position.set(0, L.headCenterY, 0);
    animGroup.add(innerLiner);

    // 2. Ribbed Knit Neck Gaiter Collar (Watertight Closed-Loop Lathe)
    const neckPts = [
        [L.rNeckInner, L.neckBotY + 0.008 * S],
        [L.rNeckOuter + 0.010 * S, L.neckBotY],
        [L.rNeckOuter + 0.014 * S, L.neckBotY + 0.028 * S],
        [L.rNeckOuter + 0.004 * S, (L.neckBotY + L.neckTopY) * 0.5],
        [L.rNeckOuter - 0.002 * S, L.neckTopY],
        [L.rNeckInner + 0.004 * S, L.neckTopY + 0.006 * S],
        [L.rNeckInner, L.neckTopY - 0.010 * S],
        [L.rNeckInner, L.neckBotY + 0.008 * S]
    ];
    const neckGaiter = markNamedPart(makeMesh('mask_neck_gaiter', makeLatheProfile(neckPts, 24, [1.0, 1.0, 1.08]), matKnit));
    animGroup.add(neckGaiter);

    for (let i = 0; i < 2; i++) {
        const yRib = L.neckBotY + (0.024 + i * 0.036) * S;
        const rRib = L.rNeckOuter + (i === 0 ? 0.015 : 0.009) * S;
        const ringPts = [];
        for (let k = 0; k < 20; k++) {
            const ang = (k / 20) * Math.PI * 2;
            ringPts.push([Math.sin(ang) * rRib, yRib, Math.cos(ang) * rRib * 1.08]);
        }
        const ribMesh = makeMesh(`mask_neck_rib_${i + 1}`, makeTaperedTube(ringPts, 0.0085 * S, 24, 8, { closed: true }), matTrim);
        animGroup.add(ribMesh);
    }

    // 3. Eye-Aperture Ribbed Knit Trim & Reflective Brow Piping
    const eyeTopPts = [];
    const eyeBotPts = [];
    for (let i = 0; i <= 10; i++) {
        const az = -48 + i * 9.6;
        eyeTopPts.push(evalShellPt(az, 22.5, 0.007 * S));
        eyeBotPts.push(evalShellPt(az, -10.5, 0.007 * S));
    }
    animGroup.add(markNamedPart(makeMesh('mask_eye_trim_top', makeTaperedTube(eyeTopPts, 0.0085 * S, 16, 8), matTrim)));
    animGroup.add(makeMesh('mask_eye_trim_bot', makeTaperedTube(eyeBotPts, 0.0085 * S, 16, 8), matTrim));

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sidePts = [];
        for (let k = 0; k <= 6; k++) {
            const el = -10.5 + k * 5.5;
            sidePts.push(evalShellPt(sgn * 48, el, 0.007 * S));
        }
        animGroup.add(makeMesh(`mask_eye_trim_${sideTag}`, makeTaperedTube(sidePts, 0.008 * S, 10, 8), matTrim));
        void idx;
    }

    const browPipingPts = [];
    for (let i = 0; i <= 10; i++) {
        const az = -54 + i * 10.8;
        browPipingPts.push(evalShellPt(az, 33, 0.008 * S));
    }
    animGroup.add(makeMesh('mask_brow_piping', makeTaperedTube(browPipingPts, 0.0045 * S, 16, 6), matLed, false));

    // 4. Sculpted Mouth Breathing Panel & Ribbed Vents
    const mouthPt = evalShellPt(0, -34, 0.006 * S);
    const mouthPatch = markNamedPart(makeMesh('mask_mouth_patch', makeRoundedBox(0.088 * S, 0.056 * S, 0.018 * S, 0.008 * S, 2, 2.5), matLiner));
    mouthPatch.position.set(mouthPt[0], mouthPt[1], mouthPt[2]);
    mouthPatch.rotation.x = 0.34;
    animGroup.add(mouthPatch);

    for (let i = 0; i < 3; i++) {
        const vent = makeMesh(`mask_mouth_vent_${i + 1}`, makeRoundedBox(0.058 * S, 0.007 * S, 0.008 * S, 0.003 * S, 2, 2.4), matTrim);
        vent.position.set(mouthPt[0], mouthPt[1] + (1 - i) * 0.014 * S, mouthPt[2] + 0.008 * S);
        vent.rotation.x = 0.34;
        animGroup.add(vent);
    }

    // 5. Crown Knit Panel Seams (4-View Top & Back Polish)
    const seamFbPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const el = 34 + t * 112;
        const az = el <= 90 ? 0 : 180;
        const mappedEl = el <= 90 ? el : 180 - el;
        seamFbPts.push(evalShellPt(az, mappedEl, 0.006 * S));
    }
    animGroup.add(makeMesh('mask_crown_seam_fb', makeTaperedTube(seamFbPts, 0.006 * S, 18, 6), matTrim));

    const seamLrPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const ang = -62 + t * 124;
        const az = ang >= 0 ? 90 : -90;
        const el = 90 - Math.abs(ang);
        seamLrPts.push(evalShellPt(az, el, 0.006 * S));
    }
    animGroup.add(makeMesh('mask_crown_seam_lr', makeTaperedTube(seamLrPts, 0.006 * S, 18, 6), matTrim));

    // 6. Back Nape Cinch Tab & Brass Cord Toggle (Back-3/4 Focal Detail)
    const napePt = evalShellPt(180, -34, 0.008 * S);
    const napeTab = markNamedPart(makeMesh('mask_nape_tab', makeRoundedBox(0.056 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matLeather));
    napeTab.position.set(napePt[0], napePt[1], napePt[2]);
    napeTab.rotation.x = -0.25;
    animGroup.add(napeTab);

    const napeToggle = makeMesh('mask_nape_toggle', makeRoundedBox(0.022 * S, 0.022 * S, 0.020 * S, 0.007 * S, 2, 2.5), matMetal);
    napeToggle.position.set(napePt[0], napePt[1] - 0.004 * S, napePt[2] - 0.012 * S);
    animGroup.add(napeToggle);

    // 7. Asymmetric Woven Alpine Brand Patch + Surface Decal (Left Forehead/Temple)
    const badgePt = evalShellPt(38, 42, 0.008 * S);
    const brandPatch = markNamedPart(makeMesh('mask_brand_patch', makeRoundedBox(0.058 * S, 0.058 * S, 0.012 * S, 0.005 * S, 2, 2.4), matLeather));
    brandPatch.position.set(badgePt[0], badgePt[1], badgePt[2]);
    brandPatch.rotation.set(-0.48, 0.58, -0.14);
    animGroup.add(brandPatch);

    mountSurfaceDecal('mask_brand_decal', brandPatch, matBadgeDecal, [0.050 * S, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: brandPatch
    });

    // 8. Optional Crown Yarn Pom-Pom
    if (hasPomPom) {
        const crownPt = evalShellPt(180, 86, 0.004 * S);
        const pomCollar = makeMesh('mask_pom_collar', makeRoundedBox(0.038 * S, 0.018 * S, 0.038 * S, 0.007 * S, 2, 2.5), matMetal);
        pomCollar.position.set(crownPt[0], crownPt[1] + 0.006 * S, crownPt[2]);
        animGroup.add(pomCollar);

        const pomCenterY = crownPt[1] + 0.048 * S;
        const pomCore = markNamedPart(makeMesh('mask_pom_core', makeSmoothBlob(0.048 * S, { wSeg: 14, hSeg: 12, amp: 0.14, freq: 3.6, seed: 41 }), matTrim));
        pomCore.position.set(crownPt[0], pomCenterY, crownPt[2]);
        animGroup.add(pomCore);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + 0.35;
            const tuft = makeMesh(`mask_pom_tuft_${i + 1}`, makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 4.0, seed: 50 + i }), i % 2 === 0 ? matKnit : matTrim);
            tuft.position.set(
                crownPt[0] + Math.cos(ang) * 0.026 * S,
                pomCenterY + (rand() - 0.5) * 0.014 * S,
                crownPt[2] + Math.sin(ang) * 0.026 * S
            );
            animGroup.add(tuft);
        }
    }

    // 9. Articulated Flip-Up Ski Goggles Pivot (Zeroed Rest Pose)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'goggle_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorHost = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openRad, 0, 0] });

    if (hasGoggles) {
        const pivotRelHead = [0, L.visorPivotY - L.headCenterY, L.visorPivotZ];
        const goggleLensGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'combat_goggle',
            visorThick: 0.012 * S,
            seatInset: -0.012 * S,
            domeBulge: 0.024 * S,
            faceOpenHalfWDeg: 48,
            faceTopElevDeg: 22,
            faceBotElevDeg: -10,
            pivotOrigin: pivotRelHead
        });
        const goggleLens = markNamedPart(makeMesh('goggle_lens', goggleLensGeo, matLens, false));
        visorHost.add(goggleLens);

        const toVisorLocal = (pt) => [pt[0], pt[1] - L.visorPivotY, pt[2] - L.visorPivotZ];
        const gTopPts = [];
        const gBotPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -49 + i * 9.8;
            gTopPts.push(toVisorLocal(evalShellPt(az, 23, 0.022 * S)));
            gBotPts.push(toVisorLocal(evalShellPt(az, -11, 0.022 * S)));
        }
        visorHost.add(markNamedPart(makeMesh('goggle_frame_top', makeTaperedTube(gTopPts, 0.0115 * S, 16, 8), matFrame)));
        visorHost.add(makeMesh('goggle_frame_bot', makeTaperedTube(gBotPts, 0.0115 * S, 16, 8), matFrame));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const gSidePts = [];
            for (let k = 0; k <= 6; k++) {
                const el = -11 + k * 5.66;
                gSidePts.push(toVisorLocal(evalShellPt(sgn * 49, el, 0.022 * S)));
            }
            visorHost.add(makeMesh(`goggle_frame_${sideTag}`, makeTaperedTube(gSidePts, 0.011 * S, 10, 8), matFrame));

            const ventPt = toVisorLocal(evalShellPt(sgn * 22, 24.5, 0.024 * S));
            const vent = makeMesh(`goggle_vent_${sideTag}`, makeRoundedBox(0.044 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4), matMetal);
            vent.position.set(ventPt[0], ventPt[1], ventPt[2]);
            vent.rotation.y = sgn * 0.34;
            visorHost.add(vent);

            const outPt = toVisorLocal(evalShellPt(sgn * 58, 6, 0.020 * S));
            const outrigger = markNamedPart(makeMesh(`goggle_outrigger_${sideTag}`, makeRoundedBox(0.022 * S, 0.042 * S, 0.036 * S, 0.006 * S, 2, 2.5), matFrame));
            outrigger.position.set(outPt[0], outPt[1], outPt[2]);
            outrigger.rotation.y = sgn * 0.92;
            visorHost.add(outrigger);

            const rivet = makeMesh(`goggle_rivet_${sideTag}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.4), matMetal);
            rivet.position.set(outPt[0] + sgn * 0.011 * S, outPt[1] + 0.008 * S, outPt[2]);
            visorHost.add(rivet);

            const led = makeMesh(`goggle_led_${sideTag}`, makeRoundedBox(0.008 * S, 0.014 * S, 0.008 * S, 0.003 * S, 2, 2.4), matLed, false);
            led.position.set(outPt[0] + sgn * 0.012 * S, outPt[1] - 0.008 * S, outPt[2] + 0.005 * S);
            visorHost.add(led);
        }

        // Elastic Goggle Strap Wrapping Around Back of Ski Mask
        const strapPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = 56 + (i / 18) * 248;
            const normAz = az > 180 ? az - 360 : az;
            strapPts.push(evalShellPt(normAz, 6, 0.013 * S));
        }
        animGroup.add(markNamedPart(makeMesh('goggle_strap_band', makeTaperedTube(strapPts, 0.018 * S, 26, 8, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] }), matStrap)));

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const bPt = evalShellPt(sgn * 105, 6, 0.016 * S);
            const buckle = makeMesh(`goggle_strap_buckle_${sideTag}`, makeRoundedBox(0.014 * S, 0.042 * S, 0.024 * S, 0.004 * S, 2, 2.4), matMetal);
            buckle.position.set(bPt[0], bPt[1], bPt[2]);
            animGroup.add(buckle);
        }

        const keeperPt = evalShellPt(180, 6, 0.016 * S);
        const keeper = makeMesh('goggle_strap_keeper', makeRoundedBox(0.036 * S, 0.046 * S, 0.016 * S, 0.005 * S, 2, 2.4), matLeather);
        keeper.position.set(keeperPt[0], keeperPt[1], keeperPt[2]);
        animGroup.add(keeper);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'hide_hair' });
    addAutoCollider([maskShell, neckGaiter], { name: 'col_ski_mask_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    if (hasGoggles) {
        addAutoCollider([visorHost], { name: 'col_ski_goggles', type: 'box', parentNode: visorPivot, layer: 'equipment' });
    }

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