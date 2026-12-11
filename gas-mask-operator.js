// Asset: gas_mask_operator | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Tactical Gas Mask Operator (biped_humanoid · Hybrid Skinned · 4-View Polish)

export const meta = {
    id: 'gas_mask_operator',
    name: 'Gas Mask Operator',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'tactical', 'hazmat', 'scifi_trooper', 'operator', 'gas_mask', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_slate', options: ['urban_slate', 'hazmat_amber', 'bio_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_helm', options: ['tactical_helm', 'hazmat_hood', 'heavy_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Breacher', values: { colorway: 'urban_slate', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'tactical_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bio Recon', values: { colorway: 'bio_ranger', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'hazmat_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazmat', values: { colorway: 'hazmat_amber', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'heavy_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'urban_slate', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'heavy_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Decon Scout', values: { colorway: 'hazmat_amber', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'hazmat_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_breacher_rifle', 'hazmat_filter_backpack', 'biohazard_supply_crate', 'quarantine_checkpoint_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_slate', 'hazmat_amber', 'bio_ranger'], 'urban_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_helm', 'hazmat_hood', 'heavy_visor'], 'tactical_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        urban_slate: { suit: '#3F4A59', armor: '#2B313C', rubber: '#22262E', metal: '#8E9AA8', leather: '#4D3B2C', canister: '#56644B', balaclava: '#313742', glow: '#00E5FF' },
        hazmat_amber: { suit: '#D69A2B', armor: '#343A45', rubber: '#22262E', metal: '#A8B4C2', leather: '#5A3A22', canister: '#46505C', balaclava: '#2E333C', glow: '#FF9E2C' },
        bio_ranger: { suit: '#3A6E53', armor: '#2A332E', rubber: '#202624', metal: '#B8A878', leather: '#523A28', canister: '#6C7352', balaclava: '#2A312D', glow: '#39E58C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.urban_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        rCanister: 0.040 * S, rTank: 0.044 * S, rGoggle: 0.048 * S
    });

    const matSuit = makeMat('mat_op_suit', 'cloth_accent', { color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_op_armor', 'primary_surface', { color: pal.armor, roughness: 0.52, metalness: 0.12, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_op_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matLeather = makeMat('mat_op_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_op_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matCanister = makeMat('mat_op_canister', 'primary_surface', { color: pal.canister, roughness: 0.48, metalness: 0.22 });
    const matBalaclava = makeMat('mat_op_balaclava', 'organic_skin', { color: pal.balaclava, roughness: 0.62, metalness: 0.02, aoBottom: 0.76 });
    const matDarkLens = makeMat('mat_op_dark_lens', 'primary_surface', { color: '#182430', roughness: 0.12, metalness: 0.35 });
    const matGlass = makeMat('mat_op_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_op_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalGauge = makeCanvasDecal('decal_op_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#182028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA8B8';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#39E58C';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.78, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#FF5252';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.85, Math.PI * 2.22);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.74, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D8E4F0';
        ctx.font = `bold ${Math.round(w * 0.14)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('O2', w * 0.5, h * 0.78, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 0.45 });

    const decalPatch = makeCanvasDecal('decal_op_patch', (ctx, w, h) => {
        ctx.fillStyle = '#252B34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('CBRN-04', w * 0.5, h * 0.54, w * 0.76);
        ctx.fillStyle = '#9AA8B8';
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.fillText('UNIT SEAL', w * 0.5, h * 0.80, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.76 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_op_suit) matByName.mat_op_suit.color.set(p.suit);
        if (matByName.mat_op_armor) matByName.mat_op_armor.color.set(p.armor);
        if (matByName.mat_op_rubber) matByName.mat_op_rubber.color.set(p.rubber);
        if (matByName.mat_op_metal) matByName.mat_op_metal.color.set(p.metal);
        if (matByName.mat_op_leather) matByName.mat_op_leather.color.set(p.leather);
        if (matByName.mat_op_canister) matByName.mat_op_canister.color.set(p.canister);
        if (matByName.mat_op_balaclava) matByName.mat_op_balaclava.color.set(p.balaclava);
        if (matByName.mat_op_glow) {
            matByName.mat_op_glow.color.set(g);
            setDayEmissive(matByName.mat_op_glow, g, 0.22);
            setNightEmissive(matByName.mat_op_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRubber);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('operator_torso', torsoSpec.makeTorsoGeo(), matRubber));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('operator_jacket', jacketGeo, matSuit)));
    jacketGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S });
    const vestMesh = markNamedPart(makeMesh('plate_carrier', vestGeo, matArmor));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckle = makeMesh('belt_buckle', makeRoundedBox(0.062 * S, 0.050 * S, 0.024 * S, 0.008 * S, 2, 2.6), matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    for (let i = -1; i <= 1; i++) {
        const ang = i * 0.34;
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, ang, 0.012 * S);
        const pouch = makeMesh(`mag_pouch_${i + 2}`, makeRoundedBox(0.052 * S, 0.088 * S, 0.036 * S, 0.009 * S, 2, 2.4), matArmor);
        pouch.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2]);
        pouch.rotation.y = ang;
        trunk.upperTorsoHost.add(pouch);
        const flap = makeMesh(`mag_flap_${i + 2}`, makeRoundedBox(0.054 * S, 0.024 * S, 0.038 * S, 0.006 * S, 2, 2.4), matLeather);
        flap.position.set(0, 0.034 * S, 0.004 * S);
        pouch.add(flap);
    }

    const patchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, -0.26, 0.006 * S);
    const patchHost = makeMesh('chest_id_plate', makeRoundedBox(0.088 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.6), matRubber);
    patchHost.position.set(patchPos[0], trunk.toUpperTorsoY(patchPos[1]), patchPos[2]);
    patchHost.rotation.y = -0.26;
    trunk.upperTorsoHost.add(patchHost);
    mountSurfaceDecal('chest_id_decal', patchHost, decalPatch, [0.076 * S, 0.036 * S], { face: '+z', surfaceOffset: 0.0045 });

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.74, 0.24, 0.012 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    });
    const coreHousing = markNamedPart(makeMesh('chest_sensor_box', makeRecessedPanel(0.068 * S, 0.068 * S, 0.028 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '+z' }), matMetal));
    coreHousing.rotation.y = 0.24;
    corePivot.add(coreHousing);
    const coreLed = makeMesh('chest_sensor_led', makeRoundedBox(0.034 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.6), matGlow, false);
    coreLed.position.set(0, 0, 0.012 * S);
    coreHousing.add(coreLed);

    const slingGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.56, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('tactical_bandolier', slingGeo, matLeather)));
    slingGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.68, 0.014 * S);
    const radioMesh = markNamedPart(makeMesh('chest_radio_l', makeRoundedBox(0.044 * S, 0.082 * S, 0.032 * S, 0.008 * S, 2, 2.4), matRubber));
    radioMesh.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioMesh.rotation.y = 0.68;
    trunk.upperTorsoHost.add(radioMesh);
    const radioAnt = makeMesh('chest_radio_ant', new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.11 * S, 6), matMetal);
    radioAnt.position.set(0.010 * S, 0.088 * S, 0);
    radioMesh.add(radioAnt);

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.42, 0.014 * S);
    const hipPouch = makeMesh('hip_utility_pouch_r', makeRoundedBox(0.046 * S, 0.082 * S, 0.068 * S, 0.010 * S, 2, 2.4), matLeather);
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);

    const backZ = -(L.torsoD * 0.5 + 0.036 * S);
    const packFrame = markNamedPart(makeMesh('rebreather_frame', makeRoundedBox(0.22 * S, 0.25 * S, 0.056 * S, 0.016 * S, 2, 2.4), matArmor));
    packFrame.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.58), backZ);
    trunk.upperTorsoHost.add(packFrame);

    const tankGeo = makeLatheProfile([
        [0, -0.105 * S], [L.rTank * 0.72, -0.105 * S], [L.rTank, -0.082 * S],
        [L.rTank, 0.072 * S], [L.rTank * 0.78, 0.098 * S], [L.rTank * 0.36, 0.112 * S], [0, 0.112 * S]
    ], 14);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tank = markNamedPart(makeMesh(`rebreather_tank_${side}`, tankGeo, matCanister));
        tank.position.set(sgn * 0.056 * S, trunk.toUpperTorsoY(L.torsoH * 0.59), backZ - 0.046 * S);
        trunk.upperTorsoHost.add(tank);
        const strapBand = makeMesh(`tank_band_${side}`, new THREE.CylinderGeometry(L.rTank * 1.08, L.rTank * 1.08, 0.022 * S, 12), matMetal);
        strapBand.position.set(0, 0.01 * S, 0);
        tank.add(strapBand);
    }
    tankGeo.dispose();

    const manifold = makeMesh('rebreather_manifold', makeRoundedBox(0.14 * S, 0.040 * S, 0.052 * S, 0.010 * S, 2, 2.4), matMetal);
    manifold.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.84), backZ - 0.042 * S);
    trunk.upperTorsoHost.add(manifold);

    const dialGeo = makeLatheProfile([[0, -0.010 * S], [0.028 * S, -0.010 * S], [0.028 * S, 0.010 * S], [0, 0.010 * S]], 14);
    const dialBezel = makeMesh('rebreather_dial_bezel', dialGeo, matMetal);
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.84), backZ - 0.072 * S);
    trunk.upperTorsoHost.add(dialBezel);
    dialGeo.dispose();
    mountSurfaceDecal('rebreather_dial_face', dialBezel, decalGauge, [0.048 * S, 0.048 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const backLed = makeMesh('rebreather_status_led', makeRoundedBox(0.058 * S, 0.016 * S, 0.016 * S, 0.004 * S, 2, 2.6), matGlow, false);
    backLed.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.40), backZ - 0.032 * S);
    trunk.upperTorsoHost.add(backLed);

    const hosePts = [
        [0.056 * S, trunk.toUpperTorsoY(L.torsoH * 0.86), backZ - 0.042 * S],
        [0.098 * S, trunk.toUpperTorsoY(L.torsoH * 0.99), backZ + 0.020 * S],
        [0.088 * S, trunk.toUpperTorsoY(L.torsoH * 1.03), 0.035 * S],
        [0.042 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), 0.068 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, [0.015 * S, 0.014 * S, 0.014 * S, 0.013 * S], 14, 8, { profile: 'round', capEnds: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('breather_hose', hoseGeo, matRubber)));
    hoseGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matBalaclava);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.088 * S, 0.026 * S], [0.074 * S, 0.056 * S], [0.060 * S, 0.056 * S], [0, 0.056 * S]
    ], 14);
    const neckCollar = markNamedPart(makeMesh('neck_seal_collar', collarGeo, matRubber));
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('operator_head', makeVinylHead(L.headH, 20), matBalaclava));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const snoutGeo = makeLatheProfile([
        [0, -0.020 * S], [0.072 * S, -0.016 * S], [0.064 * S, 0.036 * S],
        [0.048 * S, 0.066 * S], [0.034 * S, 0.076 * S], [0, 0.076 * S]
    ], 14);
    const snoutPt = evalVinylHeadPoint(L.headH, 0, -24, -0.018 * S);
    const maskSnout = markNamedPart(makeMesh('gas_mask_snout', snoutGeo, matRubber));
    maskSnout.position.set(snoutPt[0], headCenterY + snoutPt[1], snoutPt[2]);
    maskSnout.rotation.x = Math.PI * 0.56;
    trunk.headPivot.add(maskSnout);
    snoutGeo.dispose();

    const valveCapGeo = makeLatheProfile([
        [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.032 * S, 0.012 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const exhaleValve = makeMesh('mask_exhale_valve', valveCapGeo, matMetal);
    exhaleValve.position.set(0, 0.074 * S, 0);
    maskSnout.add(exhaleValve);
    valveCapGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCanister * 0.62, -0.014 * S], [L.rCanister * 0.96, 0.002 * S],
        [L.rCanister, 0.016 * S], [L.rCanister * 0.92, 0.024 * S], [L.rCanister, 0.034 * S],
        [L.rCanister * 0.96, 0.048 * S], [L.rCanister * 0.72, 0.056 * S], [0, 0.056 * S]
    ], 14);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cPt = evalVinylHeadPoint(L.headH, sgn * 38, -28, 0.002 * S);
        const canister = markNamedPart(makeMesh(`filter_canister_${side}`, canisterGeo, matCanister));
        canister.position.set(cPt[0], headCenterY + cPt[1], cPt[2]);
        canister.rotation.set(Math.PI * 0.54, 0, -sgn * 0.62);
        trunk.headPivot.add(canister);
        const cRing = makeMesh(`filter_collar_${side}`, new THREE.CylinderGeometry(L.rCanister * 0.86, L.rCanister * 0.86, 0.012 * S, 12), matMetal);
        cRing.position.set(0, 0.004 * S, 0);
        canister.add(cRing);
    }
    canisterGeo.dispose();

    const goggleGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rGoggle * 1.06, -0.018 * S], [L.rGoggle * 1.08, 0.014 * S],
        [L.rGoggle * 0.92, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const lensGeo = makeLatheProfile([
        [0, 0], [L.rGoggle * 0.84, 0], [L.rGoggle * 0.78, 0.010 * S], [0, 0.014 * S]
    ], 14);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gPt = evalVinylHeadPoint(L.headH, sgn * 23, -1, -0.004 * S);
        const goggleRim = markNamedPart(makeMesh(`goggle_rim_${side}`, goggleGeo, matRubber));
        goggleRim.position.set(gPt[0], headCenterY + gPt[1], gPt[2]);
        goggleRim.rotation.set(Math.PI * 0.5, 0, -sgn * 0.34);
        trunk.headPivot.add(goggleRim);
        const goggleBack = makeMesh(`goggle_back_${side}`, new THREE.CylinderGeometry(L.rGoggle * 0.84, L.rGoggle * 0.84, 0.008 * S, 14), matDarkLens);
        goggleBack.position.set(0, 0.014 * S, 0);
        goggleRim.add(goggleBack);
        const goggleLens = makeMesh(`goggle_lens_${side}`, lensGeo, matGlass, false);
        goggleLens.position.set(0, 0.019 * S, 0);
        goggleRim.add(goggleLens);
        const hudDot = makeMesh(`goggle_hud_${side}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.006 * S, 8), matGlow, false);
        hudDot.position.set(sgn * 0.012 * S, 0.019 * S, 0.004 * S);
        goggleRim.add(hudDot);
    }
    goggleGeo.dispose();
    lensGeo.dispose();

    const bridgePt = evalVinylHeadPoint(L.headH, 0, -1, 0.008 * S);
    const goggleBridge = makeMesh('goggle_bridge', makeRoundedBox(0.056 * S, 0.026 * S, 0.026 * S, 0.007 * S, 2, 2.4), matRubber);
    goggleBridge.position.set(bridgePt[0], headCenterY + bridgePt[1], bridgePt[2]);
    trunk.headPivot.add(goggleBridge);

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBalaclava, vocoderFrame: matMetal, vocoderGlow: matGlow }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'visor_vocoder', accentColor: glowHex
    });

    if (headgearStyle === 'hazmat_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', expand: 0.022 * S, crownExpand: 0.028 * S,
            faceOpenHalfWDeg: 52, faceTopElevDeg: 26, faceBotElevDeg: -42
        });
        const hoodMesh = markNamedPart(makeMesh('hazmat_hood', hoodGeo, matSuit));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const sealPt = evalVinylHeadPoint(L.headH, 0, 26, 0.020 * S);
        const hoodSeal = makeMesh('hood_brow_seal', makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.4), matRubber);
        hoodSeal.position.set(sealPt[0], headCenterY + sealPt[1], sealPt[2]);
        trunk.headPivot.add(hoodSeal);
    } else {
        const helmCfg = headgearStyle === 'heavy_visor'
            ? { style: 'combat_helm', expand: 0.022 * S, crownExpand: 0.026 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 24, faceBotElevDeg: -20, chinGuard: false }
            : { style: 'combat_helm', expand: 0.020 * S, crownExpand: 0.024 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 22, faceBotElevDeg: -36, chinGuard: false };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('tactical_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const shroudPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const nvgShroud = makeMesh('nvg_shroud', makeRoundedBox(0.056 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.4), matMetal);
        nvgShroud.position.set(shroudPt[0], headCenterY + shroudPt[1], shroudPt[2]);
        nvgShroud.rotation.x = -0.35;
        trunk.headPivot.add(nvgShroud);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rPt = evalVinylHeadPoint(L.headH, sgn * 90, 4, 0.026 * S);
            const rail = makeMesh(`helm_rail_${side}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.11 * S, 0.006 * S, 2, 2.4), matRubber);
            rail.position.set(rPt[0], headCenterY + rPt[1], rPt[2]);
            trunk.headPivot.add(rail);
        }

        const commsPt = evalVinylHeadPoint(L.headH, -92, -6, 0.030 * S);
        const commsPod = markNamedPart(makeMesh('comms_headset_r', makeRoundedBox(0.034 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, 2.4), matRubber));
        commsPod.position.set(commsPt[0], headCenterY + commsPt[1], commsPt[2]);
        trunk.headPivot.add(commsPod);
        const commsAnt = makeMesh('comms_whip_antenna', new THREE.CylinderGeometry(0.004 * S, 0.007 * S, 0.16 * S, 6), matMetal);
        commsAnt.position.set(-0.006 * S, 0.105 * S, -0.012 * S);
        commsAnt.rotation.x = -0.18;
        commsPod.add(commsAnt);

        if (headgearStyle === 'heavy_visor') {
            const visorPivotOffset = [0, 0.052 * S, 0.018 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, headCenterY + visorPivotOffset[1], visorPivotOffset[2]], {
                role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-58, 0] }
            });
            const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOffset });
            visorPivot.add(markNamedPart(makeMesh('riot_visor_shield', visorGeo, matGlass, false)));
            visorGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, cuffGeo, matArmor));
        cuffGeo.dispose();

        if (side === 'l') {
            const wristPad = makeMesh('wrist_scanner_l', makeRoundedBox(0.036 * S, 0.064 * S, 0.022 * S, 0.006 * S, 2, 2.4), matRubber);
            wristPad.position.set(0.046 * S, -L.lowerArmLen * 0.56, 0.024 * S);
            wristPad.rotation.y = 0.45;
            arm.lowerAttachFrame.add(wristPad);
            const wristLed = makeMesh('wrist_scanner_led', makeRoundedBox(0.022 * S, 0.036 * S, 0.008 * S, 0.002 * S, 2, 2.6), matGlow, false);
            wristLed.position.set(0, 0, 0.010 * S);
            wristPad.add(wristLed);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const ridge = makeMesh(`pauldron_ridge_${side}`, makeRoundedBox(0.052 * S, 0.026 * S, 0.095 * S, 0.007 * S, 2, 2.4), matMetal);
                ridge.position.set(sgn * (pW * 0.28), 0.046 * S, 0);
                ridge.rotation.z = -sgn * 0.24;
                pPivot.add(ridge);
            }
        }
    }

    let rightLegUpperBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLegUpperBone = leg.upperBone;

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.074 * S, 0.082 * S, 0.032 * S, 0.014 * S, 2, 2.4), matArmor);
        kneePad.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        if (side === 'r') {
            const thighHolster = makeMesh('thigh_holster_mesh_r', makeRoundedBox(0.044 * S, 0.11 * S, 0.078 * S, 0.010 * S, 2, 2.4), matRubber);
            thighHolster.position.set(-0.072 * S, -L.upperLegLen * 0.52, 0.006 * S);
            leg.upperAttachFrame.add(thighHolster);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matRubber, sole: matArmor, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - 0.088 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.10 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (rightLegUpperBone) {
        addSocket('thigh_holster_r', rightLegUpperBone, [-0.095 * S, -L.upperLegLen * 0.52, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_operator_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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