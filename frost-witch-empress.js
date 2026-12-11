// Asset: frost_witch_empress | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Frost-Witch Empress
// Hero Features: Faceted Crystalline Crown, High Frost Collar, Skinned Imperial Robe Train, Dorsal Ice Halo

export const meta = {
    id: 'frost_witch_empress',
    name: 'Frost-Witch Empress with Crystalline Crown',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'crystalline_crown'],
    sceneTags: ['character', 'witch', 'mage', 'empress', 'frost', 'ice', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_sovereign', options: ['glacier_sovereign', 'midnight_aurora', 'blizzard_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'imperial_crown', options: ['imperial_crown', 'halo_tiara', 'frost_diadem'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Sovereign',
            values: { colorway: 'glacier_sovereign', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'imperial_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Initiate',
            values: { colorway: 'blizzard_ivory', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'frost_diadem', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ice Empress',
            values: { colorway: 'glacier_sovereign', accentColor: '#7CE8FF', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'imperial_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Aurora',
            values: { colorway: 'midnight_aurora', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'halo_tiara', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Blizzard Matriarch',
            values: { colorway: 'blizzard_ivory', accentColor: '#B388FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'halo_tiara', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystalline_frost_scepter', 'glacial_spellbook_tome', 'ice_crystal_throne', 'frost_phoenix_familiar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_sovereign', 'midnight_aurora', 'blizzard_ivory'], 'glacier_sovereign');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['imperial_crown', 'halo_tiara', 'frost_diadem'], 'imperial_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_sovereign: {
            robe: '#234B7A', bodice: '#1B2840', fur: '#E8F1F8', silver: '#C6D4E2',
            skin: '#F5D6C6', hair: '#B8CDE0', crystal: '#9EEBFF', core: '#00E5FF', blush: '#F299A8'
        },
        midnight_aurora: {
            robe: '#241F45', bodice: '#161A2C', fur: '#C7D3E8', silver: '#A4B5CC',
            skin: '#EED0C4', hair: '#3B486B', crystal: '#80D8FF', core: '#00F0FF', blush: '#E88CA5'
        },
        blizzard_ivory: {
            robe: '#D8E6F2', bodice: '#4B6382', fur: '#F5FAFE', silver: '#D4DFEB',
            skin: '#F6DACB', hair: '#8EA5BE', crystal: '#B8F0FF', core: '#64D2FF', blush: '#F49EA9'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.glacier_sovereign;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        pelvisD: 0.21 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rCrown: 0.22 * S * 0.94,
        crownY: 0.42 * S * 0.46 + 0.42 * S * 0.31,
        rHalo: 0.24 * S
    });

    const matSkin = makeMat('mat_empress_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_empress_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_empress_robe', 'cloth_accent', { color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBodice = makeMat('mat_empress_bodice', 'primary_surface', { color: pal.bodice, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_empress_fur', 'secondary_trim', { color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth' });
    const matSilver = makeMat('mat_empress_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_empress_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCrystal = makeMat('mat_empress_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.FrontSide,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.35 : 0.06,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.06, nightEmissive: coreHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matCore = makeMat('mat_empress_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSnowflakeCrest = makeCanvasDecal('mat_empress_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#182A46';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCEBF7';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x2 = cx + Math.cos(a) * r * 0.74;
            const y2 = cy + Math.sin(a) * r * 0.74;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const bx = cx + Math.cos(a) * r * 0.45;
            const by = cy + Math.sin(a) * r * 0.45;
            for (const d of [-0.55, 0.55]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(a + d) * r * 0.22, by + Math.sin(a + d) * r * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.45, nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_sovereign;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_empress_robe) matByName.mat_empress_robe.color.set(p.robe);
        if (matByName.mat_empress_bodice) matByName.mat_empress_bodice.color.set(p.bodice);
        if (matByName.mat_empress_fur) matByName.mat_empress_fur.color.set(p.fur);
        if (matByName.mat_empress_silver) matByName.mat_empress_silver.color.set(p.silver);
        if (matByName.mat_empress_skin) matByName.mat_empress_skin.color.set(p.skin);
        if (matByName.mat_empress_hair) matByName.mat_empress_hair.color.set(p.hair);
        if (matByName.mat_empress_crystal) {
            matByName.mat_empress_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_empress_crystal, c, 0.06);
            setNightEmissive(matByName.mat_empress_crystal, c, 0.35);
        }
        if (matByName.mat_empress_core) {
            matByName.mat_empress_core.color.set(c);
            setDayEmissive(matByName.mat_empress_core, c, 0.30);
            setNightEmissive(matByName.mat_empress_core, c, 1.45);
        }
    });

    const makeCrystalSpireGeo = (rBase, height, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.82, height * 0.04],
            [rBase, height * 0.24],
            [rBase * 0.72, height * 0.72],
            [0, height]
        ], sides);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.16);
    };

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBodice);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('empress_torso', torsoSpec.makeTorsoGeo(), matBodice));
    trunk.torsoPivot.add(torsoMesh);

    const gownBodiceGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('empress_gown_bodice', gownBodiceGeo, matRobe)));
    gownBodiceGeo.dispose();

    const corsetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const corsetMesh = markNamedPart(makeMesh('empress_silver_corset', corsetGeo, matSilver));
    corsetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(corsetMesh);
    corsetGeo.dispose();

    const waistSashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('empress_waist_sash', waistSashGeo, matFur));
    waistSashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const claspBezelGeo = makeRoundedBox(0.068 * S, 0.060 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const claspBezel = makeMesh('waist_clasp_bezel', claspBezelGeo, matSilver);
    claspBezel.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(claspBezel);
    claspBezelGeo.dispose();

    const claspGemGeo = makeCrystalSpireGeo(0.018 * S, 0.044 * S, 6);
    const claspGem = makeMesh('waist_clasp_gem', claspGemGeo, matCore, false);
    claspGem.position.set(bucklePos[0], bucklePos[1] - 0.020 * S, bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(claspGem);
    claspGemGeo.dispose();

    const chestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const chestMedallionGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const chestMedallion = makeMesh('chest_snowflake_medallion', chestMedallionGeo, matSilver);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(chestMedallion);
    chestMedallionGeo.dispose();
    mountSurfaceDecal('chest_crest_decal', chestMedallion, matSnowflakeCrest, [0.058 * S, 0.058 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.95, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.008 * S);
    const sashStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const sashStrap = makeMesh('empress_asymmetric_sash', sashStrapGeo, matSilver);
    trunk.torsoPivot.add(sashStrap);
    sashStrapGeo.dispose();

    const phialPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const phialGroup = makeOffsetGroup(trunk.hipsPivot, 'hip_frost_phial_offset', {
        rot: [0, 0, 0.14], pos: [phialPos[0], 0.03 * S, phialPos[2]]
    });
    const phialBodyGeo = makeCrystalSpireGeo(0.024 * S, 0.095 * S, 6);
    const phialBody = makeMesh('hip_frost_phial_crystal', phialBodyGeo, matCrystal, false);
    phialBody.rotation.x = Math.PI;
    phialBody.position.set(0, 0.015 * S, 0);
    phialGroup.add(phialBody);
    phialBodyGeo.dispose();
    const phialCapGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
    phialGroup.add(makeMesh('hip_frost_phial_cap', phialCapGeo, matSilver));
    phialCapGeo.dispose();

    const collarFanAngles = [-0.62, 0, 0.62];
    for (const [idx, ang] of collarFanAngles.entries()) {
        const cW = (idx === 1 ? 0.16 : 0.12) * S;
        const cH = (idx === 1 ? 0.18 : 0.14) * S;
        const cGeo = makeCurvedPatch(cW, cH, 0.014 * S, 2.2 / Math.max(0.06, cW), -0.6 / Math.max(0.06, cH), { oval: 0.55 });
        const cMesh = makeMesh(`imperial_collar_panel_${idx + 1}`, cGeo, matRobe);
        const rCollar = 0.092 * S;
        cMesh.position.set(
            Math.sin(ang) * rCollar,
            trunk.toUpperTorsoY(L.torsoH + 0.048 * S),
            -Math.cos(ang) * rCollar - 0.012 * S
        );
        cMesh.rotation.set(-0.34, ang, 0);
        trunk.upperTorsoHost.add(cMesh);
        cGeo.dispose();

        const rimCrystalGeo = makeCrystalSpireGeo(0.014 * S, (idx === 1 ? 0.072 : 0.052) * S, 6);
        const rimCrystal = makeMesh(`collar_ice_shard_${idx + 1}`, rimCrystalGeo, matCrystal, false);
        rimCrystal.position.set(
            Math.sin(ang) * (rCollar + 0.018 * S),
            trunk.toUpperTorsoY(L.torsoH + 0.095 * S),
            -Math.cos(ang) * (rCollar + 0.026 * S)
        );
        rimCrystal.rotation.set(-0.42, ang, -ang * 0.25);
        trunk.upperTorsoHost.add(rimCrystal);
        rimCrystalGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const chokerGeo = makeLatheProfile([
        [0.052 * S, 0], [0.064 * S, 0], [0.066 * S, 0.022 * S], [0.052 * S, 0.022 * S], [0.052 * S, 0]
    ], 16);
    const choker = makeMesh('empress_choker', chokerGeo, matSilver);
    choker.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.002 * S), 0);
    trunk.upperTorsoHost.add(choker);
    chokerGeo.dispose();

    const headMesh = markNamedPart(makeMesh('empress_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round',
            highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.45);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(hair.group);

    // ---- Crystalline Crown Assembly ----
    const crownGroup = makeOffsetGroup(trunk.headPivot, 'crystalline_crown_offset', {
        rot: [-0.08, 0, 0],
        pos: [0, L.crownY, 0.008 * S]
    });
    const bandPts = [];
    const bandSegs = 20;
    for (let i = 0; i < bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const rBandX = L.rCrown * 0.96;
        const rBandZ = L.headRz * 0.92;
        const yDip = Math.cos(a) > 0 ? -Math.pow(Math.cos(a), 2) * 0.014 * S : Math.abs(Math.cos(a)) * 0.006 * S;
        bandPts.push([Math.sin(a) * rBandX, yDip, Math.cos(a) * rBandZ]);
    }
    const circletGeo = makeTaperedTube(bandPts, 0.013 * S, 24, 8, { profile: 'd_trim', closed: true });
    crownGroup.add(markNamedPart(makeMesh('crown_silver_circlet', circletGeo, matSilver)));
    circletGeo.dispose();

    const browGemGeo = makeCrystalSpireGeo(0.018 * S, 0.052 * S, 6);
    const browGem = makeMesh('crown_brow_gem', browGemGeo, matCore, false);
    browGem.position.set(0, -0.012 * S, L.headRz * 0.96);
    browGem.rotation.x = 0.22;
    crownGroup.add(browGem);
    browGemGeo.dispose();

    const spireSpecs = headgearStyle === 'imperial_crown'
        ? [
            { az: 0, h: 0.23, r: 0.028, tilt: -0.10, mat: matCrystal },
            { az: 26, h: 0.165, r: 0.022, tilt: -0.14, mat: matCrystal },
            { az: -26, h: 0.165, r: 0.022, tilt: -0.14, mat: matCrystal },
            { az: 58, h: 0.125, r: 0.018, tilt: -0.18, mat: matCrystal },
            { az: -58, h: 0.125, r: 0.018, tilt: -0.18, mat: matCrystal },
            { az: 102, h: 0.095, r: 0.016, tilt: -0.20, mat: matCrystal },
            { az: -102, h: 0.095, r: 0.016, tilt: -0.20, mat: matCrystal },
            { az: 148, h: 0.085, r: 0.015, tilt: -0.18, mat: matCrystal },
            { az: -148, h: 0.085, r: 0.015, tilt: -0.18, mat: matCrystal }
        ]
        : headgearStyle === 'halo_tiara'
            ? [
                { az: 0, h: 0.185, r: 0.024, tilt: -0.12, mat: matCrystal },
                { az: 32, h: 0.135, r: 0.019, tilt: -0.16, mat: matCrystal },
                { az: -32, h: 0.135, r: 0.019, tilt: -0.16, mat: matCrystal },
                { az: 70, h: 0.090, r: 0.015, tilt: -0.18, mat: matCrystal },
                { az: -70, h: 0.090, r: 0.015, tilt: -0.18, mat: matCrystal }
            ]
            : [
                { az: 0, h: 0.145, r: 0.022, tilt: -0.10, mat: matCrystal },
                { az: 36, h: 0.095, r: 0.017, tilt: -0.16, mat: matCrystal },
                { az: -36, h: 0.095, r: 0.017, tilt: -0.16, mat: matCrystal }
            ];

    for (const [idx, sp] of spireSpecs.entries()) {
        const rad = (sp.az * Math.PI) / 180;
        const sx = Math.sin(rad) * L.rCrown * 0.94;
        const sz = Math.cos(rad) * L.headRz * 0.90;
        const sGeo = makeCrystalSpireGeo(sp.r * S, sp.h * S, 6);
        const sMesh = makeMesh(`crown_spire_${idx + 1}`, sGeo, sp.mat, false);
        sMesh.position.set(sx, -0.008 * S, sz);
        sMesh.rotation.order = 'YXZ';
        sMesh.rotation.set(sp.tilt, rad, 0);
        crownGroup.add(sMesh);
        sGeo.dispose();

        if (idx < 3) {
            const clawGeo = makeCrystalSpireGeo(sp.r * 0.72 * S, sp.h * 0.42 * S, 6);
            const claw = makeMesh(`crown_claw_${idx + 1}`, clawGeo, matSilver);
            claw.position.set(sx, -0.012 * S, sz);
            claw.rotation.order = 'YXZ';
            claw.rotation.set(sp.tilt, rad, 0);
            crownGroup.add(claw);
            clawGeo.dispose();
        }
    }

    if (headgearStyle === 'imperial_crown') {
        const innerCoreGeo = makeCrystalSpireGeo(0.014 * S, 0.11 * S, 6);
        const innerCore = makeMesh('crown_central_core', innerCoreGeo, matCore, false);
        innerCore.position.set(0, 0.035 * S, L.headRz * 0.89);
        innerCore.rotation.x = -0.10;
        crownGroup.add(innerCore);
        innerCoreGeo.dispose();

        for (const sgn of [-1, 1]) {
            const archGeo = makeTaperedTube([
                [sgn * L.rCrown * 0.78, 0.01 * S, 0],
                [sgn * L.rCrown * 0.46, 0.13 * S, 0.02 * S],
                [0, 0.16 * S, L.headRz * 0.75]
            ], [0.008 * S, 0.007 * S, 0.006 * S], 12, 6, { profile: 'round' });
            crownGroup.add(makeMesh(`crown_arch_${sgn > 0 ? 'l' : 'r'}`, archGeo, matSilver));
            archGeo.dispose();
        }
    } else if (headgearStyle === 'halo_tiara') {
        const tiaraRingPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            tiaraRingPts.push([Math.sin(a) * 0.15 * S, 0.13 * S + Math.cos(a) * 0.15 * S, -0.075 * S]);
        }
        const tiaraRingGeo = makeTaperedTube(tiaraRingPts, 0.009 * S, 20, 6, { profile: 'd_trim', closed: true });
        crownGroup.add(makeMesh('tiara_crystal_halo', tiaraRingGeo, matSilver));
        tiaraRingGeo.dispose();
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`tiara_halo_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.rCrown * 0.65, 0.0, -L.headRz * 0.55],
                [sgn * 0.095 * S, 0.04 * S, -0.075 * S],
                0.007 * S, matSilver, { parent: crownGroup, embed: 0.008 * S });
        }
    } else {
        for (const sgn of [-1, 1]) {
            const dropGeo = makeCrystalSpireGeo(0.014 * S, 0.055 * S, 6);
            const drop = makeMesh(`diadem_pendant_${sgn > 0 ? 'l' : 'r'}`, dropGeo, matCore, false);
            drop.position.set(sgn * L.rCrown * 0.94, -0.025 * S, 0.02 * S);
            drop.rotation.x = Math.PI;
            crownGroup.add(drop);
            dropGeo.dispose();
        }
    }

    // ---- Skinned Imperial Robe Train (Back Focal Flow) ----
    const robePivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 35], z: [-18, 18] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.36 * S * buildWidth, 0.56 * S, 0.018 * S, {
        segX: 10, segY: 12, centered: false, topWidthRatio: 0.78, bottomWidthRatio: 1.42,
        wrapCurvX: 1.15, curveZ: -0.065 * S, pleatAmp: 0.014 * S, pleatCount: 4
    });
    const robeRig = bindAutoSkinByAxis('empress_robe_train', robeSheetGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeSheetGeo.dispose();
    for (const [bIdx, bone] of robeRig.bones.entries()) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 36], y: [-16, 16], z: [-16, 16] }
        });
        if (bIdx === robeRig.bones.length - 1) {
            const trimHemGeo = makeRoundedBox(0.42 * S * buildWidth, 0.032 * S, 0.028 * S, 0.010 * S, 2, 2.4);
            const trimHem = makeMesh('robe_hem_fur_trim', trimHemGeo, matFur);
            trimHem.position.set(0, robeRig.tipLocalPos[1] + 0.012 * S, robeRig.tipLocalPos[2] - 0.015 * S);
            bone.add(trimHem);
            trimHemGeo.dispose();
        }
    }

    // ---- Dorsal Crystalline Frost Halo (halo_pivot + core_pivot) ----
    const haloAnchorY = trunk.toUpperTorsoY(L.torsoH * 0.72);
    const haloAnchorZ = -(L.torsoD * 0.5 + 0.072 * S);
    makeStrutBetween('dorsal_halo_bridge',
        [0, haloAnchorY, -L.torsoD * 0.42],
        [0, haloAnchorY, haloAnchorZ],
        [0.018 * S, 0.014 * S], matSilver, { parent: trunk.upperTorsoHost, embed: 0.014 * S });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloAnchorY, haloAnchorZ], {
        role: 'arcane_halo', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const corePivot = mountPivotAtLocal('core_pivot', haloPivot, [0, 0, -0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    });
    const coreCrystalGeo = makeCrystalSpireGeo(0.036 * S, 0.075 * S, 6);
    const coreTop = makeMesh('dorsal_core_top', coreCrystalGeo, matCore, false);
    const coreBot = makeMesh('dorsal_core_bot', coreCrystalGeo, matCore, false);
    coreBot.rotation.x = Math.PI;
    corePivot.add(coreTop, coreBot);
    coreCrystalGeo.dispose();

    const haloPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        haloPts.push([Math.sin(a) * L.rHalo, Math.cos(a) * L.rHalo, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloPts, 0.011 * S, 24, 6, { profile: 'd_trim', closed: true });
    haloPivot.add(markNamedPart(makeMesh('dorsal_frost_halo_ring', haloRingGeo, matSilver)));
    haloRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const hx = Math.sin(a) * L.rHalo;
        const hy = Math.cos(a) * L.rHalo;
        const hShardGeo = makeCrystalSpireGeo(0.018 * S, (i % 2 === 0 ? 0.11 : 0.075) * S, 6);
        const hShard = makeMesh(`halo_ice_shard_${i + 1}`, hShardGeo, i % 2 === 0 ? matCrystal : matCore, false);
        hShard.position.set(hx * 0.92, hy * 0.92, 0);
        hShard.rotation.z = -a;
        haloPivot.add(hShard);
        hShardGeo.dispose();

        makeStrutBetween(`halo_spoke_${i + 1}`, [0, 0, 0], [hx, hy, 0], 0.006 * S, matSilver, {
            parent: haloPivot, embed: 0.008 * S
        });
    }

    // ---- Skinned Arms, Bell Cuffs, Pauldrons & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.35, yEndFrac: 0.95,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.022 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_fur_cuff_${side}`, sleeveCuffGeo, matFur));
        sleeveCuffGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.38,
            clearance: 0.015 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_silver_band_${side}`, wristBandGeo, matSilver));
        wristBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matSilver);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pFurGeo = makeRoundedBox(pW * 0.92, 0.024 * S, 0.12 * S, 0.010 * S, 2, 2.4);
            const pFur = makeMesh(`pauldron_fur_${side}`, pFurGeo, matFur);
            pFur.position.set(sgn * (pW * 0.28), 0.010 * S, 0);
            pFur.rotation.z = -sgn * 0.34;
            pPivot.add(pFur);
            pFurGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const [k, zOff] of [-0.032 * S, 0.028 * S].entries()) {
                    const spireGeo = makeCrystalSpireGeo(0.020 * S, (k === 0 ? 0.145 : 0.105) * S, 6);
                    const spire = makeMesh(`pauldron_ice_spire_${side}_${k + 1}`, spireGeo, matCrystal, false);
                    spire.position.set(sgn * (pW * 0.42), 0.022 * S, zOff);
                    spire.rotation.set(k === 0 ? -0.18 : 0.14, 0, -sgn * 0.32);
                    pPivot.add(spire);
                    spireGeo.dispose();
                }
            }
        }
    }

    // ---- Skinned Legs & Frosted Imperial Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBodice, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.44,
            clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFur));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matRobe, sole: matBodice, hardware: matSilver
        }, { leg, soleH: L.soleH, scale: S });
    }

    // ---- Standard & Mage Autonomous Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 1.12, trunk.toUpperTorsoY(L.shoulderLocalY + 0.085 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_empress_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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