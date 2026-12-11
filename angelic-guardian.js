// Asset: angelic_guardian | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Celestial Paladin-Guardian with Articulated Avian Wings, Halo & Layered Plate
// Rig: biped_humanoid (lite_11 / standard_15) + wing_hub_pivot + pauldron_l/r_pivot + halo_pivot + tabard_bones

export const meta = {
    id: 'angelic_guardian',
    name: 'Angelic Guardian',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.62,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_wings'],
    sceneTags: ['character', 'angel', 'guardian', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'seraph_ivory',
            options: ['seraph_ivory', 'archon_azure', 'twilight_valkyrie']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: {
            type: 'select',
            group: 'structure',
            default: 'halo_circlet',
            options: ['halo_circlet', 'winged_helm', 'bare']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Seraph Guardian',
            values: { colorway: 'seraph_ivory', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'halo_circlet', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Novice Cherub',
            values: { colorway: 'seraph_ivory', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Archon Commander',
            values: { colorway: 'archon_azure', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'winged_helm', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Twilight Valkyrie',
            values: { colorway: 'twilight_valkyrie', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'winged_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Vanguard',
            values: { colorway: 'archon_azure', accentColor: '#FF9E2C', buildWidth: 0.97, pauldronsTier: 3, headgearStyle: 'halo_circlet', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['radiant_greatsword', 'seraphim_kite_shield', 'celestial_feather_wings', 'sanctuary_bell_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeBackMountWingChain, buildAvianWingPlumage, bindAutoSkinByAxis,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['seraph_ivory', 'archon_azure', 'twilight_valkyrie'], 'seraph_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['halo_circlet', 'winged_helm', 'bare'], 'halo_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        seraph_ivory: {
            tunic: '#F4EFE4', sash: '#2F6FD6', steel: '#C8D3DF', darkSteel: '#46505E',
            gold: '#D8A84E', leather: '#6B462B', skin: '#F4C6A8', hair: '#D9A95B',
            feather: '#F7F9FC', covert: '#E9D4A2', gem: '#FFBE3B'
        },
        archon_azure: {
            tunic: '#2B5EA8', sash: '#EFEAE0', steel: '#C6D4E2', darkSteel: '#394659',
            gold: '#E0B454', leather: '#4B3626', skin: '#F2C1A0', hair: '#C7D0DC',
            feather: '#EDF5FC', covert: '#9AC3E8', gem: '#00E5FF'
        },
        twilight_valkyrie: {
            tunic: '#2A3148', sash: '#A8324A', steel: '#525C6E', darkSteel: '#2B303C',
            gold: '#D49B54', leather: '#3B2A22', skin: '#EBC0A6', hair: '#292E3A',
            feather: '#D6DCE8', covert: '#6B7A99', gem: '#FF5C8D'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.seraph_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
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
        soleH: 0.044 * S,
        wingScale: S * 0.92
    });

    const matSkin = makeMat('mat_guardian_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_guardian_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matTunic = makeMat('mat_guardian_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matSash = makeMat('mat_guardian_sash', 'cloth_accent', { color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_guardian_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_guardian_steel', 'primary_surface', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.28 });
    const matDarkSteel = makeMat('mat_guardian_dark_steel', 'secondary_trim', { color: pal.darkSteel, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matGold = makeMat('mat_guardian_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_guardian_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matFeather = makeMat('mat_guardian_feather', 'primary_surface', { color: pal.feather, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_guardian_covert', 'secondary_trim', { color: pal.covert, roughness: 0.54, metalness: 0.08, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_guardian_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.12,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_guardian_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#FFF8DF');
        grad.addColorStop(0.55, pal.gold);
        grad.addColorStop(1, '#7A561E');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rOut = i % 2 === 0 ? rad * 0.72 : rad * 0.46;
            const rIn = rad * 0.22;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx.lineTo(cx + Math.cos(a + 0.22) * rIn, cy + Math.sin(a + 0.22) * rIn);
            ctx.lineTo(cx + Math.cos(a - 0.22) * rIn, cy + Math.sin(a - 0.22) * rIn);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.35,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.seraph_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_guardian_tunic) matByName.mat_guardian_tunic.color.set(p.tunic);
        if (matByName.mat_guardian_sash) matByName.mat_guardian_sash.color.set(p.sash);
        if (matByName.mat_guardian_steel) matByName.mat_guardian_steel.color.set(p.steel);
        if (matByName.mat_guardian_dark_steel) matByName.mat_guardian_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_guardian_gold) matByName.mat_guardian_gold.color.set(p.gold);
        if (matByName.mat_guardian_leather) matByName.mat_guardian_leather.color.set(p.leather);
        if (matByName.mat_guardian_hair) matByName.mat_guardian_hair.color.set(p.hair);
        if (matByName.mat_guardian_feather) matByName.mat_guardian_feather.color.set(p.feather);
        if (matByName.mat_guardian_covert) matByName.mat_guardian_covert.color.set(p.covert);
        if (matByName.mat_guardian_gem) {
            matByName.mat_guardian_gem.color.set(g);
            setDayEmissive(matByName.mat_guardian_gem, g, 0.32);
            setNightEmissive(matByName.mat_guardian_gem, g, 1.40);
        }
        if (matByName.mat_guardian_crest_decal) {
            setDayEmissive(matByName.mat_guardian_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_guardian_crest_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkSteel);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('guardian_torso', torsoSpec.makeTorsoGeo(), matDarkSteel));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guardian_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.018 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('guardian_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const chestMedallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.003 * S);
    const rMedallion = 0.052 * S;
    const medGeo = makeLatheProfile([
        [0, 0],
        [rMedallion * 1.08, 0],
        [rMedallion * 1.08, 0.014 * S],
        [rMedallion * 0.92, 0.020 * S],
        [0, 0.020 * S]
    ], 16);
    const chestMedallion = makeMesh('chest_sun_medallion', medGeo, matGold);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestMedallionPos[0], trunk.toUpperTorsoY(chestMedallionPos[1]), chestMedallionPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    medGeo.dispose();

    const crestDecalD = rMedallion * 1.65;
    mountSurfaceDecal('chest_crest_decal', chestMedallion, matCrestDecal, [crestDecalD, crestDecalD], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: chestMedallion
    });

    const collarGeo = makeLatheProfile([
        [0.064 * S, 0],
        [0.088 * S, 0.006 * S],
        [0.094 * S, 0.026 * S],
        [0.078 * S, 0.042 * S],
        [0.062 * S, 0.038 * S],
        [0.064 * S, 0]
    ], 18);
    const gorgetCollar = makeMesh('gorget_collar', collarGeo, matGold);
    gorgetCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorgetCollar);
    collarGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('guardian_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.016 * S, 0.007 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(makeMesh('asymmetric_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.56, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.086 * S, 0.072 * S, 0.012 * S, 2, 2.3);
    const hipPouch = makeMesh('reliquary_hip_pouch_l', pouchGeo, matLeather);
    hipPouch.position.set(pouchPos[0], 0.02 * S, pouchPos[2]);
    hipPouch.rotation.z = 0.14;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('reliquary_pouch_clasp_l', pouchClaspGeo, matGold);
    pouchClasp.position.set(pouchPos[0] + 0.022 * S, 0.026 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, hipSlice.rz + 0.032 * S], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 12], z: [-15, 15] }
    });
    const tabardGeo = makeSubdividedSheet(0.14 * S * buildWidth, 0.34 * S, 0.010 * S, {
        segX: 4,
        segY: 8,
        topWidthRatio: 0.82,
        bottomWidthRatio: 1.15,
        curveZ: 0.032 * S,
        wrapCurvX: 1.1,
        pleatAmp: 0.005 * S,
        pleatCount: 2,
        centered: false
    });
    const tabardRig = bindAutoSkinByAxis('ceremonial_tabard', tabardGeo, matSash, {
        boneCount: 2,
        bonePrefix: 'tabard',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: tabardPivot
    });
    tabardRig.mesh.receiveShadow = false;
    tabardGeo.dispose();
    for (let i = 0; i < tabardRig.bones.length; i++) {
        registerJoint(tabardRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 15], z: [-15, 15] }
        });
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('guardian_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            highlightStyle: 'star',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.004 * S, 1, 2.2);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.0015 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : roleProfile.noseStyle,
        mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'winged_helm') {
        const underHair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            crownRidge: 0.018 * S,
            brimWidth: 0.016 * S,
            cheekDropDeg: 18
        }), 0.12);
        const helmMesh = markNamedPart(makeMesh('guardian_winged_helm', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.030 * S);
        const browGemGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.007 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const wAnchor = evalVinylHeadPoint(L.headH, sgn * 84, 20, 0.022 * S);
            const helmWingGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.045 * S, 0.045 * S, -0.045 * S],
                [sgn * 0.075 * S, 0.115 * S, -0.105 * S]
            ], [0.022 * S, 0.030 * S, 0.008 * S], 10, 6, {
                profile: 'blade_lock',
                aspect: 0.45,
                normalHint: [sgn, 0.3, 0]
            });
            const helmWing = makeMesh(`helm_wing_${sgn > 0 ? 'l' : 'r'}`, helmWingGeo, matGold);
            helmWing.position.set(wAnchor[0], L.headH * 0.46 + wAnchor[1], wAnchor[2]);
            trunk.headPivot.add(helmWing);
            helmWingGeo.dispose();
        }
    } else if (headgearStyle === 'halo_circlet') {
        const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const circletPts = [];
        for (let i = 0; i <= 14; i++) {
            const az = -110 + (220 * i) / 14;
            const el = 30 - Math.abs(az) * 0.08;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 18, 6, { profile: 'd_trim', aspect: 1.3 });
        trunk.headPivot.add(markNamedPart(makeMesh('guardian_circlet', circletGeo, matGold)));
        circletGeo.dispose();

        const crownGemPt = evalVinylHeadPoint(L.headH, 0, 32, 0.026 * S);
        const crownGemGeo = makeRoundedBox(0.030 * S, 0.038 * S, 0.016 * S, 0.007 * S, 2, 2.5);
        const crownGem = makeMesh('circlet_sun_gem', crownGemGeo, matGem, false);
        crownGem.position.set(crownGemPt[0], L.headH * 0.46 + crownGemPt[1], crownGemPt[2]);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    if (headgearStyle !== 'bare') {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.headPivot, [0, L.headH * 1.12, -0.025 * S], {
            role: 'halo_float',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });
        const rHalo = 0.175 * S;
        const haloRingGeo = new THREE.TorusGeometry(rHalo, 0.012 * S, 10, 28);
        const haloRing = markNamedPart(makeMesh('celestial_halo_ring', haloRingGeo, matGold, false));
        haloRing.rotation.x = Math.PI * 0.5;
        haloRing.userData.allowFloat = true;
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        const haloCoreGeo = new THREE.TorusGeometry(rHalo * 0.82, 0.006 * S, 8, 24);
        const haloCore = makeMesh('celestial_halo_core', haloCoreGeo, matGem, false);
        haloCore.rotation.x = Math.PI * 0.5;
        haloCore.userData.allowFloat = true;
        haloPivot.add(haloCore);
        haloCoreGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const prongGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.2);
            const prong = makeMesh(`halo_star_prong_${i}`, prongGeo, matGem, false);
            prong.position.set(Math.sin(ang) * (rHalo + 0.018 * S), 0, Math.cos(ang) * (rHalo + 0.018 * S));
            prong.rotation.y = ang;
            prong.userData.allowFloat = true;
            haloPivot.add(prong);
            prongGeo.dispose();
        }
    }

    const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
        0,
        trunk.toUpperTorsoY(L.torsoH * 0.72),
        -L.torsoD * 0.48
    ], {
        role: 'wing_hub',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-12, 18], y: [-15, 15] }
    });

    const dorsalMountGeo = makeRoundedBox(0.16 * S * buildWidth, 0.14 * S, 0.055 * S, 0.016 * S, 2, 2.4);
    const dorsalMount = markNamedPart(makeMesh('wing_dorsal_harness', dorsalMountGeo, matGold));
    dorsalMount.position.set(0, 0, 0.014 * S);
    wingHubBone.add(dorsalMount);
    dorsalMountGeo.dispose();

    const dorsalGemGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const dorsalGem = makeMesh('wing_dorsal_gem', dorsalGemGeo, matGem, false);
    dorsalGem.position.set(0, 0, -0.014 * S);
    wingHubBone.add(dorsalGem);
    dorsalGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back',
            wingType: 'avian',
            scale: L.wingScale,
            scapulaHalfW: 0.072 * S * buildWidth,
            humerusLength: 0.23 * S,
            radiusLength: 0.27 * S,
            manusLength: 0.25 * S,
            foldAmount: 0.14
        });
        buildAvianWingPlumage(chain, {
            primary: matFeather,
            covert: matCovert,
            tip: matGold,
            frame: matGold
        }, {
            scale: L.wingScale,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7,
            includeLeadingArm: true
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.058 * S,
            rJoint: 0.048 * S,
            rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rArmUpperGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.14,
            yEndFrac: 0.64,
            clearance: 0.013 * S,
            flareTop: 0.008 * S,
            flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_guard_${side}`, rArmUpperGeo, matSteel));
        rArmUpperGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            clearance: 0.014 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, bracerGeo, matGold));
        bracerGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW,
                0.135 * S,
                0.022 * S,
                2.8 / Math.max(0.05, pW),
                1.4 / Math.max(0.05, 0.135 * S),
                { oval: 0.74 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.92, 0.016 * S, 0.13 * S, 0.006 * S, 1, 2.3);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matGold);
            pRim.position.set(sgn * (pW * 0.40), 0.010 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeTaperedTube([
                    [sgn * 0.035 * S, 0.032 * S, 0],
                    [sgn * 0.095 * S, 0.072 * S, -0.025 * S],
                    [sgn * 0.145 * S, 0.125 * S, -0.055 * S]
                ], [0.020 * S, 0.026 * S, 0.008 * S], 8, 6, {
                    profile: 'blade_lock',
                    aspect: 0.45,
                    normalHint: [sgn, 0.4, 0]
                });
                pPivot.add(makeMesh(`pauldron_wing_fin_${side}`, finGeo, matGold));
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperLimits = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, legUpperLimits);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.06,
            yEndFrac: 0.54,
            clearance: 0.013 * S,
            flareTop: 0.012 * S,
            flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matSteel));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matDarkSteel,
            hardware: matGold
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.075 * S, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-L.hipSpreadX - 0.072 * S, 0.03 * S, 0.03 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_guardian_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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