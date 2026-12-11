// Asset: feudal_shogun | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Feudal Shogun with O-Yoroi lamellar armor, Kabuto crest variants, tiered O-Sode pauldrons, and dorsal Sashimono war banner.
export const meta = {
    id: 'feudal_shogun',
    name: 'Feudal Shogun',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'shogun', 'samurai', 'feudal_japan', 'paladin', 'knight', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_lacquer', options: ['crimson_lacquer', 'obsidian_gold', 'indigo_clan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'kabuto_crescent', options: ['kabuto_crescent', 'kabuto_horned', 'topknot_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Shogun', values: { colorway: 'crimson_lacquer', accentColor: '', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'kabuto_crescent', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Unarmored Ronin', values: { colorway: 'indigo_clan', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'topknot_bare', nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Warlord', values: { colorway: 'obsidian_gold', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'kabuto_horned', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Siege', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'kabuto_crescent', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horned Daimyo', values: { colorway: 'indigo_clan', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'kabuto_horned', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['katana_daisho_blade', 'samurai_kabuto_crest', 'feudal_castle_tenshu', 'shogun_war_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lacquer', 'obsidian_gold', 'indigo_clan'], 'crimson_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 3);
    const headgearStyle = pick(options.headgearStyle, ['kabuto_crescent', 'kabuto_horned', 'topknot_bare'], 'kabuto_crescent');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_lacquer: {
            lacquer: '#A8242C', cloth: '#2B313E', cord: '#6E3B2B',
            gold: '#D8A848', iron: '#383F4A', skin: '#F4C6A8',
            hair: '#262A34', bannerBg: '#F4ECD8', gem: '#FF9E2C'
        },
        obsidian_gold: {
            lacquer: '#282D38', cloth: '#4A242B', cord: '#5A3A22',
            gold: '#E2B44C', iron: '#3F4652', skin: '#F2C2A2',
            hair: '#222630', bannerBg: '#232833', gem: '#FF6B35'
        },
        indigo_clan: {
            lacquer: '#28457A', cloth: '#3A3D4A', cord: '#7A3E36',
            gold: '#D6B05A', iron: '#353C48', skin: '#F4C8AA',
            hair: '#2A2D38', bannerBg: '#EFE7D2', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_lacquer;
    const gemHex = resolveHex(accentColor, pal.gem);
    const hasKabuto = headgearStyle !== 'topknot_bare';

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
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.372 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        bannerW: 0.24 * S,
        bannerH: 0.42 * S,
        bannerPoleH: 0.66 * S
    });

    const matLacquer = makeMat('mat_shogun_lacquer', 'primary_surface', {
        color: pal.lacquer, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matCloth = makeMat('mat_shogun_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_shogun_cord', 'secondary_trim', {
        color: pal.cord, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGold = makeMat('mat_shogun_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matIron = makeMat('mat_shogun_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSkin = makeMat('mat_shogun_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_shogun_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.48, metalness: 0.0
    });
    const matHair = makeMat('mat_shogun_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBannerCloth = makeMat('mat_shogun_banner_cloth', 'cloth_accent', {
        color: pal.bannerBg, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shogun_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBannerMon = makeCanvasDecal('mat_shogun_mon_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.lacquer,
            primaryColor: pal.gold,
            accentColor: gemHex,
            transparentBg: true
        });
    }, { size: 512, roughness: 0.45, metalness: 0.22, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lacquer;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_shogun_lacquer) matByName.mat_shogun_lacquer.color.set(p.lacquer);
        if (matByName.mat_shogun_cloth) matByName.mat_shogun_cloth.color.set(p.cloth);
        if (matByName.mat_shogun_cord) matByName.mat_shogun_cord.color.set(p.cord);
        if (matByName.mat_shogun_gold) matByName.mat_shogun_gold.color.set(p.gold);
        if (matByName.mat_shogun_iron) matByName.mat_shogun_iron.color.set(p.iron);
        if (matByName.mat_shogun_banner_cloth) matByName.mat_shogun_banner_cloth.color.set(p.bannerBg);
        if (matByName.mat_shogun_gem) {
            matByName.mat_shogun_gem.color.set(g);
            setDayEmissive(matByName.mat_shogun_gem, g, 0.22);
            setNightEmissive(matByName.mat_shogun_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);

    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCloth));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.18, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('shogun_do_cuirass', cuirassGeo, matLacquer));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, frac] of [0.36, 0.58, 0.80].entries()) {
        const ribY = L.torsoH * frac;
        const ribH = 0.022 * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - ribH * 0.5, ribY + ribH * 0.5, {
            isTrimBand: true, thickness: 0.010 * S
        });
        const ribMat = idx === 2 ? matGold : matCord;
        const ribMesh = markNamedPart(makeMesh(`do_lamellar_rib_${idx + 1}`, ribGeo, ribMat));
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const obiGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('shogun_obi_belt', obiGeo, matCord)));
    obiGeo.dispose();

    const obiFrontPt = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.005 * S);
    const obiKnotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.052 * S, 0.032 * S, 0.012 * S, 2, 2.5), 0.10);
    const obiKnot = makeMesh('obi_front_knot', obiKnotGeo, matGold);
    obiKnot.position.set(obiFrontPt[0], obiFrontPt[1], obiFrontPt[2]);
    trunk.torsoPivot.add(obiKnot);
    obiKnotGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, -0.82, 0.006 * S);
    const tasukiGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.012 * S, strapWidth: 0.028 * S, strapThick: 0.012 * S
    });
    const tasukiMesh = markNamedPart(makeMesh('tasuki_chest_strap', tasukiGeo, matGold));
    tasukiMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(tasukiMesh);
    tasukiGeo.dispose();

    const monPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.008 * S);
    const monDiscGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.008 * S], [0.032 * S, 0.015 * S], [0, 0.015 * S]], 16);
    const monDisc = makeMesh('chest_mon_medallion', monDiscGeo, matGold);
    monDisc.position.set(monPt[0], trunk.toUpperTorsoY(monPt[1]), monPt[2]);
    monDisc.rotation.set(Math.PI * 0.5, 0, -0.26);
    trunk.upperTorsoHost.add(monDisc);
    monDiscGeo.dispose();

    const monGemGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.015 * S, 0.010 * S], [0, 0.014 * S]], 12);
    const monGem = makeMesh('chest_mon_gem', monGemGeo, matGem, false);
    monGem.position.set(0, 0.012 * S, 0);
    monDisc.add(monGem);
    monGemGeo.dispose();

    const kusazuriSpecs = [
        { name: 'kusazuri_front', pos: [0, -0.055 * S, pelvisD * 0.5 + 0.014 * S], rot: [-0.14, 0, 0], w: 0.17 * S * buildWidth, h: 0.175 * S },
        { name: 'kusazuri_back', pos: [0, -0.055 * S, -(pelvisD * 0.5 + 0.014 * S)], rot: [0.14, Math.PI, 0], w: 0.18 * S * buildWidth, h: 0.18 * S },
        { name: 'kusazuri_l', pos: [pelvisW * 0.5 + 0.012 * S, -0.052 * S, 0], rot: [0, Math.PI * 0.5, 0.16], w: 0.155 * S, h: 0.17 * S },
        { name: 'kusazuri_r', pos: [-(pelvisW * 0.5 + 0.012 * S), -0.052 * S, 0], rot: [0, -Math.PI * 0.5, -0.16], w: 0.155 * S, h: 0.17 * S }
    ];
    for (const ks of kusazuriSpecs) {
        const kGeo = bakeConvexEdgeHighlight(makeCurvedPatch(ks.w, ks.h, 0.018 * S, 1.4 / Math.max(0.05, ks.w), 0.35 / Math.max(0.05, ks.h)), 0.10);
        const kMesh = markNamedPart(makeMesh(ks.name, kGeo, matLacquer));
        kMesh.position.set(ks.pos[0], ks.pos[1], ks.pos[2]);
        kMesh.rotation.set(ks.rot[0], ks.rot[1], ks.rot[2]);
        trunk.hipsPivot.add(kMesh);
        kGeo.dispose();

        const trimGeo = makeRoundedBox(ks.w * 0.94, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const trimMesh = makeMesh(`${ks.name}_trim`, trimGeo, matGold);
        trimMesh.position.set(0, -ks.h * 0.42, 0.004 * S);
        kMesh.add(trimMesh);
        trimGeo.dispose();
    }

    const inroGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.028 * S, 0.009 * S, 2, 2.4), 0.10);
    const inroBox = makeMesh('hip_inro_case', inroGeo, matGold);
    inroBox.position.set(-(pelvisW * 0.5 + 0.028 * S), 0.025 * S, 0.045 * S);
    inroBox.rotation.set(0.08, 0.25, 0.12);
    trunk.hipsPivot.add(inroBox);
    inroGeo.dispose();

    const rBead = 0.014 * S;
    const inroTasselGeo = makeLatheProfile([[0, 0], [rBead * 1.15, 0.008 * S], [rBead * 0.7, 0.036 * S], [0, 0.044 * S]], 10);
    const inroTassel = makeMesh('hip_inro_tassel', inroTasselGeo, matCord);
    inroTassel.position.set(0, -0.058 * S, 0);
    inroBox.add(inroTassel);
    inroTasselGeo.dispose();

    const tessenGeo = makeRoundedBox(0.034 * S, 0.14 * S, 0.018 * S, 0.006 * S, 2, 2.4, 1.35);
    const tessenFan = makeMesh('back_tessen_fan', tessenGeo, matIron);
    tessenFan.position.set(pelvisW * 0.32, 0.055 * S, -(pelvisD * 0.5 + 0.022 * S));
    tessenFan.rotation.set(-0.12, -0.18, -0.46);
    trunk.hipsPivot.add(tessenFan);
    tessenGeo.dispose();

    const rNeck = 0.058 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.96, rNeck * 1.06, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.086 * S, 0.022 * S], [0.072 * S, 0.046 * S], [0, 0.046 * S]
    ], 16, [1.06, 1.0, 1.02]);
    const collarMesh = markNamedPart(makeMesh('nodowa_throat_collar', collarGeo, matIron));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.002 * S], [0.020 * S, 0.006 * S], [0, 0.007 * S]], 10, [1.25, 0.7, 0.85]);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle === 'none' ? 'chiseled_bridge' : roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle === 'none' ? 'stoic_line' : roleProfile.mouthStyle
    });

    if (hasKabuto) {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.10,
            crownExpand: 1.13,
            sideExpand: 1.11,
            backExpand: 1.14,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            faceBotElevDeg: -26,
            chinGuard: false,
            browPeak: 0.020 * S,
            browOverhang: 0.024 * S,
            napeDropDeg: 26,
            napeFlare: 0.036 * S
        };
        const kabutoGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const kabutoMesh = markNamedPart(makeMesh('kabuto_helm_bowl', kabutoGeo, matLacquer));
        kabutoMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kabutoMesh);
        kabutoGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 90, 0.030 * S);
        const tehenGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.046 * S, 0.010 * S], [0.030 * S, 0.018 * S], [0, 0.014 * S]
        ], 14);
        const tehenMesh = makeMesh('kabuto_tehen_ring', tehenGeo, matGold);
        tehenMesh.position.set(crownPt[0], crownPt[1] + L.headH * 0.46, crownPt[2]);
        trunk.headPivot.add(tehenMesh);
        tehenGeo.dispose();

        const shikoroPts = [];
        const shikoroPtsLower = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (-118 + (236 * i) / 10) * (Math.PI / 180);
            const rTop = L.headRx * 1.19;
            const rBot = L.headRx * 1.29;
            shikoroPts.push([Math.sin(ang) * rTop, -0.055 * S, -Math.cos(ang) * rTop * 0.96]);
            shikoroPtsLower.push([Math.sin(ang) * rBot, -0.102 * S, -Math.cos(ang) * rBot * 0.98]);
        }
        const shikoroGeo1 = makeTaperedTube(shikoroPts, 0.022 * S, 16, 8, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] });
        const shikoro1 = markNamedPart(makeMesh('kabuto_shikoro_upper', shikoroGeo1, matIron));
        shikoro1.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(shikoro1);
        shikoroGeo1.dispose();

        const shikoroGeo2 = makeTaperedTube(shikoroPtsLower, 0.024 * S, 16, 8, { profile: 'ribbon', aspect: 1.7, normalHint: [0, 1, 0] });
        const shikoro2 = markNamedPart(makeMesh('kabuto_shikoro_lower', shikoroGeo2, matLacquer));
        shikoro2.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(shikoro2);
        shikoroGeo2.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.095 * S, 0.015 * S, 2.2 / Math.max(0.04, 0.068 * S), 0.6), 0.12);
            const wingMesh = makeMesh(`kabuto_fukigaeshi_${tag}`, wingGeo, matGold);
            wingMesh.position.set(sgn * (L.headRx * 1.18), L.headH * 0.40, 0.065 * S);
            wingMesh.rotation.set(0.12, sgn * 1.05, -sgn * 0.28);
            trunk.headPivot.add(wingMesh);
            wingGeo.dispose();
        }

        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.032 * S);
        const crestHostPos = [browPt[0], browPt[1] + L.headH * 0.46, browPt[2]];
        const bossGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        const bossMesh = markNamedPart(makeMesh('kabuto_crest_boss', bossGeo, matGold));
        bossMesh.position.set(crestHostPos[0], crestHostPos[1], crestHostPos[2]);
        bossMesh.rotation.set(Math.PI * 0.42, 0, 0);
        trunk.headPivot.add(bossMesh);
        bossGeo.dispose();

        const bossGemGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.013 * S, 0.010 * S], [0, 0.014 * S]], 12);
        const bossGem = makeMesh('kabuto_crest_gem', bossGemGeo, matGem, false);
        bossGem.position.set(0, 0.018 * S, 0);
        bossMesh.add(bossGem);
        bossGemGeo.dispose();

        if (headgearStyle === 'kabuto_crescent') {
            const cresPts = [];
            const cresRadii = [];
            for (let i = 0; i <= 12; i++) {
                const t = i / 12;
                const ang = (-0.82 + t * 1.64) * Math.PI * 0.55;
                cresPts.push([Math.sin(ang) * 0.21 * S, (1.0 - Math.cos(ang)) * 0.16 * S, Math.abs(t - 0.5) * 0.022 * S]);
                cresRadii.push((0.024 - Math.abs(t - 0.5) * 0.036) * S);
            }
            const cresGeo = bakeConvexEdgeHighlight(makeTaperedTube(cresPts, cresRadii, 18, 8, {
                profile: 'blade_lock', aspect: 0.42, widthHint: [0, 0, 1]
            }), 0.16);
            const cresMesh = markNamedPart(makeMesh('kabuto_crescent_crest', cresGeo, matGold));
            cresMesh.position.set(crestHostPos[0], crestHostPos[1] + 0.006 * S, crestHostPos[2] + 0.012 * S);
            cresMesh.rotation.set(-0.18, 0, 0);
            trunk.headPivot.add(cresMesh);
            cresGeo.dispose();
        } else {
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const hornPts = [
                    [sgn * 0.014 * S, 0, 0],
                    [sgn * 0.095 * S, 0.065 * S, 0.018 * S],
                    [sgn * 0.155 * S, 0.175 * S, 0.024 * S],
                    [sgn * 0.132 * S, 0.265 * S, 0.012 * S]
                ];
                const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.020 * S, 0.024 * S, 0.016 * S, 0.005 * S], 14, 8, {
                    profile: 'blade_lock', aspect: 0.45, widthHint: [0, 0, 1]
                }), 0.16);
                const hornMesh = markNamedPart(makeMesh(`kabuto_kuwagata_${tag}`, hornGeo, matGold));
                hornMesh.position.set(crestHostPos[0], crestHostPos[1] + 0.004 * S, crestHostPos[2] + 0.010 * S);
                trunk.headPivot.add(hornMesh);
                hornGeo.dispose();

                const tinePts = [
                    [sgn * 0.125 * S, 0.130 * S, 0.020 * S],
                    [sgn * 0.185 * S, 0.165 * S, 0.026 * S],
                    [sgn * 0.210 * S, 0.210 * S, 0.018 * S]
                ];
                const tineGeo = makeTaperedTube(tinePts, [0.012 * S, 0.009 * S, 0.004 * S], 8, 6, {
                    profile: 'blade_lock', aspect: 0.5, widthHint: [0, 0, 1]
                });
                const tineMesh = makeMesh(`kabuto_antler_tine_${tag}`, tineGeo, matGold);
                tineMesh.position.set(crestHostPos[0], crestHostPos[1] + 0.004 * S, crestHostPos[2] + 0.010 * S);
                trunk.headPivot.add(tineMesh);
                tineGeo.dispose();
            }
        }
    } else {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matGold });
        topknot.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(topknot.group);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const koteGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`kote_bracer_${side}`, koteGeo, matIron)));
        koteGeo.dispose();

        const koteTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.79, yEndFrac: 0.92, clearance: 0.015 * S, flareTop: 0.006 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`kote_cuff_gold_${side}`, koteTrimGeo, matGold));
        koteTrimGeo.dispose();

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
                [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
                }
            );
            const lameCount = pauldronsTier === 3 ? 3 : 2;
            const sodeW = 0.145 * S;
            for (let i = 0; i < lameCount; i++) {
                const lameH = 0.056 * S;
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(sodeW, lameH, 0.016 * S, 1.8 / Math.max(0.05, sodeW), 0.25), 0.12);
                const lameMesh = markNamedPart(makeMesh(`osode_${side}_lame_${i + 1}`, lameGeo, i === 0 ? matGold : matLacquer));
                lameMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * (0.34 + i * 0.05));
                lameMesh.position.set(sgn * (0.048 * S + i * 0.018 * S), 0.012 * S - i * 0.044 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();
            }
            const cordGeo = makeRoundedBox(0.022 * S, 0.046 * S * lameCount, 0.024 * S, 0.006 * S, 2, 2.2);
            const cordMesh = makeMesh(`osode_${side}_lacing`, cordGeo, matCord);
            cordMesh.position.set(sgn * (0.068 * S), -0.024 * S * (lameCount - 1), 0.002 * S);
            cordMesh.rotation.set(0, 0, -sgn * 0.36);
            pPivot.add(cordMesh);
            cordGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const suneateGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`suneate_greave_${side}`, suneateGeo, matLacquer)));
        suneateGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.078 * S, 0.072 * S, 0.016 * S, 2.6 / Math.max(0.04, 0.078 * S), 1.4 / Math.max(0.04, 0.072 * S), { oval: 0.68 }), 0.12);
        const kneeMesh = makeMesh(`knee_tateage_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, -0.026 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matCord, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S });
    }

    const backZ = -(L.torsoD * 0.5 + 0.020 * S);
    const agemakiY = trunk.toUpperTorsoY(L.torsoH * 0.44);
    const agemakiCenterGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const agemakiCenter = markNamedPart(makeMesh('back_agemaki_knot', agemakiCenterGeo, matCord));
    agemakiCenter.position.set(0, agemakiY, backZ - 0.006 * S);
    trunk.upperTorsoHost.add(agemakiCenter);
    agemakiCenterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loopPts = [
            [0, 0, 0], [sgn * 0.055 * S, 0.025 * S, -0.012 * S], [sgn * 0.062 * S, -0.022 * S, -0.010 * S], [0, -0.012 * S, 0]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.011 * S, 10, 6);
        agemakiCenter.add(makeMesh(`agemaki_loop_${tag}`, loopGeo, matCord));
        loopGeo.dispose();

        const tailPts = [[sgn * 0.014 * S, -0.016 * S, -0.004 * S], [sgn * 0.026 * S, -0.085 * S, -0.014 * S], [sgn * 0.032 * S, -0.145 * S, -0.022 * S]];
        const tailGeo = makeTaperedTube(tailPts, [0.010 * S, 0.009 * S, 0.013 * S], 8, 6);
        agemakiCenter.add(makeMesh(`agemaki_tassel_${tag}`, tailGeo, matGold));
        tailGeo.dispose();
    }

    const bracketX = -0.056 * S;
    const bracketY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const bracketGeo = makeRoundedBox(0.052 * S, 0.11 * S, 0.046 * S, 0.010 * S, 2, 2.4);
    const bracketMesh = markNamedPart(makeMesh('sashimono_bracket', bracketGeo, matIron));
    bracketMesh.position.set(bracketX, bracketY, backZ - 0.010 * S);
    trunk.upperTorsoHost.add(bracketMesh);
    bracketGeo.dispose();

    const bannerPivot = mountPivotAtLocal('banner_pivot', trunk.upperTorsoHost, [bracketX, bracketY + 0.035 * S, backZ - 0.024 * S], {
        role: 'banner_sway', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 18], y: [-18, 18] }
    });

    const rPole = 0.011 * S;
    const poleGeo = makeLatheProfile([[0, -0.06 * S], [rPole, -0.06 * S], [rPole * 0.85, L.bannerPoleH], [0, L.bannerPoleH]], 8);
    bannerPivot.add(markNamedPart(makeMesh('sashimono_pole', poleGeo, matIron)));
    poleGeo.dispose();

    const rFinial = 0.022 * S;
    const finialGeo = makeLatheProfile([[0, 0], [rFinial, 0.014 * S], [rFinial * 0.5, 0.045 * S], [0, 0.072 * S]], 10);
    const finialMesh = makeMesh('sashimono_finial', finialGeo, matGold);
    finialMesh.position.set(0, L.bannerPoleH - 0.005 * S, 0);
    bannerPivot.add(finialMesh);
    finialGeo.dispose();

    const crossGeo = makeLatheProfile([[0, -0.015 * S], [rPole * 0.8, -0.015 * S], [rPole * 0.72, L.bannerW + 0.02 * S], [0, L.bannerW + 0.02 * S]], 8);
    const crossMesh = makeMesh('sashimono_crossbar', crossGeo, matGold);
    crossMesh.position.set(0, L.bannerPoleH - 0.04 * S, 0);
    crossMesh.rotation.set(0, 0, -Math.PI * 0.5);
    bannerPivot.add(crossMesh);
    crossGeo.dispose();

    const bannerGeo = makeSubdividedSheet(L.bannerW, L.bannerH, 0.008 * S, {
        segX: 6, segY: 8, curveZ: -0.024 * S, pleatAmp: 0.004 * S, pleatCount: 2, centered: true
    });
    const bannerCloth = markNamedPart(makeMesh('sashimono_banner_cloth', bannerGeo, matBannerCloth));
    bannerCloth.position.set(L.bannerW * 0.5 + 0.008 * S, L.bannerPoleH - 0.04 * S - L.bannerH * 0.5, 0);
    bannerPivot.add(bannerCloth);
    bannerGeo.dispose();

    const decalSize = L.bannerW * 0.76;
    mountSurfaceDecal('sashimono_mon_back', bannerCloth, matBannerMon, [decalSize, decalSize], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, L.bannerH * 0.08], parent: bannerPivot
    });
    mountSurfaceDecal('sashimono_mon_front', bannerCloth, matBannerMon, [decalSize, decalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, L.bannerH * 0.08], parent: bannerPivot
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.04 * S, -0.02 * S], [0.22, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_shogun_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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