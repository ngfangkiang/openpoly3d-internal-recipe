// Asset: foam_buoyancy_life_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted SOLAS-grade foam buoyancy PFD with torso-conformed straps, hinged rescue pouch,
// segmented neck collar, quick-release buckles, emergency whistle, and water-activated strobe.

export const meta = {
    id: 'foam_buoyancy_life_vest',
    name: 'Foam Buoyancy Life Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'buoyancy_flotation', 'openable_rescue_pouch'],
    sceneTags: ['life_vest', 'pfd', 'buoyancy', 'rescue', 'maritime', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solas_orange', options: ['solas_orange', 'coast_guard_yellow', 'navy_kayak'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasNeckCollar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SOLAS Offshore Vest', values: { colorway: 'solas_orange', fitClearance: 1.0, strapMode: 'worn', hasNeckCollar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Compact Pack', values: { colorway: 'navy_kayak', fitClearance: 0.9, strapMode: 'tucked', hasNeckCollar: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue PFD', values: { colorway: 'coast_guard_yellow', fitClearance: 1.15, strapMode: 'worn', hasNeckCollar: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Active', values: { colorway: 'solas_orange', fitClearance: 1.05, strapMode: 'worn', hasNeckCollar: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Kayak Vest', values: { colorway: 'navy_kayak', fitClearance: 1.0, strapMode: 'worn', hasNeckCollar: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rescue_life_ring', 'inflatable_rescue_raft', 'maritime_signal_flare', 'waterproof_dry_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solas_orange', 'coast_guard_yellow', 'navy_kayak'], 'solas_orange');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasNeckCollar = options.hasNeckCollar !== undefined ? Boolean(options.hasNeckCollar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, strapMode, hasNeckCollar, openAmount, nightMode, scale: S });

    const PALETTES = {
        solas_orange: { foam: '#F25C19', webbing: '#232A34', reflective: '#D9E3EC', buckle: '#2E3540', whistle: '#FFD23F', strobe: '#FF3B30', flare: '#F59E0B' },
        coast_guard_yellow: { foam: '#F2B705', webbing: '#1F2D3D', reflective: '#E4ECF2', buckle: '#2B3440', whistle: '#FF5A1F', strobe: '#00E5FF', flare: '#EF4444' },
        navy_kayak: { foam: '#245B9E', webbing: '#1E242B', reflective: '#DCE6EF', buckle: '#D4A24C', whistle: '#FF7A2F', strobe: '#FF9E2C', flare: '#F97316' }
    };
    const pal = PALETTES[colorway] || PALETTES.solas_orange;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const torsoHalfW = (clr.torsoHalfW || 0.20) * S * fitClearance;
    const torsoDepth = (clr.torsoDepth || 0.24) * S * fitClearance;
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.21) * S;
    const strapClear = Math.max(0.015 * S, (clr.strapClearance || 0.018) * S);
    const backClearZ = Math.max(0.016 * S, (clr.backClearZ || 0.018) * S);

    const L = strictLayout({
        S,
        torsoHalfW,
        torsoDepth,
        shoulderBridgeY,
        strapClear,
        backClearZ,
        vestH: 0.44 * S,
        vestW: Math.max(0.36 * S, torsoHalfW * 1.88),
        foamThick: 0.068 * S,
        sideGap: 0.012 * S,
        swayPivotY: 0.14 * S,
        dorsalCenterY: -0.04 * S,
        frontCenterY: -0.05 * S,
        frontZ: -(torsoDepth + strapClear + 0.036 * S),
        flankX: torsoHalfW + strapClear + 0.014 * S,
        strapX: torsoHalfW * 0.62,
        pouchW: 0.16 * S,
        pouchH: 0.125 * S,
        pouchD: 0.056 * S,
        collarY: 0.20 * S,
        rStrobe: 0.016 * S,
        rFlare: 0.016 * S,
        rRing: 0.014 * S
    });

    const matFoam = makeMat('mat_foam_shell', 'primary_surface', {
        color: pal.foam, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matReflective = makeMat('mat_reflective', 'metal_hardware', {
        color: pal.reflective, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.82
    });
    const matBuckle = makeMat('mat_buckle', 'metal_hardware', {
        color: pal.buckle, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
    });
    const matWhistle = makeMat('mat_whistle', 'cloth_accent', {
        color: pal.whistle, roughness: 0.42, metalness: 0.04
    });
    const matFlare = makeMat('mat_rescue_flare', 'cloth_accent', {
        color: pal.flare, roughness: 0.46, metalness: 0.06
    });
    const matStrobeLens = makeMat('mat_strobe_lens', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.45, depthWrite: false, side: THREE.FrontSide
    });
    const matStrobeCore = makeMat('mat_strobe_core', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.10,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalSolas = makeCanvasDecal('mat_decal_solas', (ctx, w, h) => {
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F5F8';
        ctx.lineWidth = Math.round(w * 0.032);
        ctx.strokeRect(w * 0.05, h * 0.06, w * 0.90, h * 0.88);
        ctx.fillStyle = '#F25C19';
        ctx.fillRect(w * 0.09, h * 0.12, w * 0.82, h * 0.22);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOLAS 150N', w * 0.5, h * 0.23, w * 0.78);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.fillText('BUOYANCY PFD', w * 0.5, h * 0.54, w * 0.80);
        ctx.fillStyle = '#94A3B8';
        ctx.font = `bold ${Math.round(h * 0.10)}px sans-serif`;
        ctx.fillText('TYPE I · RESCUE', w * 0.5, h * 0.76, w * 0.80);
    }, { width: 512, height: 320, roughness: 0.48, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solas_orange;
        if (matByName.mat_foam_shell) matByName.mat_foam_shell.color.set(p.foam);
        if (matByName.mat_webbing) matByName.mat_webbing.color.set(p.webbing);
        if (matByName.mat_reflective) matByName.mat_reflective.color.set(p.reflective);
        if (matByName.mat_buckle) matByName.mat_buckle.color.set(p.buckle);
        if (matByName.mat_whistle) matByName.mat_whistle.color.set(p.whistle);
        if (matByName.mat_rescue_flare) matByName.mat_rescue_flare.color.set(p.flare);
        if (matByName.mat_strobe_core) {
            matByName.mat_strobe_core.color.set(p.strobe);
            setDayEmissive(matByName.mat_strobe_core, p.strobe, 0.15);
            setNightEmissive(matByName.mat_strobe_core, p.strobe, 1.65);
        }
    });

    // Inner breathable dorsal mounting liner pad anchored on animGroup (back face z >= backClearZ)
    const backLiner = makeMesh('back_liner_pad', makeRoundedBox(L.vestW * 0.86, L.vestH * 0.90, 0.022 * S, 0.008 * S, 2, 2.3), matWebbing);
    backLiner.position.set(0, L.dorsalCenterY, L.backClearZ + 0.011 * S);
    animGroup.add(backLiner);

    // Main articulated dorsal buoyancy pack under pack_sway_pivot (strict -4 deg X cap)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.backClearZ + 0.018 * S], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const dorsalLocalY = L.dorsalCenterY - L.swayPivotY;
    const chamberW = (L.vestW - 0.036 * S) / 3;
    const dorsalCenterZ = L.foamThick * 0.5;

    // 3-chamber quilted dorsal buoyancy foam blocks
    const dorsalCenter = markNamedPart(makeMesh(
        'dorsal_foam_center',
        makeRoundedBox(chamberW * 1.06, L.vestH, L.foamThick, 0.020 * S, 2, 2.45),
        matFoam
    ));
    dorsalCenter.position.set(0, dorsalLocalY, dorsalCenterZ);
    packSwayPivot.add(dorsalCenter);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = sgn < 0 ? 'l' : 'r';
        const sideChamber = makeMesh(
            `dorsal_foam_${sideTag}`,
            makeRoundedBox(chamberW * 0.96, L.vestH * 0.94, L.foamThick * 0.92, 0.019 * S, 2, 2.4),
            matFoam
        );
        sideChamber.position.set(sgn * (chamberW * 1.02), dorsalLocalY - 0.006 * S, dorsalCenterZ - 0.006 * S);
        sideChamber.rotation.y = -sgn * 0.14;
        packSwayPivot.add(sideChamber);

        // Recessed webbing vertical seam strip between chambers
        const seamStrip = makeMesh(
            `dorsal_seam_${sideTag}`,
            makeRoundedBox(0.014 * S, L.vestH * 0.92, L.foamThick * 0.72, 0.004 * S, 2, 2.2),
            matWebbing
        );
        seamStrip.position.set(sgn * (chamberW * 0.52), dorsalLocalY, dorsalCenterZ);
        packSwayPivot.add(seamStrip);

        // Upper-back SOLAS retro-reflective tape strips (proud +0.008 * S)
        const solasBack = makeMesh(
            `solas_strip_back_${sideTag}`,
            makeRoundedBox(chamberW * 0.72, 0.044 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matReflective
        );
        solasBack.position.set(sgn * (chamberW * 1.02), dorsalLocalY + L.vestH * 0.28, dorsalCenterZ + L.foamThick * 0.47);
        solasBack.rotation.y = -sgn * 0.14;
        packSwayPivot.add(solasBack);
        if (idx === 0) markNamedPart(solasBack);
    }

    // Upper & lower nylon binding trim bands stepped cleanly proud of foam
    const dorsalTrimTop = makeMesh('dorsal_trim_top', makeRoundedBox(L.vestW * 0.94, 0.022 * S, L.foamThick + 0.012 * S, 0.007 * S, 2, 2.3), matWebbing);
    dorsalTrimTop.position.set(0, dorsalLocalY + L.vestH * 0.48, dorsalCenterZ);
    const dorsalTrimBot = makeMesh('dorsal_trim_bot', makeRoundedBox(L.vestW * 0.92, 0.022 * S, L.foamThick + 0.012 * S, 0.007 * S, 2, 2.3), matWebbing);
    dorsalTrimBot.position.set(0, dorsalLocalY - L.vestH * 0.48, dorsalCenterZ);
    packSwayPivot.add(dorsalTrimTop, dorsalTrimBot);

    // Rescue grab handle loop at top dorsal edge
    const grabY = dorsalLocalY + L.vestH * 0.44;
    const grabHandle = markNamedPart(makeMesh(
        'rescue_grab_handle',
        makeTaperedTube([
            [-0.068 * S, grabY, dorsalCenterZ],
            [-0.056 * S, grabY + 0.048 * S, dorsalCenterZ + 0.028 * S],
            [0, grabY + 0.060 * S, dorsalCenterZ + 0.036 * S],
            [0.056 * S, grabY + 0.048 * S, dorsalCenterZ + 0.028 * S],
            [0.068 * S, grabY, dorsalCenterZ]
        ], 0.011 * S, 16, 8, { profile: 'strap', aspect: 0.65 }),
        matWebbing
    ));
    packSwayPivot.add(grabHandle);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const anchorPatch = makeMesh(`grab_anchor_${tag}`, makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBuckle);
        anchorPatch.position.set(sgn * 0.066 * S, grabY - 0.004 * S, dorsalCenterZ + L.foamThick * 0.46);
        packSwayPivot.add(anchorPatch);
    }

    // SOLAS 150N Spec Badge Decal mounted on upper-center dorsal foam
    mountSurfaceDecal('solas_spec_badge', dorsalCenter, matDecalSolas, [0.115 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.095 * S], conformToSurface: 'auto', parent: packSwayPivot
    });

    // Lower-back hinged rescue gear pouch (recessed bay + flare canister + articulated flap_lid_pivot)
    const pouchY = dorsalLocalY - L.vestH * 0.16;
    const pouchZ = dorsalCenterZ + L.foamThick * 0.5 + L.pouchD * 0.42;
    const pouchBody = markNamedPart(makeMesh(
        'rear_pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.016 * S, 0.030 * S, 0.008 * S, { face: '+z' }),
        matWebbing
    ));
    pouchBody.position.set(0, pouchY, pouchZ);
    packSwayPivot.add(pouchBody);

    // Emergency signal flare tucked inside the recessed rescue pouch
    const flareGeo = makeLatheProfile([
        [0, -0.044 * S],
        [L.rFlare, -0.044 * S],
        [L.rFlare, 0.036 * S],
        [L.rFlare * 0.82, 0.046 * S],
        [0, 0.046 * S]
    ], 12);
    const flareMesh = makeMesh('rear_pouch_flare', flareGeo, matFlare);
    flareMesh.rotation.z = Math.PI * 0.5;
    flareMesh.position.set(0, pouchY - 0.004 * S, pouchZ + 0.004 * S);
    packSwayPivot.add(flareMesh);

    const flapHingeY = pouchY + L.pouchH * 0.48;
    const flapHingeZ = pouchZ + L.pouchD * 0.36;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, flapHingeY, flapHingeZ], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const flapPanel = makeMesh('rear_pouch_flap', makeRoundedBox(L.pouchW * 1.04, L.pouchH * 0.62, 0.016 * S, 0.006 * S, 2, 2.3), matFoam);
    flapPanel.position.set(0, -L.pouchH * 0.28, 0.010 * S);
    const flapTrim = makeMesh('rear_pouch_flap_trim', makeRoundedBox(L.pouchW * 0.88, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2), matReflective);
    flapTrim.position.set(0, -L.pouchH * 0.40, 0.016 * S);
    const flapClasp = makeMesh('rear_pouch_clasp', makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.2), matBuckle);
    flapClasp.position.set(0, -L.pouchH * 0.56, 0.014 * S);
    flapOpenOffset.add(flapPanel, flapTrim, flapClasp);

    // Optional segmented flotation neck collar (horseshoe pillow above upper back)
    if (hasNeckCollar) {
        const collarLocalY = L.collarY - L.swayPivotY;
        const neckCenter = markNamedPart(makeMesh(
            'neck_pillow_center',
            makeRoundedBox(0.16 * S, 0.095 * S, 0.072 * S, 0.024 * S, 2, 2.5),
            matFoam
        ));
        neckCenter.position.set(0, collarLocalY + 0.02 * S, dorsalCenterZ + 0.006 * S);
        neckCenter.rotation.x = -0.18;
        packSwayPivot.add(neckCenter);

        const collarReflect = makeMesh('solas_strip_collar', makeRoundedBox(0.11 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.2), matReflective);
        collarReflect.position.set(0, collarLocalY + 0.032 * S, dorsalCenterZ + 0.044 * S);
        collarReflect.rotation.x = -0.18;
        packSwayPivot.add(collarReflect);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const wingPillow = makeMesh(
                `neck_pillow_${tag}`,
                makeRoundedBox(0.092 * S, 0.088 * S, 0.115 * S, 0.024 * S, 2, 2.45),
                matFoam
            );
            wingPillow.position.set(sgn * (L.strapX * 0.92), collarLocalY + 0.012 * S, dorsalCenterZ - 0.048 * S);
            wingPillow.rotation.y = sgn * 0.28;
            wingPillow.rotation.z = -sgn * 0.12;
            packSwayPivot.add(wingPillow);
        }
    }

    // Water-activated emergency LED rescue strobe builder (mounted asymmetrically on anatomical Left = -X)
    const buildStrobeAssembly = (parentNode, posXYZ, rotXYZ) => {
        const strobeGrp = makeGroup('rescue_strobe_group');
        strobeGrp.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        strobeGrp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        const strobeBase = markNamedPart(makeMesh('strobe_housing', makeRoundedBox(0.040 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.3), matBuckle));
        const strobeClip = makeMesh('strobe_clip', makeRoundedBox(0.046 * S, 0.020 * S, 0.032 * S, 0.005 * S, 2, 2.2), matWebbing);
        strobeClip.position.set(0, -0.012 * S, -0.004 * S);
        const coreGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rStrobe * 0.65, -0.012 * S],
            [L.rStrobe * 0.65, 0.006 * S],
            [L.rStrobe * 0.40, 0.014 * S],
            [0, 0.014 * S]
        ], 12);
        const strobeCore = markNamedPart(makeMesh('strobe_core', coreGeo, matStrobeCore, false));
        strobeCore.position.set(0, 0.032 * S, 0.002 * S);
        const domeGeo = makeLatheProfile([
            [0, -0.008 * S],
            [L.rStrobe, -0.008 * S],
            [L.rStrobe, 0.010 * S],
            [L.rStrobe * 0.72, 0.022 * S],
            [0, 0.026 * S]
        ], 14);
        const strobeDome = makeMesh('strobe_dome', domeGeo, matStrobeLens, false);
        strobeDome.position.set(0, 0.030 * S, 0.002 * S);
        strobeGrp.add(strobeBase, strobeClip, strobeCore, strobeDome);
        parentNode.add(strobeGrp);
    };

    if (strapMode === 'worn') {
        const strapEnv = {
            ...clr,
            torsoHalfW: L.torsoHalfW,
            torsoDepth: L.torsoDepth,
            shoulderBridgeY: L.shoulderBridgeY,
            strapClearance: L.strapClear
        };

        // Torso-conformed over-shoulder webbing straps + padded shoulder toppers + front chest buoyancy blocks
        const chestPanelW = Math.max(0.145 * S, L.torsoHalfW * 0.84);
        const chestUpperH = L.vestH * 0.44;
        const chestLowerH = L.vestH * 0.44;
        const chestSplitHalfGap = 0.018 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const startBack = [sgn * L.strapX, L.dorsalCenterY + L.vestH * 0.42, L.backClearZ + L.foamThick * 0.45];
            const endFront = [sgn * L.strapX, L.frontCenterY + L.vestH * 0.36, L.frontZ + L.foamThick * 0.25];
            const strapGeo = makeTorsoConformedStrap(strapEnv, startBack, endFront, {
                mode: 'over_shoulder',
                strapWidth: 0.056 * S,
                strapThick: 0.016 * S,
                clearance: L.strapClear,
                inBackMountSpace: true
            });
            const shoulderStrap = makeMesh(`shoulder_strap_${tag}`, strapGeo, matWebbing);
            animGroup.add(shoulderStrap);

            // Contoured shoulder foam pad + SOLAS top reflector (top_down focal detail)
            const shPad = makeMesh(`shoulder_pad_${tag}`, makeRoundedBox(0.072 * S, 0.024 * S, 0.135 * S, 0.009 * S, 2, 2.35), matFoam);
            shPad.position.set(sgn * L.strapX, L.shoulderBridgeY + 0.024 * S, -L.torsoDepth * 0.44);
            const shReflect = makeMesh(`solas_shoulder_${tag}`, makeRoundedBox(0.052 * S, 0.008 * S, 0.064 * S, 0.003 * S, 2, 2.2), matReflective);
            shReflect.position.set(sgn * L.strapX, L.shoulderBridgeY + 0.038 * S, -L.torsoDepth * 0.44);
            animGroup.add(shPad, shReflect);

            // Twin front chest segmented buoyancy foam panels (strictly outside -torsoDepth - strapClear)
            const panelX = sgn * (chestSplitHalfGap + chestPanelW * 0.5);
            const chestUpper = markNamedPart(makeMesh(
                `chest_foam_upper_${tag}`,
                makeRoundedBox(chestPanelW, chestUpperH, L.foamThick * 1.05, 0.020 * S, 2, 2.45),
                matFoam
            ));
            chestUpper.position.set(panelX, L.frontCenterY + chestUpperH * 0.52, L.frontZ);
            chestUpper.rotation.y = sgn * 0.10;

            const chestLower = makeMesh(
                `chest_foam_lower_${tag}`,
                makeRoundedBox(chestPanelW * 0.98, chestLowerH, L.foamThick * 1.0, 0.020 * S, 2, 2.45),
                matFoam
            );
            chestLower.position.set(panelX, L.frontCenterY - chestLowerH * 0.52, L.frontZ);
            chestLower.rotation.y = sgn * 0.10;

            // Front SOLAS reflective strip on upper chest foam
            const solasFront = makeMesh(
                `solas_strip_front_${tag}`,
                makeRoundedBox(chestPanelW * 0.72, 0.038 * S, 0.010 * S, 0.003 * S, 2, 2.2),
                matReflective
            );
            solasFront.position.set(panelX, L.frontCenterY + chestUpperH * 0.66, L.frontZ - L.foamThick * 0.54);
            solasFront.rotation.y = sgn * 0.10;

            // Nylon center-zipper seam trim along inner chest edge
            const frontZipTrim = makeMesh(
                `front_zip_trim_${tag}`,
                makeRoundedBox(0.018 * S, L.vestH * 0.88, L.foamThick * 0.92, 0.005 * S, 2, 2.2),
                matWebbing
            );
            frontZipTrim.position.set(sgn * (chestSplitHalfGap * 0.8), L.frontCenterY, L.frontZ + 0.004 * S);
            animGroup.add(chestUpper, chestLower, solasFront, frontZipTrim);
        }

        // 3 horizontal wrap-around webbing belts + chunky quick-release front buckles
        const beltYs = [L.frontCenterY + 0.105 * S, L.frontCenterY - 0.015 * S, L.frontCenterY - 0.135 * S];
        for (const [bIdx, by] of beltYs.entries()) {
            const bNum = bIdx + 1;
            const zBackBelt = L.backClearZ + L.foamThick * 0.52;
            const zFrontBelt = L.frontZ - L.foamThick * 0.54;
            const beltPts = [
                [-0.03 * S, by, zFrontBelt],
                [-L.flankX * 0.86, by, zFrontBelt + 0.02 * S],
                [-L.flankX, by, -L.torsoDepth * 0.48],
                [-L.flankX * 0.88, by, zBackBelt - 0.01 * S],
                [0, by, zBackBelt + 0.008 * S],
                [L.flankX * 0.88, by, zBackBelt - 0.01 * S],
                [L.flankX, by, -L.torsoDepth * 0.48],
                [L.flankX * 0.86, by, zFrontBelt + 0.02 * S],
                [0.03 * S, by, zFrontBelt]
            ];
            const beltMesh = makeMesh(
                `waist_belt_${bNum}`,
                makeTaperedTube(beltPts, 0.017 * S, 24, 6, { profile: 'strap', aspect: 0.42 }),
                matWebbing
            );
            animGroup.add(beltMesh);

            // Chunky quick-release side-release buckle centered on front chest seam
            const buckleBody = markNamedPart(makeMesh(
                `front_buckle_${bNum}`,
                makeRoundedBox(0.068 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.3),
                matBuckle
            ));
            buckleBody.position.set(0, by, zFrontBelt - 0.006 * S);
            const buckleProng = makeMesh(
                `front_buckle_tab_${bNum}`,
                makeRoundedBox(0.028 * S, 0.050 * S, 0.016 * S, 0.004 * S, 2, 2.2),
                matWebbing
            );
            buckleProng.position.set(0.010 * S, by, zFrontBelt - 0.008 * S);
            animGroup.add(buckleBody, buckleProng);
        }

        // Hero Asymmetry 1: Anatomical Left (-X) shoulder emergency LED rescue strobe
        buildStrobeAssembly(animGroup, [-L.strapX, L.shoulderBridgeY + 0.048 * S, -L.torsoDepth * 0.62], [0.28, 0, 0]);

        // Hero Asymmetry 2: Anatomical Right (+X) chest emergency whistle + lanyard + D-ring
        const whX = chestSplitHalfGap + chestPanelW * 0.56;
        const whY = L.frontCenterY + 0.055 * S;
        const whZ = L.frontZ - L.foamThick * 0.58;
        const dRing = makeMesh('whistle_d_ring', makeTaperedTube([
            [whX - L.rRing, whY + 0.062 * S, whZ + 0.006 * S],
            [whX, whY + 0.074 * S, whZ],
            [whX + L.rRing, whY + 0.062 * S, whZ + 0.006 * S],
            [whX, whY + 0.050 * S, whZ + 0.006 * S],
            [whX - L.rRing, whY + 0.062 * S, whZ + 0.006 * S]
        ], 0.004 * S, 12, 6, { closed: true }), matBuckle);
        const lanyard = makeMesh('whistle_lanyard', makeTaperedTube([
            [whX, whY + 0.056 * S, whZ + 0.004 * S],
            [whX + 0.014 * S, whY + 0.028 * S, whZ - 0.008 * S],
            [whX + 0.008 * S, whY + 0.006 * S, whZ - 0.010 * S]
        ], 0.004 * S, 10, 6), matWebbing);
        const whistleBody = markNamedPart(makeMesh('emergency_whistle', makeRoundedBox(0.022 * S, 0.052 * S, 0.018 * S, 0.006 * S, 2, 2.3), matWhistle));
        whistleBody.position.set(whX + 0.008 * S, whY - 0.018 * S, whZ - 0.012 * S);
        whistleBody.rotation.z = 0.14;
        animGroup.add(dRing, lanyard, whistleBody);
    } else {
        // Tucked / stowed dorsal compression straps + side buckles + dorsal-mounted strobe
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const tuckStrap = makeMesh(
                `tucked_strap_${tag}`,
                makeRoundedBox(0.032 * S, L.vestH * 0.78, L.foamThick + 0.018 * S, 0.006 * S, 2, 2.2),
                matWebbing
            );
            tuckStrap.position.set(sgn * (L.vestW * 0.42), dorsalLocalY, dorsalCenterZ);
            const tuckBuckle = makeMesh(
                `tucked_buckle_${tag}`,
                makeRoundedBox(0.038 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.2),
                matBuckle
            );
            tuckBuckle.position.set(sgn * (L.vestW * 0.42), dorsalLocalY - 0.04 * S, dorsalCenterZ + L.foamThick * 0.56);
            packSwayPivot.add(tuckStrap, tuckBuckle);
        }
        buildStrobeAssembly(packSwayPivot, [-L.vestW * 0.34, dorsalLocalY + L.vestH * 0.34, dorsalCenterZ + L.foamThick * 0.58], [0, 0, 0]);
    }

    // Standard blind-plug back-mount socket + analytical colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addCollider({
        name: 'col_dorsal_buoyancy',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, dorsalLocalY, dorsalCenterZ],
        halfExtents: [L.vestW * 0.52, L.vestH * 0.52, L.foamThick * 0.65],
        layer: 'equipment'
    });
    if (strapMode === 'worn') {
        addCollider({
            name: 'col_chest_buoyancy',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.frontCenterY, L.frontZ],
            halfExtents: [L.torsoHalfW * 0.96, L.vestH * 0.48, L.foamThick * 0.60],
            layer: 'equipment'
        });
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