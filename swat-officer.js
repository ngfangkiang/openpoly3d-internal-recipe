// Asset: swat_officer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tactical SWAT officer (1.75m, biped_humanoid, ballistic plate carrier, modular combat helmet/visor/NVG)
// Hardware: 11/15-bone hybrid skeleton, visor_pivot & pauldron_l/r_pivot, 7 blind-plug sockets, 2 capsule/sphere colliders

export const meta = {
    id: 'swat_officer',
    name: 'SWAT Tactical Officer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'swat', 'police', 'tactical', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_navy', options: ['metro_navy', 'urban_black', 'desert_breacher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_goggles', options: ['combat_goggles', 'riot_shield', 'nvg_mount'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro SWAT', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'combat_goggles', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Scout', values: { colorway: 'metro_navy', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'combat_goggles', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'urban_black', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'riot_shield', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops NVG', values: { colorway: 'urban_black', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'nvg_mount', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Riot', values: { colorway: 'desert_breacher', accentColor: '#FF9E2C', buildWidth: 1.10, pauldronsTier: 3, headgearStyle: 'riot_shield', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_riot_shield', 'swat_submachine_gun', 'armored_swat_van', 'flashbang_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_navy', 'urban_black', 'desert_breacher'], 'metro_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_goggles', 'riot_shield', 'nvg_mount'], 'combat_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        metro_navy: {
            bdu: '#2A364B', armor: '#1E242E', gear: '#323842', metal: '#6E7886',
            skin: '#F0C2A4', hair: '#2B2624', visor: '#8FD3F4', led: '#00E5FF', patchBg: '#181E27', patchTxt: '#E6EDF5'
        },
        urban_black: {
            bdu: '#252932', armor: '#1A1D24', gear: '#343944', metal: '#8892A2',
            skin: '#EBC0A3', hair: '#23262E', visor: '#7CC6EB', led: '#3B82F6', patchBg: '#14171D', patchTxt: '#F2F6FA'
        },
        desert_breacher: {
            bdu: '#8C7A5B', armor: '#463F34', gear: '#5A4733', metal: '#B39764',
            skin: '#E8B896', hair: '#382A22', visor: '#A5D8EA', led: '#FF9E2C', patchBg: '#332C24', patchTxt: '#F7E7CE'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.metro_navy;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rLegTop: 0.070 * S,
        rEye: 0.064 * 0.42 * S
    });

    const matSkin = makeMat('mat_swat_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBdu = makeMat('mat_swat_bdu', 'cloth_accent', { color: pal.bdu, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_swat_armor', 'primary_surface', { color: pal.armor, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines' });
    const matGear = makeMat('mat_swat_gear', 'secondary_trim', { color: pal.gear, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_swat_rubber', 'secondary_trim', { color: '#22262D', roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_swat_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_swat_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matVisor = makeMat('mat_swat_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.62,
        depthWrite: false, side: THREE.FrontSide, hdrClearcoat: 0.85
    });
    const matLed = makeMat('mat_swat_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSwatPatch = makeCanvasDecal('mat_swat_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchTxt;
        ctx.lineWidth = Math.max(4, h * 0.06);
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = pal.patchTxt;
        ctx.font = `900 ${Math.floor(h * 0.56)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWAT', w * 0.5, h * 0.53, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_navy;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_swat_bdu) matByName.mat_swat_bdu.color.set(p.bdu);
        if (matByName.mat_swat_armor) matByName.mat_swat_armor.color.set(p.armor);
        if (matByName.mat_swat_gear) matByName.mat_swat_gear.color.set(p.gear);
        if (matByName.mat_swat_metal) matByName.mat_swat_metal.color.set(p.metal);
        if (matByName.mat_swat_visor) matByName.mat_swat_visor.color.set(p.visor);
        if (matByName.mat_swat_led) {
            matByName.mat_swat_led.color.set(g);
            setDayEmissive(matByName.mat_swat_led, g, 0.22);
            setNightEmissive(matByName.mat_swat_led, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & BDU Torso
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + L.rLegTop * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBdu);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('swat_torso', torsoSpec.makeTorsoGeo(), matBdu));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('swat_bdu_jacket', jacketGeo, matBdu)));
    jacketGeo.dispose();

    // Kevlar Plate Carrier (Armor Shell)
    const carrierGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.24, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.022 * S });
    const carrierMesh = markNamedPart(makeMesh('swat_plate_carrier', carrierGeo, matArmor));
    carrierMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(carrierMesh);
    carrierGeo.dispose();

    // Front Tactical Chest Plaque + SWAT Patch Decal
    const chestPatchPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestPlaqueGeo = makeRoundedBox(0.145 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const chestPlaque = makeMesh('chest_id_plaque', chestPlaqueGeo, matGear);
    chestPlaque.position.set(0, trunk.toUpperTorsoY(chestPatchPos[1]), chestPatchPos[2] + 0.004 * S);
    trunk.upperTorsoHost.add(chestPlaque);
    chestPlaqueGeo.dispose();
    mountSurfaceDecal('decal_swat_chest', chestPlaque, matSwatPatch, [0.125 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost });

    // Front Triple MOLLE Magazine Pouches
    const pouchOffsets = [-0.072 * S, 0, 0.072 * S];
    for (const [idx, px] of pouchOffsets.entries()) {
        const ang = Math.atan2(px, L.torsoD * 0.55);
        const pPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.39, ang, 0.006 * S);
        const pGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.036 * S, 0.009 * S, 2, 2.4);
        const pMesh = makeMesh(`molle_mag_pouch_${idx + 1}`, pGeo, matGear);
        pMesh.position.set(pPos[0], trunk.toUpperTorsoY(pPos[1]), pPos[2] + 0.008 * S);
        pMesh.rotation.y = ang * 0.55;
        trunk.upperTorsoHost.add(pMesh);
        pGeo.dispose();
        const flapGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.042 * S, 0.006 * S, 2, 2.4);
        const flap = makeMesh(`molle_mag_flap_${idx + 1}`, flapGeo, matArmor);
        flap.position.set(0, 0.038 * S, 0.004 * S);
        pMesh.add(flap);
        flapGeo.dispose();
    }

    // Hero Asymmetry: Diagonal Sling Strap + Left Shoulder Tactical Radio & Whip Antenna
    const slingGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.32, L.torsoH * 0.88, 0.04 * S],
        [-L.torsoW * 0.42, L.torsoH * 0.16, -0.02 * S],
        { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false }
    );
    const slingMesh = makeMesh('tactical_sling_strap', slingGeo, matGear);
    slingMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(slingMesh);
    slingGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.52, 0.010 * S);
    const radioGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.032 * S, 0.008 * S, 2, 2.4);
    const radioBox = markNamedPart(makeMesh('shoulder_radio_l', radioGeo, matArmor));
    radioBox.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2] + 0.008 * S);
    radioBox.rotation.y = 0.38;
    trunk.upperTorsoHost.add(radioBox);
    radioGeo.dispose();

    const radioLed = makeMesh('shoulder_radio_led', makeRoundedBox(0.014 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.2), matLed, false);
    radioLed.position.set(0.008 * S, 0.020 * S, 0.015 * S);
    radioBox.add(radioLed);

    const antGeo = makeTaperedTube([[0, 0.032 * S, 0], [0.006 * S, 0.125 * S, -0.014 * S], [0.012 * S, 0.215 * S, -0.034 * S]], [0.006 * S, 0.0045 * S, 0.003 * S], 8, 6);
    radioBox.add(makeMesh('radio_whip_antenna', antGeo, matRubber));
    antGeo.dispose();

    // Back Focal Anchor: Rear Ballistic Pack + SWAT Back Patch + Breaching Canisters + Drag Handle
    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.008 * S);
    const packGeo = makeRoundedBox(0.21 * S * buildWidth, 0.24 * S, 0.088 * S, 0.024 * S, 2, 2.4);
    const backPack = markNamedPart(makeMesh('back_breach_pack', packGeo, matArmor));
    backPack.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - 0.032 * S);
    trunk.upperTorsoHost.add(backPack);
    packGeo.dispose();

    mountSurfaceDecal('decal_swat_back', backPack, matSwatPatch, [0.155 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.052 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost });

    const handleGeo = makeTaperedTube([[-0.055 * S, 0.115 * S, 0.01 * S], [-0.045 * S, 0.145 * S, -0.015 * S], [0.045 * S, 0.145 * S, -0.015 * S], [0.055 * S, 0.115 * S, 0.01 * S]], 0.010 * S, 10, 6);
    backPack.add(makeMesh('back_drag_handle', handleGeo, matGear));
    handleGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const canGeo = makeLatheProfile([[0, -0.048 * S], [0.022 * S, -0.048 * S], [0.024 * S, -0.040 * S], [0.024 * S, 0.036 * S], [0.018 * S, 0.046 * S], [0, 0.048 * S]], 12);
        const canMesh = makeMesh(`back_canister_${side}`, canGeo, matMetal);
        canMesh.position.set(sgn * 0.052 * S, -0.042 * S, -0.044 * S);
        backPack.add(canMesh);
        canGeo.dispose();
    }

    // Tactical Utility Belt & Pouches
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('swat_duty_belt', beltGeo, matGear)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('duty_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.004 * S);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const dumpPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.56, 0.012 * S);
    const dumpGeo = makeRoundedBox(0.052 * S, 0.092 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const dumpPouch = makeMesh('belt_dump_pouch_l', dumpGeo, matGear);
    dumpPouch.position.set(dumpPos[0] + 0.014 * S, dumpPos[1] - 0.01 * S, dumpPos[2]);
    trunk.torsoPivot.add(dumpPouch);
    dumpGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.52, 0.012 * S);
    const medGeo = makeRoundedBox(0.048 * S, 0.076 * S, 0.064 * S, 0.012 * S, 2, 2.4);
    const medPouch = makeMesh('belt_med_pouch_r', medGeo, matArmor);
    medPouch.position.set(medPos[0] - 0.012 * S, medPos[1], medPos[2]);
    trunk.torsoPivot.add(medPouch);
    medGeo.dispose();

    // Neck Bridge & Ballistic Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([[0.062 * S, 0], [0.092 * S, 0.006 * S], [0.088 * S, 0.048 * S], [0.064 * S, 0.052 * S]], 16);
    const collarMesh = makeMesh('ballistic_neck_collar', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, 6-Channel Facial Morphs & Under-Helmet Hair
    const headMesh = markNamedPart(makeMesh('swat_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: '#3A4A5E', pupilShape: roleProfile.pupilShape,
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Ballistic Combat Helmet + Side ARC Rails + Comms Headset + Modular Headgear
    const helmCfg = {
        style: 'combat_helm',
        expand: 1.08,
        crownExpand: 1.09,
        sideExpand: 1.08,
        backExpand: 1.09,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 20,
        faceBotElevDeg: -22,
        browOverhang: 0.014 * S
    };
    const helmGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('swat_combat_helmet', helmGeo, matArmor));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cupGeo = makeRoundedBox(0.036 * S, 0.082 * S, 0.072 * S, 0.014 * S, 2, 2.4);
        const cup = makeMesh(`comms_earcup_${side}`, cupGeo, matGear);
        cup.position.set(sgn * (L.headRx * 1.09), L.headH * 0.44, -0.012 * S);
        trunk.headPivot.add(cup);
        cupGeo.dispose();

        const railGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.135 * S, 0.005 * S, 2, 2.4);
        const rail = makeMesh(`helmet_arc_rail_${side}`, railGeo, matMetal);
        rail.position.set(sgn * (L.headRx * 1.10), L.headH * 0.56, 0.006 * S);
        trunk.headPivot.add(rail);
        railGeo.dispose();
    }

    // Asymmetric Left Boom Mic & Right Helmet Tactical Torch
    const boomGeo = makeTaperedTube([[L.headRx * 1.08, L.headH * 0.40, 0.012 * S], [L.headRx * 0.92, L.headH * 0.34, 0.145 * S], [L.headRx * 0.24, L.headH * 0.31, L.headRz * 1.08]], 0.007 * S, 10, 6);
    trunk.headPivot.add(makeMesh('comms_boom_mic', boomGeo, matRubber));
    boomGeo.dispose();

    const torchGeo = makeLatheProfile([[0, -0.032 * S], [0.014 * S, -0.032 * S], [0.015 * S, 0.022 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]], 10);
    const torchMesh = makeMesh('helmet_torch_r', torchGeo, matMetal);
    torchMesh.rotation.x = Math.PI * 0.5;
    torchMesh.position.set(-L.headRx * 1.15, L.headH * 0.57, 0.038 * S);
    trunk.headPivot.add(torchMesh);
    torchGeo.dispose();
    const torchLens = makeMesh('helmet_torch_lens', makeRoundedBox(0.022 * S, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.2), matLed, false);
    torchLens.position.set(-L.headRx * 1.15, L.headH * 0.57, 0.072 * S);
    trunk.headPivot.add(torchLens);

    if (headgearStyle === 'combat_goggles') {
        const goggleGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S });
        const goggleMesh = markNamedPart(makeMesh('tactical_goggles_visor', goggleGeo, matVisor, false));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else if (headgearStyle === 'riot_shield') {
        const pivotRel = [0, 0.045 * S, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + pivotRel[1], pivotRel[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const shieldGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'riot_shield', visorThick: 0.010 * S, pivotOrigin: pivotRel });
        const shieldMesh = markNamedPart(makeMesh('riot_face_shield', shieldGeo, matVisor, false));
        visorOffset.add(shieldMesh);
        shieldGeo.dispose();
        for (const sgn of [-1, 1]) {
            const knob = makeMesh(`visor_hinge_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 10), matMetal);
            knob.rotation.z = Math.PI * 0.5;
            knob.position.set(sgn * (L.headRx * 1.13), 0, 0);
            visorOffset.add(knob);
        }
    } else {
        const nvgPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.145 * S, L.headRz * 1.05], {
            role: 'nvg_flip_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-80, 10] }
        });
        const nvgOffset = makeOffsetGroup(nvgPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const shroudGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.028 * S, 0.008 * S, 2, 2.4);
        nvgOffset.add(makeMesh('nvg_forehead_shroud', shroudGeo, matMetal));
        shroudGeo.dispose();
        const bridgeGeo = makeRoundedBox(0.118 * S, 0.026 * S, 0.048 * S, 0.006 * S, 2, 2.4);
        const bridge = makeMesh('nvg_mount_bridge', bridgeGeo, matArmor);
        bridge.position.set(0, -0.042 * S, 0.048 * S);
        nvgOffset.add(bridge);
        bridgeGeo.dispose();
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tubeGeo = makeLatheProfile([[0, -0.042 * S], [0.022 * S, -0.042 * S], [0.024 * S, 0.032 * S], [0.028 * S, 0.044 * S], [0, 0.044 * S]], 12);
            const tube = markNamedPart(makeMesh(`nvg_optic_tube_${side}`, tubeGeo, matArmor));
            tube.rotation.x = Math.PI * 0.5;
            tube.position.set(sgn * 0.048 * S, -0.062 * S, 0.066 * S);
            nvgOffset.add(tube);
            tubeGeo.dispose();
            const lens = makeMesh(`nvg_lens_${side}`, new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.008 * S, 10), matLed, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(sgn * 0.048 * S, -0.062 * S, 0.110 * S);
            nvgOffset.add(lens);
        }
    }

    // Arms, Forearm Guards, Tactical Gloves & Tiered Ballistic Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBdu, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`forearm_guard_${side}`, cuffGeo, matGear));
        cuffGeo.dispose();

        const elbowGeo = makeRoundedBox(0.058 * S, 0.066 * S, 0.036 * S, 0.014 * S, 2, 2.4);
        const elbowPad = makeMesh(`elbow_pad_${side}`, elbowGeo, matArmor);
        elbowPad.position.set(0, -0.012 * S, -0.042 * S);
        arm.lowerAttachFrame.add(elbowPad);
        elbowGeo.dispose();

        if (side === 'l') {
            const gpsGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.4);
            const gpsUnit = makeMesh('wrist_gps_l', gpsGeo, matArmor);
            gpsUnit.position.set(0.034 * S, -L.lowerArmLen * 0.62, 0.024 * S);
            gpsUnit.rotation.y = 0.65;
            arm.lowerAttachFrame.add(gpsUnit);
            gpsGeo.dispose();
            const gpsScreen = makeMesh('wrist_gps_screen', makeRoundedBox(0.030 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.2), matLed, false);
            gpsScreen.position.set(0, 0, 0.011 * S);
            gpsUnit.add(gpsScreen);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.138 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.35 / Math.max(0.05, 0.138 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`ballistic_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier === 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.092 * S, 0.018 * S, 2.6 / Math.max(0.05, pW * 0.88), 1.2 / Math.max(0.05, 0.092 * S), { oval: 0.70 }), 0.10);
                const subPlate = makeMesh(`bicep_guard_${side}`, subGeo, matGear);
                subPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subPlate.position.set(sgn * (pW * 0.52), -0.052 * S, 0);
                pPivot.add(subPlate);
                subGeo.dispose();
            }
        }
    }

    // Legs, Hard-Shell Knee Pads, Drop-Leg Holster & Combat Boots
    let rightLegUpperBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBdu, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegTop, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLegUpperBone = leg.upperBone;

        const kneeGeo = makeRoundedBox(0.088 * S, 0.094 * S, 0.044 * S, 0.018 * S, 2, 2.5);
        const kneePad = markNamedPart(makeMesh(`knee_pad_${side}`, kneeGeo, matArmor));
        kneePad.position.set(0, -0.012 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const holGeo = makeRoundedBox(0.048 * S, 0.135 * S, 0.084 * S, 0.014 * S, 2, 2.4);
            const holster = markNamedPart(makeMesh('drop_leg_holster_r', holGeo, matArmor));
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.48, 0.010 * S);
            leg.upperAttachFrame.add(holster);
            holGeo.dispose();
            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('holster_thigh_strap_r', strapGeo, matGear));
            strapGeo.dispose();
        } else {
            const cargoGeo = makeRoundedBox(0.042 * S, 0.105 * S, 0.088 * S, 0.012 * S, 2, 2.4);
            const cargo = makeMesh('thigh_cargo_pouch_l', cargoGeo, matGear);
            cargo.position.set(0.068 * S, -L.upperLegLen * 0.46, 0.006 * S);
            leg.upperAttachFrame.add(cargo);
            cargoGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matGear, sole: matRubber, hardware: matMetal }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Mandatory + Role-Specific Blind-Plug Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    if (rightLegUpperBone) {
        addSocket('thigh_holster_r', rightLegUpperBone, [-0.095 * S, -L.upperLegLen * 0.48, 0.015 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_ranged', 'weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_swat_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(headMesh, { name: 'col_swat_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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