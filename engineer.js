// Asset: engineer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi Field Engineer with hi-vis vest, modular headgear, tool belt, and back utility pack.
export const meta = {
    id: 'engineer',
    name: 'Field Engineer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'engineer', 'industrial', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'civic_cobalt', 'hazard_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.92, max: 1.20, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hard_hat', options: ['hard_hat', 'visor_helm', 'goggles_only'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Lead', values: { colorway: 'safety_orange', accentColor: '', buildWidth: 1.04, headgearStyle: 'hard_hat', pauldronsTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Tech', values: { colorway: 'civic_cobalt', accentColor: '', buildWidth: 0.92, headgearStyle: 'goggles_only', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Foreman', values: { colorway: 'hazard_slate', accentColor: '', buildWidth: 1.20, headgearStyle: 'visor_helm', pauldronsTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Inspector', values: { colorway: 'hazard_slate', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'hard_hat', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Civic Field Ops', values: { colorway: 'civic_cobalt', accentColor: '#FF9E2C', buildWidth: 1.00, headgearStyle: 'visor_helm', pauldronsTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_pipe_wrench', 'industrial_toolbox', 'portable_work_lamp', 'mobile_crane_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'civic_cobalt', 'hazard_slate'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.20, 1.04);
    const headgearStyle = pick(options.headgearStyle, ['hard_hat', 'visor_helm', 'goggles_only'], 'hard_hat');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        safety_orange: { vest: '#E86A28', suit: '#2E4057', hat: '#F2B824', leather: '#5A3A22', metal: '#B8C4D0', brass: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', reflect: '#E6F05C', glow: '#FF9E2C' },
        civic_cobalt: { vest: '#2F6FD6', suit: '#3A414A', hat: '#EEF5FB', leather: '#4B3626', metal: '#C4D0DC', brass: '#D8A64A', skin: '#F2C1A0', hair: '#2B303C', reflect: '#D4F542', glow: '#00E5FF' },
        hazard_slate: { vest: '#D99B26', suit: '#2B313A', hat: '#E05A2B', leather: '#3F2D21', metal: '#98A4B2', brass: '#C99846', skin: '#ECC0A2', hair: '#262A34', reflect: '#F2E852', glow: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.24 * S * Math.min(1.12, buildWidth), packH: 0.29 * S, packD: 0.115 * S
    });

    const matSkin = makeMat('mat_eng_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSuit = makeMat('mat_eng_suit', 'primary_surface', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_eng_vest', 'cloth_accent', { color: pal.vest, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matReflect = makeMat('mat_eng_reflect', 'secondary_trim', { color: pal.reflect, roughness: 0.34, metalness: 0.16 });
    const matLeather = makeMat('mat_eng_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_eng_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matHat = makeMat('mat_eng_hat', 'primary_surface', { color: pal.hat, roughness: 0.36, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.24 });
    const matMetal = makeMat('mat_eng_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matBrass = makeMat('mat_eng_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_eng_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_eng_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matGlass = makeMat('mat_eng_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_eng_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('decal_eng_badge', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.vest;
        ctx.fillRect(0, 0, w, h * 0.26);
        ctx.fillStyle = '#1E2630';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ENG-01', w * 0.5, h * 0.19, w * 0.86);
        ctx.fillStyle = '#3B6EA5';
        ctx.fillRect(w * 0.12, h * 0.36, w * 0.30, h * 0.46);
        ctx.fillStyle = '#525964';
        ctx.fillRect(w * 0.48, h * 0.40, w * 0.40, h * 0.09);
        ctx.fillRect(w * 0.48, h * 0.56, w * 0.34, h * 0.09);
        ctx.fillRect(w * 0.48, h * 0.72, w * 0.28, h * 0.09);
    }, { width: 256, height: 192, roughness: 0.38, metalness: 0.04, transparent: false });

    const gaugeDecalMat = makeCanvasDecal('decal_eng_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#EEF3F7';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B313A';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#D93B3B' : '#2B313A';
            ctx.lineWidth = w * 0.025;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOuter * 0.68, cy + Math.sin(ang) * rOuter * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * rOuter * 0.88, cy + Math.sin(ang) * rOuter * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#E86A28';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rOuter * 0.56, cy - rOuter * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#2B313A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + rOuter * 0.56, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eng_vest) matByName.mat_eng_vest.color.set(p.vest);
        if (matByName.mat_eng_suit) matByName.mat_eng_suit.color.set(p.suit);
        if (matByName.mat_eng_hat) matByName.mat_eng_hat.color.set(p.hat);
        if (matByName.mat_eng_reflect) matByName.mat_eng_reflect.color.set(p.reflect);
        if (matByName.mat_eng_metal) matByName.mat_eng_metal.color.set(p.metal);
        if (matByName.mat_eng_emissive) {
            matByName.mat_eng_emissive.color.set(g);
            setDayEmissive(matByName.mat_eng_emissive, g, 0.28);
            setNightEmissive(matByName.mat_eng_emissive, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_hi_vis_vest', vestGeo, matVest)));
    vestGeo.dispose();

    for (const [idx, bandY] of [0.19 * S, 0.30 * S].entries()) {
        const stripeGeo = makeConformedGarmentShell(torsoSpec, bandY - 0.015 * S, bandY + 0.015 * S, {
            isTrimBand: true, thickness: 0.008 * S, openFrontDeg: 28
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`vest_stripe_${idx + 1}`, stripeGeo, matReflect)));
        stripeGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tool_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI * 0.44, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.098 * S, 0.082 * S, 0.014 * S, 2, 2.35);
    const pouchMesh = markNamedPart(makeMesh('belt_tool_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 0.18, -0.06);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const driverHandle = makeMesh('pouch_screwdriver', makeLatheProfile([
        [0, 0], [0.010 * S, 0.004 * S], [0.013 * S, 0.024 * S], [0.011 * S, 0.052 * S], [0, 0.056 * S]
    ], 10), matVest);
    driverHandle.position.set(pouchPos[0] + 0.010 * S, pouchPos[1] + 0.036 * S, pouchPos[2] + 0.012 * S);
    driverHandle.rotation.set(0.14, 0, -0.18);
    trunk.torsoPivot.add(driverHandle);

    const tapePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, -Math.PI * 0.42, 0.018 * S);
    const tapeGeo = makeRoundedBox(0.052 * S, 0.056 * S, 0.054 * S, 0.014 * S, 2, 2.4);
    const tapeMesh = makeMesh('belt_tape_measure_r', tapeGeo, matHat);
    tapeMesh.position.set(tapePos[0], tapePos[1], tapePos[2]);
    trunk.torsoPivot.add(tapeMesh);
    tapeGeo.dispose();

    const badgeAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.46, 0.004 * S);
    const badgePlateGeo = makeRoundedBox(0.062 * S, 0.048 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const badgePlate = makeMesh('chest_id_badge', badgePlateGeo, matMetal, false);
    badgePlate.position.set(badgeAnchor[0], trunk.toUpperTorsoY(badgeAnchor[1]), badgeAnchor[2]);
    badgePlate.rotation.set(-0.08, 0.34, 0);
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('chest_id_badge_art', badgePlate, badgeDecalMat, [0.054 * S, 0.040 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const radioAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, -0.52, 0.010 * S);
    const radioGeo = makeRoundedBox(0.046 * S, 0.072 * S, 0.028 * S, 0.007 * S, 2, 2.4);
    const radioMesh = markNamedPart(makeMesh('chest_radio_clip', radioGeo, matRubber));
    radioMesh.position.set(radioAnchor[0], trunk.toUpperTorsoY(radioAnchor[1]), radioAnchor[2]);
    radioMesh.rotation.set(-0.06, -0.36, 0.04);
    trunk.upperTorsoHost.add(radioMesh);
    radioGeo.dispose();

    const radioAnt = makeMesh('chest_radio_antenna', new THREE.CylinderGeometry(0.0035 * S, 0.005 * S, 0.085 * S, 6), matMetal);
    radioAnt.position.set(-0.012 * S, 0.065 * S, 0);
    radioMesh.add(radioAnt);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.65, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.030 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('diagonal_tool_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.084 * S, 0.016 * S], [0.074 * S, 0.042 * S], [0.056 * S, 0.042 * S], [0, 0.036 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matSuit);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.56, 0.004 * S);
    const packCenterZ = -(backSlice.rz + L.packD * 0.42);
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.35), 0.10);
    const packBody = markNamedPart(makeMesh('back_tool_pack', packGeo, matSuit));
    packBody.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packBody);
    packGeo.dispose();

    const packLidGeo = makeRoundedBox(L.packW * 0.94, 0.055 * S, L.packD * 0.92, 0.016 * S, 2, 2.4);
    const packLid = makeMesh('back_pack_lid', packLidGeo, matVest);
    packLid.position.set(0, L.packH * 0.42, -0.006 * S);
    packBody.add(packLid);
    packLidGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const claspGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const clasp = makeMesh(`back_pack_clasp_${side}`, claspGeo, matBrass, false);
        clasp.position.set(sgn * L.packW * 0.28, L.packH * 0.20, -L.packD * 0.48);
        packBody.add(clasp);
        claspGeo.dispose();
    }

    const rGauge = 0.042 * S;
    const gaugeGeo = makeLatheProfile([
        [0, 0], [rGauge, 0], [rGauge * 1.04, 0.012 * S], [rGauge * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const gaugeMesh = makeMesh('back_pressure_gauge', gaugeGeo, matMetal);
    gaugeMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    gaugeMesh.position.set(-L.packW * 0.20, -L.packH * 0.12, -L.packD * 0.46);
    packBody.add(gaugeMesh);
    gaugeGeo.dispose();
    mountSurfaceDecal('back_gauge_face', gaugeMesh, gaugeDecalMat, [rGauge * 1.68, rGauge * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const beaconGeo = makeRoundedBox(0.058 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const beaconMesh = makeMesh('back_status_beacon', beaconGeo, matGlow, false);
    beaconMesh.position.set(L.packW * 0.22, -L.packH * 0.12, -L.packD * 0.50);
    packBody.add(beaconMesh);
    beaconGeo.dispose();

    const rTube = 0.028 * S;
    const tubeGeo = makeLatheProfile([
        [0, -0.17 * S], [rTube, -0.17 * S], [rTube, 0.17 * S], [0, 0.17 * S]
    ], 14);
    const blueprintTube = markNamedPart(makeMesh('back_blueprint_tube', tubeGeo, matHat));
    blueprintTube.position.set(L.packW * 0.36, L.packH * 0.08, -L.packD * 0.22);
    blueprintTube.rotation.set(0.10, 0, -0.34);
    packBody.add(blueprintTube);
    tubeGeo.dispose();

    for (const [idx, capY] of [-0.165 * S, 0.165 * S].entries()) {
        const capGeo = makeLatheProfile([
            [0, -0.014 * S], [rTube * 1.14, -0.014 * S], [rTube * 1.14, 0.014 * S], [0, 0.014 * S]
        ], 14);
        const capMesh = makeMesh(`blueprint_cap_${idx + 1}`, capGeo, matRubber);
        capMesh.position.set(0, capY, 0);
        blueprintTube.add(capMesh);
        capGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: '#2E5E8A', pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.007 * S, 2, 2.5);
        const blush = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'goggles_only', hasAhoge: headgearStyle === 'goggles_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hard_hat') {
        const helmCfg = { style: 'hard_hat', crownRidge: 0.022 * S, brimWidth: 0.038 * S };
        const hatGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const hatMesh = markNamedPart(makeMesh('safety_hard_hat', hatGeo, matHat));
        hatMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hatMesh);
        hatGeo.dispose();

        const lampPos = evalVinylHeadPoint(L.headH, 0, 38, 0.036 * S);
        const lampHousingGeo = makeRoundedBox(0.072 * S, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const lampHousing = markNamedPart(makeMesh('hat_headlamp_housing', lampHousingGeo, matRubber));
        lampHousing.position.set(lampPos[0], L.headH * 0.46 + lampPos[1], lampPos[2]);
        lampHousing.rotation.set(-0.22, 0, 0);
        trunk.headPivot.add(lampHousing);
        lampHousingGeo.dispose();

        const rLamp = 0.016 * S;
        const lensGeo = makeLatheProfile([[0, 0], [rLamp, 0], [rLamp * 0.92, 0.010 * S], [0, 0.012 * S]], 12);
        const lensMesh = makeMesh('hat_headlamp_lens', lensGeo, matGlow, false);
        lensMesh.rotation.set(Math.PI * 0.5, 0, 0);
        lensMesh.position.set(0, 0, 0.015 * S);
        lampHousing.add(lensMesh);
        lensGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPos = evalVinylHeadPoint(L.headH, sgn * 88, 22, 0.024 * S);
            const clipGeo = makeRoundedBox(0.024 * S, 0.048 * S, 0.044 * S, 0.008 * S, 2, 2.4);
            const clipMesh = makeMesh(`hat_side_clip_${side}`, clipGeo, matMetal);
            clipMesh.position.set(earPos[0], L.headH * 0.46 + earPos[1], earPos[2]);
            trunk.headPivot.add(clipMesh);
            clipGeo.dispose();
        }
    } else if (headgearStyle === 'visor_helm') {
        const helmCfg = { style: 'open_face', faceOpenHalfWDeg: 62, faceTopElevDeg: 32, faceBotElevDeg: -34, brimWidth: 0.020 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('visor_safety_helmet', helmGeo, matHat));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, 0.04 * S, 0.01 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotLocal[0], L.headH * 0.46 + visorPivotLocal[1], visorPivotLocal[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.14, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotLocal });
        const visorMesh = markNamedPart(makeMesh('safety_face_visor', visorGeo, matGlass, false));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hingePos = evalVinylHeadPoint(L.headH, sgn * 84, 14, 0.026 * S);
            const hingeCap = makeMesh(`visor_hinge_${side}`, new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 10), matBrass);
            hingeCap.rotation.set(0, 0, Math.PI * 0.5);
            hingeCap.position.set(hingePos[0], L.headH * 0.46 + hingePos[1], hingePos[2]);
            trunk.headPivot.add(hingeCap);
        }
    } else {
        const goggleStrapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            goggleStrapPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.024 * S));
        }
        const strapBand = makeMesh('goggle_head_strap', makeTaperedTube(goggleStrapPts, 0.014 * S, 24, 8, { profile: 'strap', closed: true }), matRubber);
        strapBand.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(strapBand);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const gPos = evalVinylHeadPoint(L.headH, sgn * 18, 28, 0.032 * S);
            const rGog = 0.038 * S;
            const frameGeo = makeLatheProfile([
                [0, -0.012 * S], [rGog, -0.012 * S], [rGog * 1.06, 0.008 * S], [rGog * 0.92, 0.014 * S], [0, 0.012 * S]
            ], 14);
            const gFrame = markNamedPart(makeMesh(`forehead_goggle_${side}`, frameGeo, matBrass));
            gFrame.position.set(gPos[0], L.headH * 0.46 + gPos[1], gPos[2]);
            gFrame.rotation.set(Math.PI * 0.36, sgn * 0.24, 0);
            trunk.headPivot.add(gFrame);
            frameGeo.dispose();

            const gLens = makeMesh(`forehead_goggle_lens_${side}`, new THREE.CylinderGeometry(rGog * 0.78, rGog * 0.78, 0.008 * S, 12), matGlass, false);
            gLens.position.set(0, 0.011 * S, 0);
            gFrame.add(gLens);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`work_glove_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`shoulder_guard_${side}`, pGeo, pauldronsTier === 3 ? matMetal : matVest));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3 && side === 'l') {
                const podGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.054 * S, 0.010 * S, 2, 2.4);
                const podMesh = makeMesh('shoulder_work_lamp_pod', podGeo, matRubber);
                podMesh.position.set(0.038 * S, 0.068 * S, 0.012 * S);
                pPivot.add(podMesh);
                podGeo.dispose();

                const podLens = makeMesh('shoulder_work_lamp_lens', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.010 * S, 10), matGlow, false);
                podLens.rotation.set(Math.PI * 0.5, 0, 0);
                podLens.position.set(0, 0, 0.027 * S);
                podMesh.add(podLens);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeCurvedPatch(0.082 * S, 0.074 * S, 0.016 * S, 10.5, 5.5, { oval: 0.78 });
        const kneePad = makeMesh(`kneepad_${side}`, kneeGeo, matRubber);
        kneePad.position.set(0, -0.022 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(backSlice.rz + L.packD * 0.88)], [0, Math.PI, 0], {
        accepts: ['backpack', 'wings', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.10 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['tool', 'pickup']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.54, 0.10 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'weapon_ranged']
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