// Asset: commando | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl-Chibi Tactical Commando
// Features: Conformed plate carrier, combat helmet + hinged goggle visor, radio pack, 6-channel facial morphs

export const meta = {
    id: 'commando',
    name: 'Tactical Commando',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'commando', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_ops', options: ['jungle_ops', 'desert_recon', 'night_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.22, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_helm', options: ['combat_helm', 'beret', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Ops', values: { colorway: 'jungle_ops', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Recon', values: { colorway: 'desert_recon', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'jungle_ops', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Stealth', values: { colorway: 'night_stealth', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'combat_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Commander', values: { colorway: 'desert_recon', accentColor: '#E6B84C', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'beret', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_assault_rifle', 'combat_field_backpack', 'military_supply_crate', 'armored_recon_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_ops', 'desert_recon', 'night_stealth'], 'jungle_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.22, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_helm', 'beret', 'bare_head'], 'combat_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        jungle_ops: { fatigue: '#3F5A40', vest: '#2F3D31', armor: '#465247', gear: '#4B3B2B', metal: '#7E8791', beret: '#8E2934', skin: '#F0BE9E', hair: '#2A2522', visor: '#FF9E2C', glow: '#3FB950' },
        desert_recon: { fatigue: '#B89B72', vest: '#8A7354', armor: '#6E6352', gear: '#57422E', metal: '#959B9E', beret: '#7C5332', skin: '#EAB594', hair: '#3B2B22', visor: '#FFB347', glow: '#FF9E2C' },
        night_stealth: { fatigue: '#29303B', vest: '#1E242E', armor: '#343D4B', gear: '#24272E', metal: '#6E7A89', beret: '#243A5E', skin: '#E6B79A', hair: '#232732', visor: '#00E5FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.jungle_ops;
    const glowHex = resolveHex(accentColor, pal.glow);
    const visorHex = resolveHex(accentColor, pal.visor);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        rNeck: 0.058 * S, rEye: 0.0273 * S,
        radioW: 0.20 * S, radioH: 0.23 * S, radioD: 0.095 * S
    });

    const matSkin = makeMat('mat_cmd_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matFatigue = makeMat('mat_cmd_fatigue', 'cloth_accent', { color: pal.fatigue, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_cmd_vest', 'cloth_accent', { color: pal.vest, roughness: 0.82, metalness: 0.04, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_cmd_armor', 'primary_surface', { color: pal.armor, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines' });
    const matGear = makeMat('mat_cmd_gear', 'secondary_trim', { color: pal.gear, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBeret = makeMat('mat_cmd_beret', 'cloth_accent', { color: pal.beret, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_cmd_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_cmd_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_cmd_sole', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matVisor = makeMat('mat_cmd_visor', 'glass_clear', {
        color: visorHex, roughness: 0.10, metalness: 0.32, transparent: true, opacity: 0.84, depthWrite: false,
        emissive: visorHex, emissiveIntensity: nightMode ? 0.45 : 0.05,
        dayEmissive: visorHex, dayEmissiveIntensity: 0.05, nightEmissive: visorHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matGlow = makeMat('mat_cmd_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('decal_cmd_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFC8';
        ctx.fillStyle = '#E8DFC8';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.75, h * 0.44);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.25, h * 0.58);
        ctx.lineTo(w * 0.50, h * 0.38);
        ctx.lineTo(w * 0.75, h * 0.58);
        ctx.stroke();
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPS-01', w * 0.5, h * 0.78, w - 64);
    }, { size: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_ops;
        const g = rHex(applied.accentColor, p.glow);
        const v = rHex(applied.accentColor, p.visor);
        if (matByName.mat_cmd_fatigue) matByName.mat_cmd_fatigue.color.set(p.fatigue);
        if (matByName.mat_cmd_vest) matByName.mat_cmd_vest.color.set(p.vest);
        if (matByName.mat_cmd_armor) matByName.mat_cmd_armor.color.set(p.armor);
        if (matByName.mat_cmd_gear) matByName.mat_cmd_gear.color.set(p.gear);
        if (matByName.mat_cmd_beret) matByName.mat_cmd_beret.color.set(p.beret);
        if (matByName.mat_cmd_metal) matByName.mat_cmd_metal.color.set(p.metal);
        if (matByName.mat_cmd_visor) {
            matByName.mat_cmd_visor.color.set(v);
            setDayEmissive(matByName.mat_cmd_visor, v, 0.05);
            setNightEmissive(matByName.mat_cmd_visor, v, 0.45);
        }
        if (matByName.mat_cmd_glow) {
            matByName.mat_cmd_glow.color.set(g);
            setDayEmissive(matByName.mat_cmd_glow, g, 0.3);
            setNightEmissive(matByName.mat_cmd_glow, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matFatigue);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cmd_torso', torsoSpec.makeTorsoGeo(), matFatigue));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cmd_tactical_vest', vestGeo, matVest)));
    vestGeo.dispose();

    const plateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const plateMesh = markNamedPart(makeMesh('cmd_plate_carrier', plateGeo, matArmor));
    plateMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plateMesh);
    plateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cmd_utility_belt', beltGeo, matGear)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.6), 0.12);
    const buckleMesh = makeMesh('cmd_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Front tactical magazine pouches (3x)
    for (const [idx, az] of [-0.36, 0, 0.36].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, az, 0.014 * S);
        const pouchGeo = makeRoundedBox(0.052 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const pouch = makeMesh(`cmd_mag_pouch_${idx}`, pouchGeo, matGear);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = az;
        trunk.upperTorsoHost.add(pouch);
        pouchGeo.dispose();

        const flapGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.042 * S, 0.006 * S, 2, 2.4);
        const flap = makeMesh(`cmd_mag_flap_${idx}`, flapGeo, matVest);
        flap.position.set(0, 0.032 * S, 0.004 * S);
        pouch.add(flap);
        flapGeo.dispose();
    }

    // Asymmetric cross-chest comms/ammo bandolier + left clavicle radio handset
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.46, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('cmd_bandolier', bandolierGeo, matGear)));
    bandolierGeo.dispose();

    const micPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.42, 0.016 * S);
    const micGeo = makeRoundedBox(0.038 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.5);
    const micMesh = makeMesh('cmd_shoulder_mic', micGeo, matSole);
    micMesh.position.set(micPos[0], trunk.toUpperTorsoY(micPos[1]), micPos[2]);
    micMesh.rotation.set(0, 0.42, -0.18);
    trunk.upperTorsoHost.add(micMesh);
    micGeo.dispose();

    const micLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const micLed = makeMesh('cmd_mic_led', micLedGeo, matGlow, false);
    micLed.position.set(0.008 * S, 0.016 * S, 0.012 * S);
    micMesh.add(micLed);
    micLedGeo.dispose();

    // Asymmetric hip canteen (left) & utility pouch (right)
    const canteenPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.56, 0.022 * S);
    const canteenGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.072 * S, 0.018 * S, 2, 2.5);
    const canteen = makeMesh('cmd_hip_canteen', canteenGeo, matArmor);
    canteen.position.set(canteenPos[0], canteenPos[1], canteenPos[2]);
    trunk.torsoPivot.add(canteen);
    canteenGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -Math.PI * 0.48, 0.018 * S);
    const hipPouchGeo = makeRoundedBox(0.050 * S, 0.078 * S, 0.068 * S, 0.012 * S, 2, 2.4);
    const hipPouch = makeMesh('cmd_hip_pouch_r', hipPouchGeo, matGear);
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    // Dedicated Back-View Focal Anchor: Tactical Field Radio Pack + Stencil Decal + Whip Antenna
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0);
    const radioZ = -(backSlice.rz + L.radioD * 0.42);
    const radioGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.radioW, L.radioH, L.radioD, 0.022 * S, 2, 2.5), 0.10);
    const radioBody = markNamedPart(makeMesh('cmd_radio_pack', radioGeo, matArmor));
    radioBody.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), radioZ);
    trunk.upperTorsoHost.add(radioBody);
    radioGeo.dispose();

    mountSurfaceDecal('cmd_radio_stencil', radioBody, matStencilDecal, [L.radioW * 0.68, L.radioH * 0.64], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const dialGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const radioDial = makeMesh('cmd_radio_dial', dialGeo, matMetal);
    radioDial.position.set(-0.045 * S, L.radioH * 0.48, 0);
    radioBody.add(radioDial);
    dialGeo.dispose();

    const antGeo = makeTaperedTube(
        [[0.058 * S, L.radioH * 0.44, 0], [0.064 * S, L.radioH * 0.44 + 0.14 * S, -0.012 * S], [0.072 * S, L.radioH * 0.44 + 0.28 * S, -0.032 * S]],
        [0.010 * S, 0.006 * S, 0.004 * S], 8, 8
    );
    radioBody.add(makeMesh('cmd_radio_antenna', antGeo, matSole));
    antGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const antTip = makeMesh('cmd_antenna_beacon', antTipGeo, matGlow, false);
    antTip.position.set(0.072 * S, L.radioH * 0.44 + 0.28 * S, -0.032 * S);
    radioBody.add(antTip);
    antTipGeo.dispose();

    const bedrollGeo = makeRoundedBox(L.radioW * 1.12, 0.068 * S, 0.068 * S, 0.030 * S, 2, 2.5);
    const bedroll = makeMesh('cmd_pack_bedroll', bedrollGeo, matVest);
    bedroll.position.set(0, -L.radioH * 0.50, -0.006 * S);
    radioBody.add(bedroll);
    bedrollGeo.dispose();

    // Neck bridge + sculpted tactical collar
    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.94, L.rNeck * 1.06, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.088 * S, 0.012 * S], [0.084 * S, 0.044 * S], [0.066 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const collarMesh = makeMesh('cmd_neck_collar', collarGeo, matVest);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Vinyl Head, Eyes, 6-Channel Morphs & Hair
    const headMesh = markNamedPart(makeMesh('cmd_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: colorway === 'night_stealth' ? '#00C8E6' : '#3B5946',
            pupilShape: 'round', highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'bare_head'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Headgear Variants (Structure Knob)
    if (headgearStyle === 'combat_helm') {
        const helmCfg = { style: 'combat_helm', faceOpenHalfWDeg: 56, chinGuard: false, browOverhang: 0.016 * S };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('cmd_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotY = L.headH * 0.46 + 0.045 * S;
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, visorPivotY, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-52, 6] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, 0.045 * S, 0]
        });
        const visorMesh = markNamedPart(makeMesh('cmd_tactical_goggles', visorGeo, matVisor));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        // Tactical comms ear-cups & NVG brow mount
        for (const sgn of [-1, 1]) {
            const cupGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, 2.4);
            const cup = makeMesh(`cmd_ear_comms_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matSole);
            cup.position.set(sgn * (L.headRx + 0.022 * S), L.headH * 0.42, 0.005 * S);
            trunk.headPivot.add(cup);
            cupGeo.dispose();
        }
        const nvgBracketGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.034 * S, 0.008 * S, 2, 2.5);
        const nvgBracket = makeMesh('cmd_nvg_mount', nvgBracketGeo, matMetal);
        nvgBracket.position.set(0, L.headH * 0.72, L.headRz + 0.022 * S);
        trunk.headPivot.add(nvgBracket);
        nvgBracketGeo.dispose();
    } else if (headgearStyle === 'beret') {
        const beretGroup = makeMesh('cmd_beret_band', makeLatheProfile([
            [0, 0], [L.headRx * 1.03, 0], [L.headRx * 1.05, 0.032 * S], [L.headRx * 0.98, 0.040 * S], [0, 0.040 * S]
        ], 20), matSole);
        beretGroup.position.set(0, L.headH * 0.72, -0.006 * S);
        beretGroup.rotation.set(-0.08, 0, -0.18);
        trunk.headPivot.add(markNamedPart(beretGroup));

        const beretCrownGeo = makeRoundedBox(L.headRx * 2.28, 0.095 * S, L.headRz * 2.24, 0.042 * S, 2, 2.5, 0.94);
        const beretCrown = makeMesh('cmd_beret_crown', beretCrownGeo, matBeret);
        beretCrown.position.set(-0.026 * S, 0.068 * S, -0.008 * S);
        beretGroup.add(beretCrown);
        beretCrownGeo.dispose();

        const badgeGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.014 * S, 0.008 * S, 2, 2.5);
        const badge = makeMesh('cmd_beret_insignia', badgeGeo, matMetal);
        badge.position.set(0.062 * S, 0.042 * S, L.headRz * 1.04);
        badge.rotation.y = 0.28;
        beretGroup.add(badge);
        badgeGeo.dispose();
    } else {
        const bandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.02, 0], [L.headRx * 1.03, 0.046 * S], [L.headRx * 1.00, 0.052 * S], [0, 0.052 * S]
        ], 20);
        const headband = markNamedPart(makeMesh('cmd_tactical_bandana', bandGeo, matBeret));
        headband.position.set(0, L.headH * 0.66, 0);
        trunk.headPivot.add(headband);
        bandGeo.dispose();

        const knotGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.036 * S, 0.012 * S, 2, 2.5);
        const knot = makeMesh('cmd_bandana_knot', knotGeo, matBeret);
        knot.position.set(0, 0.024 * S, -(L.headRz + 0.014 * S));
        headband.add(knot);
        knotGeo.dispose();
    }

    // Arms, Bracers, Wrist GPS, Gloved Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFatigue, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`cmd_bracer_${side}`, cuffGeo, matGear));
        cuffGeo.dispose();

        if (side === 'l') {
            const gpsGeo = makeRoundedBox(0.044 * S, 0.054 * S, 0.024 * S, 0.006 * S, 2, 2.5);
            const gps = makeMesh('cmd_wrist_gps', gpsGeo, matSole);
            gps.position.set(0.046 * S, -L.lowerArmLen * 0.56, 0.014 * S);
            gps.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(gps);
            gpsGeo.dispose();

            const scrGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.2);
            const scr = makeMesh('cmd_wrist_gps_screen', scrGeo, matGlow, false);
            scr.position.set(0, 0, 0.011 * S);
            gps.add(scr);
            scrGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matGear, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`cmd_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = makeRoundedBox(pW * 0.72, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.5);
                const subPlate = makeMesh(`cmd_pauldron_guard_${side}`, subGeo, matMetal);
                subPlate.position.set(sgn * (pW * 0.24), 0.048 * S, 0);
                subPlate.rotation.z = -sgn * 0.30;
                pPivot.add(subPlate);
                subGeo.dispose();
            }
        }
    }

    // Legs, Knee Pads, Right Thigh Holster & Combat Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFatigue, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.088 * S, 0.084 * S, 0.044 * S, 0.016 * S, 2, 2.4);
        const kneePad = makeMesh(`cmd_knee_pad_${side}`, kneeGeo, matSole);
        kneePad.position.set(0, -0.028 * S, 0.050 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const holGeo = makeRoundedBox(0.046 * S, 0.115 * S, 0.082 * S, 0.014 * S, 2, 2.4);
            const holster = makeMesh('cmd_thigh_holster', holGeo, matGear);
            holster.position.set(-0.068 * S, -L.upperLegLen * 0.52, 0.006 * S);
            leg.upperAttachFrame.add(holster);
            holGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matGear, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), radioZ - L.radioD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.095 * S), -0.04 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, 0.01 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_cmd_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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