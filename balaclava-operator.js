// Asset: balaclava_operator | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Chibi Operator: Conformed Balaclava, Plate Carrier, Modular Headgear, Back Comms Pack & Biped Hybrid Rig
export const meta = {
    id: 'balaclava_operator',
    name: 'Balaclava Operator',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'tactical', 'operator', 'balaclava', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_ops', options: ['shadow_ops', 'desert_recon', 'arctic_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_helm', options: ['tactical_helm', 'comms_headset', 'nvg_beanie'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Shadow Ops',
            values: { colorway: 'shadow_ops', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon',
            values: { colorway: 'desert_recon', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'comms_headset', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Breacher',
            values: { colorway: 'shadow_ops', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Raid NVG',
            values: { colorway: 'shadow_ops', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'nvg_beanie', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Ghost',
            values: { colorway: 'arctic_ghost', accentColor: '#3FB950', buildWidth: 0.97, pauldronsTier: 1, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_carbine_rifle', 'modular_ammo_crate', 'tactical_breach_shield', 'recon_comms_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_ops', 'desert_recon', 'arctic_ghost'], 'shadow_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_helm', 'comms_headset', 'nvg_beanie'], 'tactical_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_ops: {
            uniform: '#38414E', rig: '#2B323C', balaclava: '#242933', armor: '#46505E',
            metal: '#98A4B3', rubber: '#22262E', skin: '#EFC0A0', lens: '#5CC8FF', glow: '#3FB950', patchBg: '#2A313D'
        },
        desert_recon: {
            uniform: '#B59B78', rig: '#7C6548', balaclava: '#3B342D', armor: '#8F785A',
            metal: '#C2A162', rubber: '#2E2924', skin: '#EAB896', lens: '#FFB84D', glow: '#FF9E2C', patchBg: '#5A4834'
        },
        arctic_ghost: {
            uniform: '#CFD9E2', rig: '#6B7888', balaclava: '#2D3440', armor: '#9AA8B8',
            metal: '#B8C4D0', rubber: '#282E36', skin: '#F2C5A8', lens: '#8FD3F4', glow: '#00E5FF', patchBg: '#3D4858'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.196 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.062 * 0.42 * S,
        rAntenna: 0.0045 * S,
        rNvg: 0.024 * S
    });

    const matSkin = makeMat('mat_op_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBalaclava = makeMat('mat_op_balaclava', 'cloth_accent', { color: pal.balaclava, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.72 });
    const matUniform = makeMat('mat_op_uniform', 'primary_surface', { color: pal.uniform, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matRig = makeMat('mat_op_rig', 'secondary_trim', { color: pal.rig, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_op_armor', 'metal_hardware', { color: pal.armor, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.78, hdrClearcoat: 0.22, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_op_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matRubber = makeMat('mat_op_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matLens = makeMat('mat_op_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.76, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGlow = makeMat('mat_op_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_op_patch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E6EDF3';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPS-01', w * 0.5, h * 0.72, w - 44);
    }, { size: 256, roughness: 0.76, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_op_uniform) matByName.mat_op_uniform.color.set(p.uniform);
        if (matByName.mat_op_rig) matByName.mat_op_rig.color.set(p.rig);
        if (matByName.mat_op_balaclava) matByName.mat_op_balaclava.color.set(p.balaclava);
        if (matByName.mat_op_armor) matByName.mat_op_armor.color.set(p.armor);
        if (matByName.mat_op_metal) matByName.mat_op_metal.color.set(p.metal);
        if (matByName.mat_op_lens) {
            matByName.mat_op_lens.color.set(p.lens);
            setDayEmissive(matByName.mat_op_lens, g, 0.04);
            setNightEmissive(matByName.mat_op_lens, g, 0.55);
        }
        if (matByName.mat_op_glow) {
            matByName.mat_op_glow.color.set(g);
            setDayEmissive(matByName.mat_op_glow, g, 0.22);
            setNightEmissive(matByName.mat_op_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUniform);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUniform));
    trunk.torsoPivot.add(torsoMesh);

    const combatShirtGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_combat_shirt', combatShirtGeo, matUniform)));
    combatShirtGeo.dispose();

    const carrierGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.28, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S });
    const plateCarrier = markNamedPart(makeMesh('char_plate_carrier', carrierGeo, matRig));
    plateCarrier.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plateCarrier);
    carrierGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tactical_belt', beltGeo, matRig)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const beltBuckle = makeMesh('char_belt_buckle', makeRoundedBox(0.058 * S, 0.046 * S, 0.022 * S, 0.007 * S, 2, 2.5), matMetal, false);
    beltBuckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(beltBuckle);

    const chestPatchPanel = makeMesh('chest_patch_panel', makeRoundedBox(0.096 * S, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.4), matArmor);
    const chestPatchPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.003 * S);
    chestPatchPanel.position.set(chestPatchPt[0], trunk.toUpperTorsoY(chestPatchPt[1]), chestPatchPt[2]);
    trunk.upperTorsoHost.add(chestPatchPanel);
    mountSurfaceDecal('chest_patch_decal', chestPatchPanel, matPatchDecal, [0.084 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (let i = -1; i <= 1; i++) {
        const ang = i * 0.29;
        const pt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.43, ang, 0.014 * S);
        const pouch = makeMesh(`chest_mag_pouch_${i + 2}`, makeRoundedBox(0.046 * S, 0.078 * S, 0.032 * S, 0.007 * S, 2, 2.4), matRig);
        pouch.position.set(pt[0], trunk.toUpperTorsoY(pt[1]), pt[2]);
        pouch.rotation.y = ang;
        trunk.upperTorsoHost.add(pouch);
        const tab = makeMesh(`chest_mag_tab_${i + 2}`, makeRoundedBox(0.032 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.2), matMetal, false);
        tab.position.set(0, 0.026 * S, 0.015 * S);
        pouch.add(tab);
    }

    const radioPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.62, 0.014 * S);
    const radioBody = markNamedPart(makeMesh('chest_radio_body', makeRoundedBox(0.042 * S, 0.076 * S, 0.028 * S, 0.006 * S, 2, 2.4), matArmor));
    radioBody.position.set(radioPt[0], trunk.toUpperTorsoY(radioPt[1]), radioPt[2]);
    radioBody.rotation.y = 0.56;
    trunk.upperTorsoHost.add(radioBody);

    const radioAntenna = makeMesh('chest_radio_antenna', new THREE.CylinderGeometry(L.rAntenna * 0.65, L.rAntenna, 0.14 * S, 8), matRubber, false);
    radioAntenna.position.set(0.011 * S, 0.095 * S, 0);
    radioBody.add(radioAntenna);

    const radioLed = makeMesh('chest_radio_led', new THREE.SphereGeometry(0.0065 * S, 8, 8), matGlow, false);
    radioLed.position.set(-0.008 * S, 0.024 * S, 0.014 * S);
    radioBody.add(radioLed);

    const slingStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.58, 0.006 * S);
    const slingEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.24, 0.78, 0.006 * S);
    const slingGeo = makeTorsoConformedStrap(torsoSpec, slingStart, slingEnd, { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false });
    const slingMesh = markNamedPart(makeMesh('tactical_sling_strap', slingGeo, matRubber));
    slingMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(slingMesh);
    slingGeo.dispose();

    const hipPouchPtL = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.48, 0.014 * S);
    const hipPouchL = markNamedPart(makeMesh('hip_ifak_pouch_l', makeRoundedBox(0.044 * S, 0.078 * S, 0.064 * S, 0.010 * S, 2, 2.4), matRig));
    hipPouchL.position.set(hipPouchPtL[0], hipPouchPtL[1], hipPouchPtL[2]);
    trunk.torsoPivot.add(hipPouchL);

    const hipPouchPtR = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.62, 0.014 * S);
    const hipPouchR = makeMesh('hip_dump_pouch_r', makeRoundedBox(0.040 * S, 0.070 * S, 0.060 * S, 0.010 * S, 2, 2.4), matRig);
    hipPouchR.position.set(hipPouchPtR[0], hipPouchPtR[1], hipPouchPtR[2]);
    trunk.torsoPivot.add(hipPouchR);

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.56, 0.004 * S);
    const backPackZ = -(backSlice.rz + 0.048 * S);
    const backPackBody = markNamedPart(makeMesh('back_comms_pack', makeRoundedBox(0.21 * S * buildWidth, 0.26 * S, 0.095 * S, 0.022 * S, 2, 2.35), matRig));
    backPackBody.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backPackZ);
    trunk.upperTorsoHost.add(backPackBody);

    const backPackTop = makeMesh('back_pack_top_flap', makeRoundedBox(0.19 * S * buildWidth, 0.068 * S, 0.088 * S, 0.016 * S, 2, 2.3), matArmor);
    backPackTop.position.set(0, 0.11 * S, -0.012 * S);
    backPackBody.add(backPackTop);

    const backPackLower = makeMesh('back_pack_lower_pouch', makeRoundedBox(0.17 * S * buildWidth, 0.095 * S, 0.046 * S, 0.012 * S, 2, 2.3), matUniform);
    backPackLower.position.set(0, -0.055 * S, -0.052 * S);
    backPackBody.add(backPackLower);

    for (const sgn of [-1, 1]) {
        const strapBuckle = makeMesh(`back_pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.2), matMetal, false);
        strapBuckle.position.set(sgn * 0.058 * S, 0.035 * S, -0.052 * S);
        backPackBody.add(strapBuckle);
    }

    const backAntenna = makeMesh('back_comms_antenna', new THREE.CylinderGeometry(L.rAntenna * 0.6, L.rAntenna * 1.1, 0.24 * S, 8), matRubber, false);
    backAntenna.position.set(-0.075 * S * buildWidth, 0.21 * S, -0.015 * S);
    backAntenna.rotation.z = 0.08;
    backPackBody.add(backAntenna);

    const backBeacon = makeMesh('back_iff_beacon', makeRoundedBox(0.034 * S, 0.022 * S, 0.016 * S, 0.004 * S, 2, 2.2), matGlow, false);
    backBeacon.position.set(0.055 * S * buildWidth, 0.135 * S, -0.042 * S);
    backPackBody.add(backBeacon);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matBalaclava);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0.0],
        [0.078 * S, 0.008 * S],
        [0.076 * S, 0.042 * S],
        [0.064 * S, 0.052 * S],
        [0.058 * S, 0.042 * S],
        [0.058 * S, 0.0]
    ], 16);
    const collarMesh = makeMesh('neck_collar_ring', collarGeo, matUniform);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const balaclavaCfg = {
        style: 'eva_helmet',
        expand: 1.032,
        crownExpand: 1.03,
        sideExpand: 1.03,
        backExpand: 1.034,
        wallThick: 0.009 * S,
        faceOpenHalfWDeg: 44,
        faceTopElevDeg: 14,
        faceBotElevDeg: -15,
        aperturePower: 2.8,
        chinGuard: true,
        rimBevel: 0.004 * S
    };
    const balaclavaGeo = makeHelmetShell(L.headH, balaclavaCfg);
    const balaclavaMesh = markNamedPart(makeMesh('balaclava_hood', balaclavaGeo, matBalaclava));
    balaclavaMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(balaclavaMesh);
    balaclavaGeo.dispose();

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: glowHex,
            pupilShape: 'round',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 21, elevationDeg: -2, normalOffset: -L.rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'none',
        mouthStyle: 'none'
    });

    if (headgearStyle === 'tactical_helm') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.14,
            crownExpand: 1.15,
            sideExpand: 1.14,
            backExpand: 1.15,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 22,
            chinGuard: false,
            rimBevel: 0.005 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('tactical_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, L.headH * 0.46 + 0.072 * S, L.headRz * 0.94];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 5] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [nightMode ? 0 : -0.34, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'combat_goggle',
            visorThick: 0.010 * S,
            pivotOrigin: [0, 0.072 * S, L.headRz * 0.94]
        });
        const visorMesh = markNamedPart(makeMesh('tactical_goggle_visor', visorGeo, matLens));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        const shroudPt = evalVinylHeadPoint(L.headH, 0, 36, 0.036 * S);
        const nvgShroud = makeMesh('helmet_nvg_shroud', makeRoundedBox(0.054 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.3), matMetal);
        nvgShroud.position.set(shroudPt[0], L.headH * 0.46 + shroudPt[1], shroudPt[2]);
        nvgShroud.rotation.x = -0.38;
        trunk.headPivot.add(nvgShroud);

        for (const sgn of [-1, 1]) {
            const railPt = evalVinylHeadPoint(L.headH, sgn * 84, 16, 0.038 * S);
            const rail = makeMesh(`helmet_arc_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.115 * S, 0.004 * S, 2, 2.2), matRubber);
            rail.position.set(railPt[0], L.headH * 0.46 + railPt[1], railPt[2]);
            trunk.headPivot.add(rail);

            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -10, 0.024 * S);
            const earCup = makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.076 * S, 0.068 * S, 0.012 * S, 2, 2.4), matArmor);
            earCup.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earCup);
        }

        const strobePt = evalVinylHeadPoint(L.headH, 180, 62, 0.038 * S);
        const helmStrobe = makeMesh('helmet_iff_strobe', makeRoundedBox(0.042 * S, 0.022 * S, 0.034 * S, 0.005 * S, 2, 2.2), matGlow, false);
        helmStrobe.position.set(strobePt[0], L.headH * 0.46 + strobePt[1], strobePt[2]);
        trunk.headPivot.add(helmStrobe);
    } else if (headgearStyle === 'comms_headset') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const elev = -6 + Math.sin(t * Math.PI) * 94;
            const az = t < 0.5 ? 90 : -90;
            const pt = evalVinylHeadPoint(L.headH, az, Math.min(88, elev), 0.024 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 18, 8, { profile: 'strap', aspect: 0.48 });
        trunk.headPivot.add(markNamedPart(makeMesh('comms_headband', bandGeo, matRubber)));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -8, 0.022 * S);
            const earCup = markNamedPart(makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.040 * S, 0.084 * S, 0.072 * S, 0.014 * S, 2, 2.4), matArmor));
            earCup.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earCup);
        }

        const browGoggleGeo = makeHelmetVisor(L.headH, {
            ...balaclavaCfg,
            expand: 1.07,
            visorStyle: 'combat_goggle',
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 38,
            faceBotElevDeg: 18,
            visorThick: 0.012 * S
        });
        const browGoggle = markNamedPart(makeMesh('brow_tactical_goggle', browGoggleGeo, matLens));
        browGoggle.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browGoggle);
        browGoggleGeo.dispose();
    } else {
        const beanieCfg = {
            style: 'dome_helm',
            expand: 1.075,
            crownExpand: 1.08,
            sideExpand: 1.07,
            backExpand: 1.08,
            wallThick: 0.014 * S,
            faceOpenHalfWDeg: 66,
            faceTopElevDeg: 24,
            chinGuard: false,
            rimBevel: 0.006 * S
        };
        const beanieGeo = makeHelmetShell(L.headH, beanieCfg);
        const beanieMesh = markNamedPart(makeMesh('tactical_watch_cap', beanieGeo, matRig));
        beanieMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(beanieMesh);
        beanieGeo.dispose();

        const nvgBasePt = evalVinylHeadPoint(L.headH, 0, 26, 0.032 * S);
        const nvgMount = markNamedPart(makeMesh('nvg_brow_mount', makeRoundedBox(0.068 * S, 0.038 * S, 0.040 * S, 0.008 * S, 2, 2.3), matMetal));
        nvgMount.position.set(nvgBasePt[0], L.headH * 0.46 + nvgBasePt[1], nvgBasePt[2]);
        trunk.headPivot.add(nvgMount);

        for (const sgn of [-1, 1]) {
            const tube = makeMesh(`nvg_tube_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rNvg * 0.85, L.rNvg, 0.072 * S, 12), matArmor);
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(sgn * 0.036 * S, -0.032 * S, 0.028 * S);
            nvgMount.add(tube);

            const optic = makeMesh(`nvg_optic_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rNvg * 0.68, L.rNvg * 0.68, 0.010 * S, 12), matGlow, false);
            optic.rotation.x = Math.PI * 0.5;
            optic.position.set(sgn * 0.036 * S, -0.032 * S, 0.064 * S);
            nvgMount.add(optic);
        }
    }

    const micPts = [
        [L.headRx * 1.06, L.headH * 0.46 - 0.025 * S, 0.02 * S],
        [L.headRx * 0.94, L.headH * 0.46 - 0.068 * S, L.headRz * 0.72],
        [L.headRx * 0.36, L.headH * 0.46 - 0.088 * S, L.headRz * 1.12]
    ];
    const micGeo = makeTaperedTube(micPts, [0.007 * S, 0.006 * S, 0.010 * S], 10, 6);
    trunk.headPivot.add(makeMesh('comms_boom_mic', micGeo, matRubber, false));
    micGeo.dispose();

    const legLimitScale = roleProfile.limitsScale || 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUniform, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`forearm_sleeve_${side}`, cuffGeo, matRig));
        cuffGeo.dispose();

        const elbowPad = makeMesh(`elbow_pad_${side}`, makeRoundedBox(0.056 * S, 0.062 * S, 0.032 * S, 0.012 * S, 2, 2.4), matRubber);
        elbowPad.position.set(0, -0.02 * S, -0.044 * S);
        arm.lowerAttachFrame.add(elbowPad);

        if (side === 'l') {
            const gpsWatch = makeMesh('wrist_gps_housing', makeRoundedBox(0.044 * S, 0.038 * S, 0.018 * S, 0.005 * S, 2, 2.3), matArmor, false);
            gpsWatch.position.set(0.038 * S, -L.lowerArmLen * 0.72, 0.016 * S);
            gpsWatch.rotation.y = 0.85;
            arm.lowerAttachFrame.add(gpsWatch);
            const gpsScreen = makeMesh('wrist_gps_screen', makeRoundedBox(0.030 * S, 0.024 * S, 0.006 * S, 0.002 * S, 2, 2.2), matGlow, false);
            gpsScreen.position.set(0, 0, 0.009 * S);
            gpsWatch.add(gpsScreen);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.115 * S * (0.88 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier === 3 ? matArmor : matRig));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const brassardGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S });
                arm.upperAttachFrame.add(makeMesh(`upper_brassard_${side}`, brassardGeo, matArmor));
                brassardGeo.dispose();
            }
        }
    }

    let legR = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUniform, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legR = leg;
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-40 * legLimitScale, 36 * legLimitScale], z: side === 'l' ? [-12, 32] : [-32, 12] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.068 * S, 0.076 * S, 0.036 * S, 0.014 * S, 2, 2.4), matRubber);
        kneePad.position.set(0, -0.02 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);

        if (side === 'r') {
            const holsterPlate = markNamedPart(makeMesh('thigh_holster_r', makeRoundedBox(0.042 * S, 0.115 * S, 0.072 * S, 0.012 * S, 2, 2.4), matArmor));
            holsterPlate.position.set(-0.076 * S, -L.upperLegLen * 0.44, 0.008 * S);
            leg.upperAttachFrame.add(holsterPlate);

            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matRubber));
            strapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matRig, sole: matRubber, hardware: matMetal }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPackZ - 0.052 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipPouchPtL[0] + 0.024 * S, hipPouchPtL[1], hipPouchPtL[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });
    if (legR) {
        addSocket('thigh_holster_r', legR.upperAttachFrame, [-0.098 * S, -L.upperLegLen * 0.44, 0.008 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_operator_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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