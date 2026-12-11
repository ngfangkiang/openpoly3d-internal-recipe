// Asset: berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center
// Nordic vinyl-chibi berserker with braided beard, horned/wolf headgear, spiked pauldrons & rune buckler

export const meta = {
    id: 'berserker',
    name: 'Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'berserker', 'viking', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_raider', options: ['crimson_raider', 'frost_wolf', 'ash_reaver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 0.98, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_helm', options: ['horned_helm', 'wolf_crown', 'mohawk_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Raider', values: { colorway: 'crimson_raider', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Skirmisher', values: { colorway: 'frost_wolf', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Juggernaut Jarl', values: { colorway: 'crimson_raider', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blood-Rune Fury', values: { colorway: 'ash_reaver', accentColor: '#FF3B6B', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'wolf_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Wolf Chief', values: { colorway: 'frost_wolf', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'wolf_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['nordic_battle_axe', 'viking_round_shield', 'wolf_pelt_cloak', 'nordic_longhouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_raider', 'frost_wolf', 'ash_reaver'], 'crimson_raider');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.98, 1.28, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'wolf_crown', 'mohawk_bare'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_raider: {
            cloth: '#B8333E', leather: '#5A3A22', fur: '#7A6858', iron: '#4B535E', brass: '#D4A24C',
            wood: '#8A5B36', skin: '#EFC0A0', hair: '#9E4624', bone: '#EAE0CC', rune: '#FF9E2C', eye: '#D97B29'
        },
        frost_wolf: {
            cloth: '#2E5B88', leather: '#47362A', fur: '#C8CED6', iron: '#687584', brass: '#C7B07A',
            wood: '#73543B', skin: '#F2C7AC', hair: '#3A3E48', bone: '#EDE7DC', rune: '#00E5FF', eye: '#3AA6D9'
        },
        ash_reaver: {
            cloth: '#3A3338', leather: '#2E2520', fur: '#4D4746', iron: '#3A4048', brass: '#C48A3B',
            wood: '#5E4230', skin: '#E4B294', hair: '#262A34', bone: '#DFD5C2', rune: '#FF3B6B', eye: '#E04860'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_raider;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.222 * S,
        headRz: 0.206 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        rEye: 0.062 * 0.42 * S,
        rBuckler: 0.145 * S
    });

    const matSkin = makeMat('mat_berserker_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_berserker_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_berserker_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_berserker_fur', 'primary_surface', { color: pal.fur, roughness: 0.90, metalness: 0.0, aoBottom: 0.74 });
    const matIron = makeMat('mat_berserker_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_berserker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matWood = makeMat('mat_berserker_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matHair = makeMat('mat_berserker_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBone = makeMat('mat_berserker_bone', 'secondary_trim', { color: pal.bone, roughness: 0.52, metalness: 0.02, microKind: 'horn_bone' });
    const matRune = makeMat('mat_berserker_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const bucklerDecalMat = makeCanvasDecal('mat_buckler_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = Math.min(w, h) * 0.44;
        ctx.fillStyle = pal.wood;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 1.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.cloth;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.34, cy + Math.sin(a) * rad * 0.34);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.74, cy + Math.sin(a) * rad * 0.74);
            ctx.stroke();
        }
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_raider;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_berserker_skin) matByName.mat_berserker_skin.color.set(p.skin);
        if (matByName.mat_berserker_cloth) matByName.mat_berserker_cloth.color.set(p.cloth);
        if (matByName.mat_berserker_leather) matByName.mat_berserker_leather.color.set(p.leather);
        if (matByName.mat_berserker_fur) matByName.mat_berserker_fur.color.set(p.fur);
        if (matByName.mat_berserker_iron) matByName.mat_berserker_iron.color.set(p.iron);
        if (matByName.mat_berserker_brass) matByName.mat_berserker_brass.color.set(p.brass);
        if (matByName.mat_berserker_wood) matByName.mat_berserker_wood.color.set(p.wood);
        if (matByName.mat_berserker_hair) matByName.mat_berserker_hair.color.set(p.hair);
        if (matByName.mat_berserker_bone) matByName.mat_berserker_bone.color.set(p.bone);
        if (matByName.mat_berserker_rune) {
            matByName.mat_berserker_rune.color.set(r);
            setDayEmissive(matByName.mat_berserker_rune, r, 0.22);
            setNightEmissive(matByName.mat_berserker_rune, r, 1.45);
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
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const frontTassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.17 * S, 0.022 * S, 0.008 * S, 2, 2.5, 0.86), 0.08);
    const frontTasset = makeMesh('pelvis_tasset_front', frontTassetGeo, matLeather);
    frontTasset.position.set(0, -0.025 * S, pelvisD * 0.5 + 0.010 * S);
    frontTasset.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    const tassetTrimGeo = makeRoundedBox(0.118 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    const tassetTrim = makeMesh('pelvis_tasset_trim', tassetTrimGeo, matBrass, false);
    tassetTrim.position.set(0, -0.085 * S, pelvisD * 0.5 + 0.018 * S);
    trunk.hipsPivot.add(tassetTrim);
    tassetTrimGeo.dispose();

    const backTassetGeo = makeRoundedBox(0.16 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.90);
    const backTasset = makeMesh('pelvis_tasset_back', backTassetGeo, matFur);
    backTasset.position.set(0, -0.022 * S, -(pelvisD * 0.5 + 0.010 * S));
    backTasset.rotation.x = 0.12;
    trunk.hipsPivot.add(backTasset);
    backTassetGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, {
        openFrontDeg: 74,
        clearance: 0.014 * S,
        thickness: 0.018 * S,
        lapelFlare: 0.012 * S,
        hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_fur_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.6), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matIron);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const runeCoreGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const runeCore = makeMesh('belt_rune_core', runeCoreGeo, matRune, false);
    runeCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    runeCore.rotation.z = Math.PI * 0.25;
    trunk.torsoPivot.add(runeCore);
    runeCoreGeo.dispose();

    for (const sgn of [-1, 1]) {
        const studPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, sgn * 0.58, 0.003 * S);
        const stud = makeMesh(`belt_stud_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.014 * S, 8), matBrass, false);
        stud.position.set(studPos[0], studPos[1], studPos[2]);
        stud.rotation.x = Math.PI * 0.5;
        stud.rotation.z = -sgn * 0.58;
        trunk.torsoPivot.add(stud);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -1.25, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.086 * S, 0.072 * S, 0.014 * S, 2, 2.5);
    const pouch = makeMesh('belt_pouch_r', pouchGeo, matLeather);
    pouch.position.set(pouchPos[0], pouchPos[1] - 0.018 * S, pouchPos[2]);
    pouch.rotation.y = -0.18;
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp_r', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.026 * S, pouchPos[1] - 0.012 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.010 * S,
        strapWidth: 0.044 * S,
        strapThick: 0.014 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const chestClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.24, 0.016 * S);
    const chestClaspGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.4);
    const chestClasp = makeMesh('bandolier_clasp', chestClaspGeo, matBrass);
    chestClasp.position.set(chestClaspPos[0], chestClaspPos[1], chestClaspPos[2]);
    chestClasp.rotation.set(0, 0.24, -0.42);
    trunk.torsoPivot.add(chestClasp);
    chestClaspGeo.dispose();

    const fangPts = [
        [chestClaspPos[0] + 0.010 * S, chestClaspPos[1] - 0.018 * S, chestClaspPos[2] + 0.006 * S],
        [chestClaspPos[0] + 0.022 * S, chestClaspPos[1] - 0.048 * S, chestClaspPos[2] + 0.012 * S],
        [chestClaspPos[0] + 0.012 * S, chestClaspPos[1] - 0.078 * S, chestClaspPos[2] + 0.008 * S]
    ];
    const fangGeo = makeTaperedTube(fangPts, [0.011 * S, 0.008 * S, 0.002 * S], 10, 8);
    trunk.torsoPivot.add(makeMesh('bandolier_trophy_fang', fangGeo, matBone, false));
    fangGeo.dispose();

    const furMantlePts = [
        [-L.torsoW * 0.48, trunk.toUpperTorsoY(L.torsoH * 0.86), 0.03 * S],
        [-L.torsoW * 0.44, trunk.toUpperTorsoY(L.torsoH * 0.90), -L.torsoD * 0.44],
        [0, trunk.toUpperTorsoY(L.torsoH * 0.93), -L.torsoD * 0.56],
        [L.torsoW * 0.44, trunk.toUpperTorsoY(L.torsoH * 0.90), -L.torsoD * 0.44],
        [L.torsoW * 0.48, trunk.toUpperTorsoY(L.torsoH * 0.86), 0.03 * S]
    ];
    const furMantleGeo = makeTaperedTube(furMantlePts, [0.044 * S, 0.056 * S, 0.064 * S, 0.056 * S, 0.044 * S], 18, 10, {
        profile: 'round',
        normalHint: [0, 1, 0]
    });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('back_pelt_mantle', furMantleGeo, matFur)));
    furMantleGeo.dispose();

    const bucklerZ = -(L.torsoD * 0.5 + 0.034 * S);
    const bucklerY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const bucklerGroup = makeGroup('back_buckler_assembly');
    bucklerGroup.position.set(0, bucklerY, bucklerZ);
    trunk.upperTorsoHost.add(bucklerGroup);

    const bucklerGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rBuckler * 0.92, -0.012 * S],
        [L.rBuckler, -0.006 * S],
        [L.rBuckler, 0.008 * S],
        [L.rBuckler * 0.92, 0.014 * S],
        [0, 0.014 * S]
    ], 20);
    bucklerGeo.rotateX(Math.PI * 0.5);
    const bucklerDisc = markNamedPart(makeMesh('back_rune_buckler', bucklerGeo, matWood));
    bucklerGroup.add(bucklerDisc);
    bucklerGeo.dispose();

    const rimPts = [];
    const rimSegs = 20;
    for (let i = 0; i <= rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        rimPts.push([Math.cos(a) * (L.rBuckler + 0.004 * S), Math.sin(a) * (L.rBuckler + 0.004 * S), 0]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.012 * S, 24, 8, { closed: true });
    bucklerGroup.add(makeMesh('back_buckler_rim', rimGeo, matIron));
    rimGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.038 * S, 0.018 * S],
        [0.020 * S, 0.032 * S],
        [0, 0.036 * S]
    ], 14);
    bossGeo.rotateX(-Math.PI * 0.5);
    const bossMesh = makeMesh('back_buckler_boss', bossGeo, matIron);
    bossMesh.position.set(0, 0, -0.010 * S);
    bucklerGroup.add(bossMesh);
    bossGeo.dispose();

    mountSurfaceDecal('back_buckler_decal', bucklerDisc, bucklerDecalMat, [L.rBuckler * 1.62, L.rBuckler * 1.62], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: bucklerGroup
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rTorc = 0.072 * S;
    const torcPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = -Math.PI * 0.78 + (i / 12) * Math.PI * 1.56;
        torcPts.push([Math.sin(a) * rTorc, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), Math.cos(a) * rTorc]);
    }
    const torcGeo = makeTaperedTube(torcPts, 0.011 * S, 16, 8);
    trunk.upperTorsoHost.add(makeMesh('neck_torc', torcGeo, matBrass, false));
    torcGeo.dispose();

    const headCenter = makeGroup('head_center_mount');
    headCenter.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headCenter);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye,
            irisColor: nightMode ? runeHex : pal.eye,
            pupilShape: 'round',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });

        const browInner = evalVinylHeadPoint(L.headH, sgn * 9, 10, 0.006 * S);
        const browMid = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.009 * S);
        const browOuter = evalVinylHeadPoint(L.headH, sgn * 36, 13, 0.006 * S);
        const browGeo = makeTaperedTube([browInner, browMid, browOuter], [0.013 * S, 0.015 * S, 0.009 * S], 8, 6);
        headCenter.add(makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHair, false));
        browGeo.dispose();
    }

    const chinPt = evalVinylHeadPoint(L.headH, 0, -56, 0.012 * S);
    const beardGeo = makeRoundedBox(0.21 * S, 0.145 * S, 0.12 * S, 0.036 * S, 2, 2.3, 0.78);
    const beardMain = markNamedPart(makeMesh('beard_main', beardGeo, matHair));
    beardMain.position.set(0, L.headH * 0.46 + chinPt[1] - 0.014 * S, chinPt[2] + 0.010 * S);
    beardMain.rotation.x = 0.18;
    trunk.headPivot.add(beardMain);
    beardGeo.dispose();

    const extraFaceFeatures = [{ mesh: beardMain, partRole: 'beard' }];
    for (const sgn of [-1, 1]) {
        const bStart = evalVinylHeadPoint(L.headH, sgn * 22, -46, 0.016 * S);
        const bPts = [
            [bStart[0], L.headH * 0.46 + bStart[1], bStart[2]],
            [bStart[0] * 1.15, L.headH * 0.46 + bStart[1] - 0.068 * S, bStart[2] + 0.016 * S],
            [bStart[0] * 0.92, L.headH * 0.46 + bStart[1] - 0.132 * S, bStart[2] + 0.010 * S]
        ];
        const braidGeo = makeTaperedTube(bPts, [0.028 * S, 0.022 * S, 0.012 * S], 10, 8);
        const braidMesh = makeMesh(`beard_braid_${sgn > 0 ? 'l' : 'r'}`, braidGeo, matHair);
        trunk.headPivot.add(braidMesh);
        braidGeo.dispose();
        extraFaceFeatures.push({ mesh: braidMesh, partRole: 'beard' });

        const ringMesh = makeMesh(`beard_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.018 * S, 10), matBrass, false);
        ringMesh.position.set(bPts[1][0], bPts[1][1] - 0.022 * S, bPts[1][2] - 0.002 * S);
        trunk.headPivot.add(ringMesh);
        extraFaceFeatures.push({ mesh: ringMesh, partRole: 'beard' });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'stoic_line',
        extraFeatureMeshes: extraFaceFeatures
    });

    if (headgearStyle === 'horned_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.10,
            sideExpand: 1.08,
            backExpand: 1.08,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 18,
            faceBotElevDeg: -36,
            chinGuard: false,
            browPeak: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        headCenter.add(markNamedPart(makeMesh('helm_shell', helmGeo, matIron)));
        helmGeo.dispose();

        const browCenter = evalVinylHeadPoint(L.headH, 0, 18, 0.024 * S);
        const nasalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.082 * S, 0.018 * S, 0.005 * S, 2, 2.5, 0.78), 0.10);
        const nasalGuard = makeMesh('helm_nasal_guard', nasalGeo, matBrass);
        nasalGuard.position.set(0, browCenter[1] - 0.032 * S, browCenter[2] + 0.008 * S);
        headCenter.add(nasalGuard);
        nasalGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S),
            evalVinylHeadPoint(L.headH, 0, 65, 0.032 * S),
            evalVinylHeadPoint(L.headH, 180, 68, 0.030 * S),
            evalVinylHeadPoint(L.headH, 180, 20, 0.026 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.016 * S, 0.016 * S, 0.011 * S], 14, 8, { widthHint: [1, 0, 0] });
        headCenter.add(makeMesh('helm_crown_ridge', crestGeo, matBrass));
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 72, 34, 0.014 * S);
            const hPts = [
                hBase,
                [hBase[0] + sgn * 0.075 * S, hBase[1] + 0.035 * S, hBase[2] + 0.025 * S],
                [hBase[0] + sgn * 0.125 * S, hBase[1] + 0.115 * S, hBase[2] + 0.055 * S],
                [hBase[0] + sgn * 0.092 * S, hBase[1] + 0.195 * S, hBase[2] + 0.078 * S]
            ];
            const hornGeo = makeTaperedTube(hPts, [0.034 * S, 0.026 * S, 0.016 * S, 0.004 * S], 14, 10);
            headCenter.add(markNamedPart(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBone)));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.024 * S, 10);
            const collarMesh = makeMesh(`helm_horn_ring_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass, false);
            collarMesh.position.set(hBase[0] + sgn * 0.012 * S, hBase[1] + 0.006 * S, hBase[2] + 0.004 * S);
            collarMesh.rotation.z = -sgn * 1.12;
            headCenter.add(collarMesh);
        }
    } else if (headgearStyle === 'wolf_crown') {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        const circPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            circPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.014 * S));
        }
        const circGeo = makeTaperedTube(circPts, 0.014 * S, 20, 8, { closed: true });
        headCenter.add(markNamedPart(makeMesh('wolf_brow_circlet', circGeo, matIron)));
        circGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 28, 0.024 * S);
        const browGemGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('wolf_circlet_rune', browGemGeo, matRune, false);
        browGem.position.set(browGemPos[0], browGemPos[1], browGemPos[2]);
        browGem.rotation.z = Math.PI * 0.25;
        headCenter.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earBase = evalVinylHeadPoint(L.headH, sgn * 56, 48, 0.012 * S);
            const earPts = [
                earBase,
                [earBase[0] + sgn * 0.025 * S, earBase[1] + 0.052 * S, earBase[2] - 0.008 * S],
                [earBase[0] + sgn * 0.038 * S, earBase[1] + 0.095 * S, earBase[2] - 0.016 * S]
            ];
            const earGeo = makeTaperedTube(earPts, [0.028 * S, 0.018 * S, 0.005 * S], 8, 8);
            headCenter.add(makeMesh(`wolf_ear_tuft_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFur));
            earGeo.dispose();
        }
    } else {
        const hairBare = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hairBare.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairBare.group);

        const paintPos = evalVinylHeadPoint(L.headH, 0, 26, 0.006 * S);
        const paintGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const paintRune = makeMesh('forehead_war_rune', paintGeo, matRune, false);
        paintRune.position.set(paintPos[0], paintPos[1], paintPos[2]);
        paintRune.rotation.z = Math.PI * 0.25;
        headCenter.add(paintRune);
        paintGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.064 * S,
            rJoint: 0.054 * S,
            rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armbandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.36,
            yEndFrac: 0.62,
            clearance: 0.013 * S,
            flareTop: 0.005 * S,
            flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_armband_${side}`, armbandGeo, matBrass));
        armbandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.14,
            yEndFrac: 0.84,
            clearance: 0.014 * S,
            flareTop: 0.010 * S,
            flareBot: 0.007 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bracerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.046 * S, 0.006 * S, 2, 2.5), 0.10);
        const bracerPlate = makeMesh(`bracer_plate_${side}`, bracerPlateGeo, matIron);
        bracerPlate.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bracerPlate);
        bracerPlateGeo.dispose();

        const bracerRuneGeo = makeRoundedBox(0.010 * S, 0.024 * S, 0.018 * S, 0.003 * S, 2, 2.4);
        const bracerRune = makeMesh(`bracer_rune_${side}`, bracerRuneGeo, matRune, false);
        bracerRune.position.set(sgn * 0.066 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(bracerRune);
        bracerRuneGeo.dispose();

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

        const hasIronPauldron = (pauldronsTier === 2 && side === 'l') || pauldronsTier >= 3;
        if (hasIronPauldron) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.138 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.148 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeOffsets = pauldronsTier >= 3 ? [-0.036 * S, 0, 0.036 * S] : [-0.024 * S, 0.024 * S];
            for (let idx = 0; idx < spikeOffsets.length; idx++) {
                const zOff = spikeOffsets[idx];
                const spikeGeo = makeLatheProfile([
                    [0, 0],
                    [0.016 * S, 0],
                    [0.010 * S, 0.028 * S],
                    [0, 0.054 * S]
                ], 8);
                const spike = makeMesh(`pauldron_spike_${side}_${idx}`, spikeGeo, matBrass);
                spike.position.set(sgn * (pW * 0.44), 0.042 * S, zOff);
                spike.rotation.z = -sgn * 0.62;
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        } else if (side === 'l' || pauldronsTier === 2) {
            const padGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.115 * S, 0.028 * S, 2, 2.3);
            const padMesh = makeMesh(`shoulder_fur_pad_${side}`, padGeo, matFur);
            padMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.028 * S), 0);
            padMesh.rotation.z = -sgn * 0.32;
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.074 * S,
            rJoint: 0.060 * S,
            rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * limScale), Math.round(36 * limScale)], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.026 * S, 0.012 * S, 2, 2.5), 0.10);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -0.010 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const furCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.24,
            yEndFrac: 0.48,
            clearance: 0.018 * S,
            flareTop: 0.016 * S,
            flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, furCuffGeo, matFur));
        furCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matIron,
            hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + 0.052 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0.22], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_berserker_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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