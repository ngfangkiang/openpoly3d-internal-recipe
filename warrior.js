// Asset: warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy Vanguard Warrior (vinyl_chibi · biped_humanoid · hybrid_skinned)
// Features: Modular helm/visor/hair, tiered pauldrons, lamellar cuirass, bandolier, skinned cape

export const meta = {
    id: 'warrior',
    name: 'Vanguard Vinyl Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'warrior', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_vanguard', options: ['crimson_vanguard', 'royal_sentinel', 'obsidian_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_helm', options: ['open_helm', 'plumed_visor', 'bare_hair'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Vanguard',
            values: { colorway: 'crimson_vanguard', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Skirmisher',
            values: { colorway: 'royal_sentinel', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_hair', hasCape: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Iron Juggernaut',
            values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'plumed_visor', hasCape: true, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Sentinel',
            values: { colorway: 'obsidian_warlord', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Royal Champion',
            values: { colorway: 'royal_sentinel', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'plumed_visor', hasCape: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vanguard_broadsword', 'kite_tower_shield', 'iron_war_helm', 'medieval_armory_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidCape,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_vanguard', 'royal_sentinel', 'obsidian_warlord'], 'crimson_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_helm', 'plumed_visor', 'bare_hair'], 'open_helm');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const PALETTES = {
        crimson_vanguard: {
            steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C',
            cloth: '#C93B4B', leather: '#5A3A22', skin: '#F4C6A8',
            hair: '#3B2820', gem: '#FF9E2C', blush: '#FF8A80'
        },
        royal_sentinel: {
            steel: '#C4D0DC', iron: '#384352', brass: '#DFB158',
            cloth: '#2F6FD6', leather: '#4D331E', skin: '#F2C1A0',
            hair: '#2E3440', gem: '#00E5FF', blush: '#FF8A80'
        },
        obsidian_warlord: {
            steel: '#4B5360', iron: '#282D36', brass: '#C8923E',
            cloth: '#7E2A38', leather: '#33251C', skin: '#E6B99B',
            hair: '#242833', gem: '#FF3B6B', blush: '#E57A73'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_vanguard;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.01 });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_char_cape', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matSteel = makeMat('mat_char_steel', 'primary_surface', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.28 });
    const matIron = makeMat('mat_char_iron', 'secondary_trim', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matChestCrest = makeCanvasDecal('mat_chest_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.18);
        ctx.lineTo(cx + rOuter * 0.26, cy + rOuter * 0.46);
        ctx.lineTo(cx, cy + rOuter * 0.62);
        ctx.lineTo(cx - rOuter * 0.26, cy + rOuter * 0.46);
        ctx.lineTo(cx - rOuter * 0.42, cy - rOuter * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.iron;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.34);
        ctx.lineTo(cx + rOuter * 0.14, cy + rOuter * 0.08);
        ctx.lineTo(cx, cy + rOuter * 0.36);
        ctx.lineTo(cx - rOuter * 0.14, cy + rOuter * 0.08);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_vanguard;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.cloth);
        if (matByName.mat_char_cape) matByName.mat_char_cape.color.set(p.cloth);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.22);
            setNightEmissive(matByName.mat_char_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    // Pelvis & armored hip tassets
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matIron);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.13 * S, 0.016 * S, 2.2 / (0.115 * S), 0.7 / (0.13 * S), { oval: 0.35 }), 0.10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matSteel);
        tasset.position.set(sgn * (L.hipSpreadX + 0.055 * S), -0.015 * S, 0.055 * S);
        tasset.rotation.set(0.12, sgn * 0.52, -sgn * 0.16);
        trunk.hipsPivot.add(tasset);
    }
    tassetGeo.dispose();

    // Front armored loin tabard
    const tabardGeo = makeRoundedBox(0.11 * S, 0.17 * S, 0.018 * S, 0.008 * S, 2, 2.4, 0.82);
    const tabard = makeMesh('front_tabard', tabardGeo, matTunic);
    tabard.position.set(0, -0.02 * S, pelvisD * 0.5 + 0.008 * S);
    tabard.rotation.x = -0.08;
    trunk.hipsPivot.add(tabard);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.116 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.5);
    const tabardTrim = makeMesh('front_tabard_trim', tabardTrimGeo, matBrass);
    tabardTrim.position.set(0, -0.095 * S, pelvisD * 0.5 + 0.015 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    // Asymmetric hip gear: leather pouch (right) & sword sheath frog (left)
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.014 * S, 2, 2.5);
    const hipPouch = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    hipPouch.position.set(-(pelvisW * 0.5 + 0.012 * S), 0.03 * S, 0.02 * S);
    hipPouch.rotation.z = 0.12;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.5);
    const pouchClasp = makeMesh('hip_pouch_clasp_r', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(-(pelvisW * 0.5 + 0.038 * S), 0.036 * S, 0.024 * S);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const frogGeo = makeRoundedBox(0.036 * S, 0.092 * S, 0.056 * S, 0.010 * S, 2, 2.4);
    const sheathFrog = makeMesh('hip_sheath_frog_l', frogGeo, matLeather);
    sheathFrog.position.set(pelvisW * 0.5 + 0.006 * S, 0.025 * S, -0.015 * S);
    sheathFrog.rotation.set(0.18, 0, -0.14);
    trunk.hipsPivot.add(sheathFrog);
    frogGeo.dispose();

    // Core torso, gambeson tunic, steel cuirass, lamellar rib, and heavy war belt
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matIron));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.013 * S,
        thickness: 0.015 * S,
        hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.019 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const ribGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.34, L.torsoH * 0.43, {
        isTrimBand: true,
        thickness: 0.011 * S
    });
    const ribMesh = markNamedPart(makeMesh('cuirass_fauld_rib', ribGeo, matIron));
    trunk.torsoPivot.add(ribMesh);
    ribGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.062 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.017 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.104 * S, 0, 0.002 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Hero Asymmetry: diagonal leather bandolier strap across chest + brass clasp
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.82, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.13 * S, -0.76, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        inBackMountSpace: false,
        clearance: 0.014 * S,
        strapWidth: 0.036 * S,
        strapThick: 0.011 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather));
    bandolierMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bandolierMesh);
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.34, 0.014 * S);
    const claspGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const bandolierClasp = makeMesh('bandolier_clasp', claspGeo, matBrass, false);
    bandolierClasp.position.set(claspPos[0], trunk.toUpperTorsoY(claspPos[1]), claspPos[2]);
    bandolierClasp.rotation.set(0, 0.34, -0.58);
    trunk.upperTorsoHost.add(bandolierClasp);
    claspGeo.dispose();

    // Chest heraldry medallion boss + circular crest decal
    const chestCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.69, 0, 0.002 * S);
    const rBoss = 0.056 * S;
    const bossGeo = makeLatheProfile([
        [0, -0.008 * S],
        [rBoss, -0.006 * S],
        [rBoss * 1.03, 0.004 * S],
        [rBoss * 0.90, 0.013 * S],
        [0, 0.014 * S]
    ], 18);
    bossGeo.rotateX(Math.PI * 0.5);
    const chestBoss = markNamedPart(makeMesh('chest_heraldry_boss', bossGeo, matBrass));
    chestBoss.position.set(chestCenter[0], trunk.toUpperTorsoY(chestCenter[1]), chestCenter[2]);
    trunk.upperTorsoHost.add(chestBoss);
    bossGeo.dispose();

    const crestDiam = rBoss * 2 * 0.84;
    mountSurfaceDecal('chest_crest_decal', chestBoss, matChestCrest, [crestDiam, crestDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: trunk.upperTorsoHost
    });

    // Dedicated back-view focal anchor (armored spine ridge + harness plate + gear ring)
    const backCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.002 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.032 * S, 0.010 * S, 2, 2.4, 1.08), 0.10);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(backCenter[1]), backCenter[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const spineGeo = makeRoundedBox(0.038 * S, 0.145 * S, 0.026 * S, 0.008 * S, 2, 2.5);
    const spineRidge = makeMesh('back_spine_ridge', spineGeo, matSteel);
    spineRidge.position.set(0, trunk.toUpperTorsoY(backCenter[1]), backCenter[2] - 0.022 * S);
    trunk.upperTorsoHost.add(spineRidge);
    spineGeo.dispose();

    const backCoreGeo = makeRoundedBox(0.028 * S, 0.034 * S, 0.018 * S, 0.007 * S, 2, 2.5);
    const backCore = makeMesh('back_harness_gem', backCoreGeo, matGem, false);
    backCore.position.set(0, trunk.toUpperTorsoY(backCenter[1] + 0.02 * S), backCenter[2] - 0.032 * S);
    trunk.upperTorsoHost.add(backCore);
    backCoreGeo.dispose();

    // Neck column + sculpted steel gorget collar (lathed, never garment shell)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.088 * S, -0.026 * S],
        [0.094 * S, -0.004 * S],
        [0.080 * S, 0.022 * S],
        [0.068 * S, 0.026 * S],
        [0, 0.022 * S]
    ], 18);
    const gorget = markNamedPart(makeMesh('armor_gorget', gorgetGeo, matSteel));
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    // Head, stylized vinyl face, eyes, blush & 6-channel morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle,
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

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    // Headgear & Hair (conformal makeHelmetShell + makeHelmetVisor + buildStylizedHairstyle)
    if (headgearStyle === 'bare_hair') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const browGeo = makeLatheProfile([
            [0, -0.014 * S],
            [L.headRx * 1.03, -0.014 * S],
            [L.headRx * 1.05, 0],
            [L.headRx * 1.02, 0.016 * S],
            [0, 0.016 * S]
        ], 20, [1.0, 1.0, 0.94]);
        const browBand = makeMesh('warrior_headband', browGeo, matLeather);
        browBand.position.set(0, L.headH * 0.58, 0);
        trunk.headPivot.add(browBand);
        browGeo.dispose();

        const browPlatePos = evalVinylHeadPoint(L.headH, 0, 26, 0.012 * S);
        const browPlateGeo = makeRoundedBox(0.068 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.5);
        const browPlate = makeMesh('headband_crest', browPlateGeo, matBrass);
        browPlate.position.set(browPlatePos[0], L.headH * 0.46 + browPlatePos[1], browPlatePos[2]);
        trunk.headPivot.add(browPlate);
        browPlateGeo.dispose();
    } else {
        const underHairStyle = headgearStyle === 'plumed_visor' ? 'short_crop' : 'knight_parted';
        const hair = buildStylizedHairstyle(L.headH, underHairStyle, matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.08,
            crownExpand: 1.12,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 54,
            faceTopElevDeg: 22,
            faceBotElevDeg: -34,
            chinGuard: false,
            browPeak: 0.014 * S,
            browOverhang: 0.018 * S,
            crownRidge: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('warrior_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Sagittal brass crest ridge sweeping crown -> back (never front face < 42 deg)
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 48, 0.024 * S),
            evalVinylHeadPoint(L.headH, 0, 74, 0.034 * S),
            evalVinylHeadPoint(L.headH, 180, 82, 0.036 * S),
            evalVinylHeadPoint(L.headH, 180, 42, 0.028 * S),
            evalVinylHeadPoint(L.headH, 180, 8, 0.020 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.010 * S, 0.016 * S, 0.018 * S, 0.014 * S, 0.008 * S], 14, 8, {
            profile: 'd_trim',
            widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('helm_crest_ridge', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        // Cheek rivets on helmet sides
        const rivetGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8);
        rivetGeo.rotateZ(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const rPos = evalVinylHeadPoint(L.headH, sgn * 76, -8, 0.022 * S);
            const rivet = makeMesh(`helm_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass, false);
            rivet.position.set(rPos[0], L.headH * 0.46 + rPos[1], rPos[2]);
            trunk.headPivot.add(rivet);
        }
        rivetGeo.dispose();

        if (headgearStyle === 'plumed_visor') {
            const visorPivotOrigin = [0, 0.012 * S, 0.014 * S];
            const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
                visorPivotOrigin[0],
                L.headH * 0.46 + visorPivotOrigin[1],
                visorPivotOrigin[2]
            ], {
                role: 'helmet_visor',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-55, 0] }
            });
            const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.28, 0, 0] });
            const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
                ...helmCfg,
                visorStyle: 'tactical_armored',
                pivotOrigin: visorPivotOrigin
            }), 0.14);
            const visorMesh = markNamedPart(makeMesh('warrior_visor', visorGeo, matIron));
            visorOffset.add(visorMesh);
            visorGeo.dispose();

            // Flowing warrior crest plume from top crown to rear nape
            const plumePts = [
                evalVinylHeadPoint(L.headH, 0, 84, 0.044 * S),
                evalVinylHeadPoint(L.headH, 180, 72, 0.088 * S),
                evalVinylHeadPoint(L.headH, 180, 34, 0.102 * S),
                evalVinylHeadPoint(L.headH, 180, -4, 0.086 * S),
                evalVinylHeadPoint(L.headH, 180, -34, 0.056 * S)
            ];
            const plumeGeo = makeTaperedTube(plumePts, [0.018 * S, 0.036 * S, 0.032 * S, 0.022 * S, 0.008 * S], 16, 8, {
                profile: 'blade_lock',
                aspect: 1.35,
                widthHint: [1, 0, 0]
            });
            const plumeMesh = markNamedPart(makeMesh('helm_plume', plumeGeo, matTunic));
            plumeMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(plumeMesh);
            plumeGeo.dispose();
        }
    }

    // Arms: Skinned limbs + upper armor cuffs + elbow couters + steel vambraces + armored mittens + tiered pauldrons
    const elbowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.068 * S, 0.072 * S, 0.016 * S, 3.0 / (0.068 * S), 1.8 / (0.072 * S), { oval: 0.8 }), 0.10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.062 * S,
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

        const reregGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.16,
            yEndFrac: 0.72,
            clearance: 0.013 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, reregGeo, matIron));
        reregGeo.dispose();

        const elbowGuard = makeMesh(`elbow_couter_${side}`, elbowGeo, matSteel);
        elbowGuard.position.set(0, -0.010 * S, -0.052 * S);
        elbowGuard.rotation.y = Math.PI;
        arm.lowerAttachFrame.add(elbowGuard);

        const vambGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.86,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`vambrace_${side}`, vambGeo, matSteel)));
        vambGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.78,
            yEndFrac: 0.90,
            clearance: 0.019 * S,
            flareTop: 0.004 * S,
            flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristTrimGeo, matBrass));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.105 * S, 0.115 * S, 0.018 * S, 2.8 / (0.105 * S), 1.5 / (0.115 * S), { oval: 0.78 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matLeather);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S),
                0
            ], {
                role: 'pauldron_hinge',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });

            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.13);
            const pH = 0.14 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / pW, 1.4 / pH, { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeCurvedPatch(pW * 0.92, 0.032 * S, 0.014 * S, 2.5 / (pW * 0.92), 0.6 / (0.032 * S), { oval: 0.35 });
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matBrass);
            rimMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            rimMesh.position.set(sgn * (pW * 0.52), -0.012 * S, 0);
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.62, 0.018 * S, 2.8 / (pW * 0.88), 1.2 / (pH * 0.62), { oval: 0.65 }), 0.12);
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matIron);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.64);
                lameMesh.position.set(sgn * (pW * 0.58), -0.044 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                if (side === 'l') {
                    const ridgeGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.095 * S, 0.008 * S, 2, 2.5);
                    const ridgeMesh = makeMesh('pauldron_crest_l', ridgeGeo, matBrass);
                    ridgeMesh.position.set(pW * 0.24, 0.068 * S, 0);
                    ridgeMesh.rotation.z = -0.26;
                    pPivot.add(ridgeMesh);
                    ridgeGeo.dispose();
                }
            }
        }
    }
    elbowGeo.dispose();

    // Legs: Skinned limbs with 30%-tightened heavy-armor limits + cuisses + knee poleyns + steel greaves + armored boots
    const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, 0.088 * S, 0.018 * S, 2.8 / (0.082 * S), 1.6 / (0.088 * S), { oval: 0.78 }), 0.12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matIron, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.058 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 92] }
        });

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper',
            yStartFrac: 0.16,
            yEndFrac: 0.78,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matSteel));
        cuisseGeo.dispose();

        const kneeGuard = markNamedPart(makeMesh(`knee_poleyn_${side}`, kneeGeo, matSteel));
        kneeGuard.position.set(0, 0.006 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeGuard);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.62,
            clearance: 0.015 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        }), 0.12);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matSteel)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matIron,
            hardware: matBrass
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }
    kneeGeo.dispose();

    // Skinned Warrior Cape (mounted AFTER all outer tunic, cuirass, belt, and gorget shells)
    if (hasCape) {
        const capeRes = buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S,
            style: 'full_cape',
            length: 0.66 * S,
            flareZ: -0.10 * S,
            claspMat: matBrass,
            shoulderStrap: true
        });
        if (capeRes && capeRes.mesh) {
            capeRes.mesh.receiveShadow = false;
        }
    }

    // Standard + Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.02 * S, -0.02 * S], [0.22, 0, -0.14], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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