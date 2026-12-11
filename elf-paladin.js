// Asset: elf_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'elf_paladin',
    name: 'Elf Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'armored_hero'],
    sceneTags: ['character', 'paladin', 'elf', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_dawn', options: ['silver_dawn', 'emerald_oath', 'twilight_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'open_helm', 'none'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Dawn Paladin', values: { colorway: 'silver_dawn', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Initiate Squire', values: { colorway: 'emerald_oath', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'none', hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Justicar', values: { colorway: 'silver_dawn', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Twilight Sentinel', values: { colorway: 'twilight_vanguard', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oathbound Vanguard', values: { colorway: 'emerald_oath', accentColor: '#3FB950', buildWidth: 1.01, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_sunblade_sword', 'aegis_kite_shield', 'winged_paladin_mantle', 'elven_sanctuary_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_dawn', 'emerald_oath', 'twilight_vanguard'], 'silver_dawn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'open_helm', 'none'], 'circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode) || colorway === 'twilight_vanguard';

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, nightMode, scale: S });

    const PALETTES = {
        silver_dawn: { plate: '#D4DCE6', surcoat: '#2F6FD6', cape: '#285BB8', leather: '#5A3A22', gold: '#D4A24C', skin: '#F4C6A8', hair: '#E6D2A2', gem: '#00E5FF' },
        emerald_oath: { plate: '#C4CFD8', surcoat: '#2E6F40', cape: '#3B8C5A', leather: '#4D331E', gold: '#D9A84E', skin: '#F2C1A2', hair: '#C8A768', gem: '#3FB950' },
        twilight_vanguard: { plate: '#4C5668', surcoat: '#2C3656', cape: '#443562', leather: '#282C36', gold: '#C8A566', skin: '#EBC2AC', hair: '#DCE3EE', gem: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silver_dawn;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rMedal: 0.052 * S,
        rGem: 0.018 * S,
        rGorget: 0.072 * S
    });

    const matSkin = makeMat('mat_paladin_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_paladin_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matPlate = makeMat('mat_paladin_plate', 'primary_surface', { color: pal.plate, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matGold = makeMat('mat_paladin_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.36 });
    const matSurcoat = makeMat('mat_paladin_surcoat', 'cloth_accent', { color: pal.surcoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_paladin_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_paladin_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_paladin_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_oath_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.surcoat,
            primaryColor: pal.gold,
            accentColor: gemHex,
            transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_dawn;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_paladin_plate) matByName.mat_paladin_plate.color.set(p.plate);
        if (matByName.mat_paladin_gold) matByName.mat_paladin_gold.color.set(p.gold);
        if (matByName.mat_paladin_surcoat) matByName.mat_paladin_surcoat.color.set(p.surcoat);
        if (matByName.mat_paladin_cape) matByName.mat_paladin_cape.color.set(p.cape);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_paladin_skin) matByName.mat_paladin_skin.color.set(p.skin);
        if (matByName.mat_paladin_hair) matByName.mat_paladin_hair.color.set(p.hair);
        if (matByName.mat_paladin_gem) {
            matByName.mat_paladin_gem.color.set(g);
            setDayEmissive(matByName.mat_paladin_gem, g, 0.25);
            setNightEmissive(matByName.mat_paladin_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_surcoat', surcoatGeo, matSurcoat)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matGold);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    buckleGem.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const chestFrontPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const medalGeo = makeLatheProfile([
        [0, 0],
        [L.rMedal, 0],
        [L.rMedal * 1.04, 0.006 * S],
        [L.rMedal * 0.94, 0.016 * S],
        [0, 0.018 * S]
    ], 20);
    medalGeo.rotateX(Math.PI * 0.5);
    const chestMedal = markNamedPart(makeMesh('chest_oath_medallion', medalGeo, matGold));
    chestMedal.position.set(chestFrontPos[0], trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestMedal);
    medalGeo.dispose();

    mountSurfaceDecal('chest_crest_decal', chestMedal, matCrestDecal, [L.rMedal * 1.72, L.rMedal * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestFrontPos[0], trunk.toUpperTorsoY(chestFrontPos[1]), chestFrontPos[2] + 0.014 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    });
    const coreGemGeo = makeRoundedBox(L.rGem * 1.35, L.rGem * 1.85, 0.016 * S, 0.005 * S, 2, 2.3);
    const coreGem = markNamedPart(makeMesh('oath_core_gem', coreGemGeo, matGem, false));
    coreGem.rotation.z = Math.PI * 0.25;
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const baldricStartAng = 0.92;
    const baldricEndAng = -1.02;
    const baldricStartY = L.torsoH * 0.88;
    const baldricEndY = 0.095 * S;

    const baldricStart = torsoSpec.evalOuterSurfaceAt(baldricStartY, baldricStartAng, 0.006 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(baldricEndY, baldricEndAng, 0.006 * S);

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        baldricStart,
        baldricEnd,
        {
            mode: 'cross_chest',
            inBackMountSpace: false,
            clearance: 0.012 * S,
            strapWidth: 0.036 * S,
            strapThick: 0.012 * S,
            samples: 18,
            tubularSeg: 24
        }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_oath_baldric', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspT = 0.22;
    const claspY = baldricStartY * (1 - claspT) + baldricEndY * claspT;
    const claspAng = baldricStartAng * (1 - claspT) + baldricEndAng * claspT;
    const claspPos = torsoSpec.evalOuterSurfaceAt(claspY, claspAng, 0.016 * S);
    const baldricClaspGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const baldricClasp = makeMesh('baldric_gold_clasp', baldricClaspGeo, matGold);
    baldricClasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
    baldricClasp.rotation.set(0, claspAng, Math.PI * 0.25);
    trunk.torsoPivot.add(baldricClasp);
    baldricClaspGeo.dispose();

    const spineFracs = [0.54, 0.86];
    for (let i = 0; i < spineFracs.length; i++) {
        const spineY = L.torsoH * spineFracs[i];
        const backPt = torsoSpec.evalOuterSurfaceAt(spineY, Math.PI, 0.003 * S);
        const ribW = (0.11 - i * 0.014) * S * buildWidth;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.030 * S, 0.020 * S, 0.007 * S, 2, 2.4), 0.10);
        const ribMesh = makeMesh(`back_spine_chevron_${i + 1}`, ribGeo, matPlate);
        ribMesh.position.set(backPt[0], trunk.toUpperTorsoY(backPt[1]), backPt[2] - 0.004 * S);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const backSealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.70, Math.PI, 0.006 * S);
    const backSealGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.044 * S, 0.010 * S],
        [0.036 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    backSealGeo.rotateX(-Math.PI * 0.5);
    const backSeal = markNamedPart(makeMesh('back_reliquary_seal', backSealGeo, matGold));
    backSeal.position.set(backSealPos[0], trunk.toUpperTorsoY(backSealPos[1]), backSealPos[2] - 0.002 * S);
    trunk.upperTorsoHost.add(backSeal);
    backSealGeo.dispose();

    const backGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const backGem = makeMesh('back_reliquary_gem', backGemGeo, matGem, false);
    backGem.position.set(backSealPos[0], trunk.toUpperTorsoY(backSealPos[1]), backSealPos[2] - 0.016 * S);
    backGem.rotation.z = Math.PI * 0.25;
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const tabardFrontGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S * buildWidth, 0.24 * S, 0.014 * S, 1.8, 0.4, { oval: 0.18 }), 0.06);
    const tabardFront = markNamedPart(makeMesh('paladin_front_tabard', tabardFrontGeo, matSurcoat));
    tabardFront.position.set(0, -0.08 * S, hipSlice.rz + 0.024 * S);
    tabardFront.rotation.x = -0.10;
    trunk.hipsPivot.add(tabardFront);
    tabardFrontGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.118 * S * buildWidth, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('paladin_tabard_hem_trim', tabardTrimGeo, matGold);
    tabardTrim.position.set(0, -0.195 * S, hipSlice.rz + 0.036 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.16 * S, 0.016 * S, 2.6, 0.6, { oval: 0.45 }), 0.10);
        const tasset = markNamedPart(makeMesh(`hip_tasset_${side}`, tassetGeo, matPlate));
        tasset.position.set(sgn * (hipSlice.rx + 0.024 * S), -0.025 * S, 0.01 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.16, 'ZYX');
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const pouchR = markNamedPart(makeMesh('hip_reliquary_pouch_r', pouchGeo, matLeather));
    pouchR.position.set(-(hipSlice.rx + 0.042 * S), 0.068 * S, 0.065 * S);
    pouchR.rotation.set(0.06, -0.36, -0.10);
    trunk.hipsPivot.add(pouchR);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matGold);
    pouchClasp.position.set(-(hipSlice.rx + 0.062 * S), 0.080 * S, 0.075 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.044 * S, 0.008 * S, 2, 2.4);
    const sheathFrogL = makeMesh('hip_sheath_frog_l', frogGeo, matLeather);
    sheathFrogL.position.set(hipSlice.rx + 0.032 * S, 0.048 * S, -0.02 * S);
    sheathFrogL.rotation.z = 0.14;
    trunk.hipsPivot.add(sheathFrogL);
    frogGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rGorget * 1.42, -0.024 * S],
        [L.rGorget * 1.32, 0.004 * S],
        [L.rGorget * 1.12, 0.026 * S],
        [L.rGorget * 0.96, 0.030 * S],
        [0, 0.026 * S]
    ], 18), 0.10);
    const gorgetMesh = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matGold));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye,
            irisColor: gemHex,
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.010 * S, 0.007 * S, 2, 2.4);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 90, -2, -0.012 * S);
        const earMid = [earBase[0] + sgn * 0.052 * S, earBase[1] + 0.020 * S, earBase[2] - 0.026 * S];
        const earTip = [earBase[0] + sgn * 0.108 * S, earBase[1] + 0.058 * S, earBase[2] - 0.062 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.026 * S, 0.018 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock',
            aspect: 1.55,
            normalHint: [0, 1, 0]
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin));
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (sgn > 0) {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
            const earCuff = makeMesh('elf_ear_gold_cuff_l', cuffGeo, matGold, false);
            earCuff.position.set(earMid[0], L.headH * 0.46 + earMid[1], earMid[2]);
            earCuff.rotation.set(0.35, 0.42, 0.30);
            trunk.headPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        accentColor: gemHex
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'open_helm',
        underHelmet: headgearStyle === 'open_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 24;
            const el = 26 + (1 - Math.abs(i) / 4) * 6;
            circletPts.push(evalVinylHeadPoint(L.headH, az, el, 0.016 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, [0.007 * S, 0.009 * S, 0.012 * S, 0.014 * S, 0.018 * S, 0.014 * S, 0.012 * S, 0.009 * S, 0.007 * S], 18, 8, {
            profile: 'd_trim',
            normalHint: [0, 1, 0]
        });
        const circletMesh = markNamedPart(makeMesh('elven_circlet_band', circletGeo, matGold));
        circletMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 32, 0.022 * S);
        const browGemGeo = makeRoundedBox(0.024 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('elven_circlet_gem', browGemGeo, matGem, false);
        browGem.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const t0 = evalVinylHeadPoint(L.headH, sgn * 72, 26, 0.018 * S);
            const t1 = [t0[0] + sgn * 0.028 * S, t0[1] + 0.044 * S, t0[2] - 0.048 * S];
            const t2 = [t0[0] + sgn * 0.040 * S, t0[1] + 0.092 * S, t0[2] - 0.105 * S];
            const wingGeo = makeTaperedTube([t0, t1, t2], [0.012 * S, 0.014 * S, 0.004 * S], 8, 6, {
                profile: 'blade_lock',
                aspect: 2.0,
                normalHint: [0, 1, 0]
            });
            const wingMesh = makeMesh(`circlet_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matGold);
            wingMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(wingMesh);
            wingGeo.dispose();
        }
    } else if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 28,
            faceBotElevDeg: -36,
            crownExpand: 1.12,
            sideExpand: 1.12,
            backExpand: 1.14,
            wallThick: 0.018 * S,
            crownRidge: 0.022 * S,
            browPeak: 0.022 * S,
            cheekDropDeg: 24,
            napeDropDeg: 30
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matPlate));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 42, 0.044 * S),
            evalVinylHeadPoint(L.headH, 0, 72, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 74, 0.058 * S),
            evalVinylHeadPoint(L.headH, 180, 32, 0.044 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.018 * S, 0.018 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock',
            aspect: 1.8,
            widthHint: [1, 0, 0]
        });
        const crestMesh = markNamedPart(makeMesh('helm_gold_crest', crestGeo, matGold));
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const helmGemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.046 * S);
        const helmGemGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.position.set(helmGemPt[0], L.headH * 0.46 + helmGemPt[1], helmGemPt[2]);
        helmGem.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(helmGem);
        helmGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const w0 = evalVinylHeadPoint(L.headH, sgn * 78, 22, 0.034 * S);
            const w1 = [w0[0] + sgn * 0.034 * S, w0[1] + 0.058 * S, w0[2] - 0.052 * S];
            const w2 = [w0[0] + sgn * 0.046 * S, w0[1] + 0.125 * S, w0[2] - 0.118 * S];
            const hWingGeo = makeTaperedTube([w0, w1, w2], [0.016 * S, 0.018 * S, 0.005 * S], 10, 6, {
                profile: 'blade_lock',
                aspect: 2.1,
                normalHint: [0, 1, 0]
            });
            const hWing = makeMesh(`helm_wing_crest_${sgn > 0 ? 'l' : 'r'}`, hWingGeo, matGold);
            hWing.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hWing);
            hWingGeo.dispose();
        }
    } else {
        const clipPt = evalVinylHeadPoint(L.headH, 46, 26, 0.022 * S);
        const clipGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const hairClip = makeMesh('elven_hair_clip_l', clipGeo, matGold);
        hairClip.position.set(clipPt[0], L.headH * 0.46 + clipPt[1], clipPt[2]);
        hairClip.rotation.set(0, 0.72, -0.22);
        trunk.headPivot.add(hairClip);
        clipGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSurcoat, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.060 * S,
            rJoint: 0.050 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.16,
            yEndFrac: 0.78,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matPlate));
        rerebraceGeo.dispose();

        const couterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.066 * S, 0.014 * S, 3.6, 2.2, { oval: 0.65 }), 0.10);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matGold);
        couter.position.set(0, 0.004 * S, -0.050 * S);
        couter.rotation.y = Math.PI;
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, {
                segment: 'lower',
                yStartFrac: 0.12,
                yEndFrac: 0.88,
                clearance: 0.015 * S,
                flareTop: 0.012 * S,
                flareBot: 0.008 * S
            }),
            0.10
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambraceGeo, matPlate)));
        vambraceGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.28,
            clearance: 0.021 * S,
            flareTop: 0.012 * S,
            flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, cuffTrimGeo, matGold));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlate, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capW = 0.105 * S;
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(capW, 0.115 * S, 0.018 * S, 2.8 / Math.max(0.05, capW), 1.4 / Math.max(0.05, 0.115 * S), { oval: 0.72 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matPlate);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44, 'ZYX');
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.125 * S * (0.90 + pauldronsTier * 0.10);
            const pH = 0.135 * S * (0.92 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42, 'ZYX');
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.82, 0.018 * S, pH * 0.86, 0.006 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matGold);
            pRim.position.set(sgn * (pW * 0.42), 0.006 * S, 0);
            pRim.rotation.z = -sgn * 0.42;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.78, pH * 0.76, 0.018 * S, 2.6 / Math.max(0.05, pW * 0.78), 1.4 / Math.max(0.05, pH * 0.76), { oval: 0.68 }), 0.12);
                const tier2 = makeMesh(`pauldron_upper_tier_${side}`, tier2Geo, matGold);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32, 'ZYX');
                tier2.position.set(sgn * (pW * 0.24), 0.052 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                const finGeo = makeTaperedTube(
                    [[sgn * (pW * 0.18), 0.056 * S, 0], [sgn * (pW * 0.46), 0.102 * S, -0.028 * S], [sgn * (pW * 0.64), 0.145 * S, -0.058 * S]],
                    [0.016 * S, 0.014 * S, 0.004 * S],
                    8, 6, { profile: 'blade_lock', aspect: 2.0, normalHint: [0, 1, 0] }
                );
                pPivot.add(makeMesh(`pauldron_wing_fin_${side}`, finGeo, matGold));
                finGeo.dispose();

                const pGemGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.48), 0.036 * S, pH * 0.34);
                pGem.rotation.z = Math.PI * 0.25;
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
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
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-14, 14], z: side === 'l' ? [-8, 22] : [-22, 8] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper',
            yStartFrac: 0.18,
            yEndFrac: 0.78,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matPlate));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.086 * S, 0.018 * S, 3.2, 2.0, { oval: 0.62 }), 0.12);
        const kneeMesh = markNamedPart(makeMesh(`knee_poleyn_${side}`, kneeGeo, matGold));
        kneeMesh.position.set(0, 0.004 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(leg, {
                segment: 'lower',
                yStartFrac: 0.14,
                yEndFrac: 0.70,
                clearance: 0.015 * S,
                flareTop: 0.010 * S,
                flareBot: 0.006 * S
            }),
            0.10
        );
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matPlate)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPlate,
            sole: matLeather,
            hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: 0.72 * S,
            flareZ: -0.11 * S,
            claspMat: matGold,
            shoulderStrap: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.052 * S, 0.045 * S, -0.025 * S], [0.22, 0, 0.16], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_elf_paladin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
