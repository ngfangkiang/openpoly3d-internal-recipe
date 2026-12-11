// Asset: lizard_warrior_creature | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi
// Features: Scaled torso, feral tusked jaw, articulated skinned tail, dorsal osteoderms, asymmetric war gear

export const meta = {
    id: 'lizard_warrior_creature',
    name: 'Lizard Warrior Creature',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_tail'],
    sceneTags: ['character', 'lizard', 'warrior', 'monster', 'beastkin', 'orc', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jungle_jade', options: ['jungle_jade', 'obsidian_drake', 'sandstone_viper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.14, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'crest_frill', options: ['crest_frill', 'bone_helm', 'war_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Jade Warrior', values: { colorway: 'jungle_jade', accentColor: '', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'crest_frill', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Viper Scout', values: { colorway: 'sandstone_viper', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'crest_frill', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Warlord', values: { colorway: 'obsidian_drake', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'bone_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Drake Champion', values: { colorway: 'obsidian_drake', accentColor: '#00E5FF', buildWidth: 1.14, pauldronsTier: 2, headgearStyle: 'war_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sun Crown Berserker', values: { colorway: 'sandstone_viper', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'war_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_macuahuitl_blade', 'reptilian_buckler_shield', 'swamp_totem_brazier', 'mesoamerican_temple_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jungle_jade', 'obsidian_drake', 'sandstone_viper'], 'jungle_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.14);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['crest_frill', 'bone_helm', 'war_crown'], 'crest_frill');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        jungle_jade: { scales: '#3B8C5A', belly: '#B8D48C', cloth: '#C93B4B', leather: '#5A3A22', bronze: '#D4A24C', bone: '#EAE0C8', iron: '#3A414A', gem: '#00E5FF', iris: '#FF9E2C' },
        obsidian_drake: { scales: '#36414F', belly: '#7B8794', cloth: '#9E2A3B', leather: '#3B2820', bronze: '#C48E44', bone: '#DDD5C4', iron: '#2A3038', gem: '#FF3B6B', iris: '#FF9E2C' },
        sandstone_viper: { scales: '#B87A42', belly: '#E6CFA0', cloth: '#2F6FD6', leather: '#5E3B24', bronze: '#DFB054', bone: '#EFE7D4', iron: '#3F444E', gem: '#FF9E2C', iris: '#3FB950' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.jungle_jade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.205 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.68 * S
    });

    const matScales = makeMat('mat_lizard_scales', 'organic_skin', { color: pal.scales, roughness: 0.44, metalness: 0.04, microKind: 'scales', aoBottom: 0.76 });
    const matBelly = makeMat('mat_lizard_belly', 'primary_surface', { color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_lizard_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_lizard_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_lizard_bone', 'stone_mineral', { color: pal.bone, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone' });
    const matBronze = makeMat('mat_lizard_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_lizard_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matGem = makeMat('mat_lizard_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('mat_lizard_chest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.moveTo(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * h * 0.16);
            ctx.lineTo(cx + Math.cos(a) * w * 0.35, cy + Math.sin(a) * h * 0.35);
        }
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, nightEmissive: gemHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jungle_jade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_lizard_scales) matByName.mat_lizard_scales.color.set(p.scales);
        if (matByName.mat_lizard_belly) matByName.mat_lizard_belly.color.set(p.belly);
        if (matByName.mat_lizard_cloth) matByName.mat_lizard_cloth.color.set(p.cloth);
        if (matByName.mat_lizard_leather) matByName.mat_lizard_leather.color.set(p.leather);
        if (matByName.mat_lizard_bronze) matByName.mat_lizard_bronze.color.set(p.bronze);
        if (matByName.mat_lizard_bone) matByName.mat_lizard_bone.color.set(p.bone);
        if (matByName.mat_lizard_iron) matByName.mat_lizard_iron.color.set(p.iron);
        if (matByName.mat_lizard_gem) {
            matByName.mat_lizard_gem.color.set(g);
            setDayEmissive(matByName.mat_lizard_gem, g, 0.28);
            setNightEmissive(matByName.mat_lizard_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matScales);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('lizard_torso', torsoSpec.makeTorsoGeo(), matScales));
    trunk.torsoPivot.add(torsoMesh);

    const bellyPlateGeo = makeCurvedPatch(L.torsoW * 0.52, L.torsoH * 0.66, 0.018 * S, 1.8 / Math.max(0.08, L.torsoW * 0.52), 0.6 / Math.max(0.1, L.torsoH * 0.66), { oval: 0.45 });
    const bellyFrontPt = torsoSpec.evalSurfaceAt(L.torsoH * 0.44, 0, 0.002 * S);
    const bellyPlate = makeMesh('lizard_belly_scutes', bellyPlateGeo, matBelly);
    bellyPlate.position.set(0, L.torsoH * 0.44, bellyFrontPt[2]);
    trunk.torsoPivot.add(bellyPlate);
    bellyPlateGeo.dispose();

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S });
    const chestArmor = markNamedPart(makeMesh('warrior_chest_cuirass', chestArmorGeo, matBronze));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const chestMedallionPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const chestMedallionGeo = makeLatheProfile([[0, -0.008 * S], [0.056 * S, -0.008 * S], [0.058 * S, 0.004 * S], [0.050 * S, 0.012 * S], [0, 0.012 * S]], 16);
    const chestMedallion = makeMesh('chest_sun_medallion', chestMedallionGeo, matBronze);
    chestMedallion.rotation.x = Math.PI * 0.5;
    chestMedallion.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), chestMedallionPt[2]);
    trunk.upperTorsoHost.add(chestMedallion);
    chestMedallionGeo.dispose();
    mountSurfaceDecal('chest_emblem_decal', chestMedallion, matChestDecal, [0.088 * S, 0.088 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warrior_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePt = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBronze);
    buckleFrame.position.set(bucklePt[0], bucklePt[1], bucklePt[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePt[0], bucklePt[1], bucklePt[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const frontLoinGeo = makeSubdividedSheet(0.14 * S, 0.25 * S, 0.014 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.025 * S, wrapCurvX: -0.9, centered: false });
    const frontLoin = makeMesh('warrior_loincloth_front', frontLoinGeo, matCloth);
    frontLoin.position.set(0, 0.045 * S, hipSlice.rz + 0.022 * S);
    trunk.hipsPivot.add(frontLoin);
    frontLoinGeo.dispose();

    const backLoinGeo = makeSubdividedSheet(0.16 * S, 0.22 * S, 0.014 * S, { segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: -0.04 * S, wrapCurvX: 0.8, centered: false });
    const backLoin = bindAutoSkinByAxis('warrior_loincloth_rear', backLoinGeo, matCloth, { boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot });
    backLoin.group.position.set(0, 0.045 * S, -(hipSlice.rz + 0.018 * S));
    backLoinGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, { mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.011 * S, inBackMountSpace: false });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_war_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.16;
        const fangY = L.torsoH * (0.78 - i * 0.12);
        const fangAng = 0.34 - i * 0.36;
        const fangPt = torsoSpec.evalOuterSurfaceAt(fangY, fangAng, 0.012 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0.005 * S, -0.026 * S, 0.010 * S], [0.008 * S, -0.048 * S, 0.005 * S]], [0.009 * S, 0.006 * S, 0.0015 * S], 6, 7);
        const fang = makeMesh(`trophy_fang_${i + 1}`, fangGeo, matBone);
        fang.position.set(fangPt[0], fangPt[1], fangPt[2]);
        fang.rotation.z = -0.25 + u * 0.2;
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    const hipPouchPt = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.5, 0.006 * S);
    const hipPouchGeo = makeRoundedBox(0.056 * S, 0.086 * S, 0.082 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('asymmetric_hip_pouch_r', hipPouchGeo, matLeather));
    hipPouch.position.set(hipPouchPt[0] - 0.016 * S, hipPouchPt[1] - 0.01 * S, hipPouchPt[2]);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const yBack = L.torsoH * (0.28 + i * 0.19);
        const backPt = torsoSpec.evalOuterSurfaceAt(yBack, Math.PI, -0.008 * S);
        const spineLen = (0.058 + (i % 2) * 0.016) * S;
        const spineGeo = makeTaperedTube([[0, 0, 0], [0, 0.010 * S, -spineLen * 0.55], [0, 0.018 * S, -spineLen]], [0.016 * S, 0.010 * S, 0.002 * S], 6, 7, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const spine = makeMesh(`dorsal_back_spine_${i + 1}`, spineGeo, matBone);
        spine.position.set(0, trunk.toUpperTorsoY(yBack), backPt[2]);
        trunk.upperTorsoHost.add(spine);
        spineGeo.dispose();
    }

    const backPlatePt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.65, Math.PI, 0.004 * S);
    const backRingGeo = makeLatheProfile([[0, -0.008 * S], [0.068 * S, -0.008 * S], [0.072 * S, 0.006 * S], [0.056 * S, 0.014 * S], [0, 0.014 * S]], 14);
    const backRing = makeMesh('back_harness_plate', backRingGeo, matBronze);
    backRing.rotation.x = -Math.PI * 0.5;
    backRing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.65), backPlatePt[2]);
    trunk.upperTorsoHost.add(backRing);
    backRingGeo.dispose();

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.035 * S, -(hipSlice.rz * 0.84)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-20, 28], y: [-40, 40] }
    });
    const tailPts = [
        [0, 0, 0.04 * S],
        [0, -0.03 * S, -L.tailLen * 0.22],
        [0.03 * S, -0.07 * S, -L.tailLen * 0.50],
        [-0.02 * S, -0.04 * S, -L.tailLen * 0.78],
        [-0.04 * S, 0.02 * S, -L.tailLen]
    ];
    const tailRadii = [0.078 * S, 0.066 * S, 0.048 * S, 0.030 * S, 0.012 * S];
    const tailRig = makeSkinnedTube('lizard_tail', tailPts, tailRadii, matScales, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 18, radialSeg: 10, normalHint: [0, 1, 0]
    });
    markNamedPart(tailRig.mesh);
    tailRig.bones.forEach((b, idx) => {
        registerJoint(b, { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 22], y: [-30, 30] } });
        const rSpine = (0.016 - idx * 0.0028) * S;
        const hSpine = (0.056 - idx * 0.009) * S;
        const tsGeo = makeTaperedTube([[0, -0.006 * S, 0], [0, hSpine * 0.55, -0.012 * S], [0, hSpine, -0.028 * S]], [rSpine, rSpine * 0.65, 0.002 * S], 5, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const ts = makeMesh(`tail_spine_${idx + 1}`, tsGeo, matBone);
        ts.position.set(0, (0.052 - idx * 0.011) * S, -0.03 * S);
        b.add(ts);
        tsGeo.dispose();
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 12), matScales);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.016 * S], [0.082 * S, 0.034 * S], [0.062 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const neckCollar = makeMesh('warrior_neck_torc', neckCollarGeo, matBronze);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('lizard_head', makeVinylHead(L.headH, 20), matScales));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.scales, skinMat: matScales
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -3, normalOffset: -rEye * 0.22 });
        const browPt = evalVinylHeadPoint(L.headH, sgn * 24, 14, -0.004 * S);
        const browGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.032 * S, 0.014 * S, -0.014 * S], [sgn * 0.056 * S, 0.008 * S, -0.038 * S]], [0.014 * S, 0.011 * S, 0.004 * S], 6, 7);
        const browRidge = makeMesh(`reptile_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matScales);
        browRidge.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browRidge);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matScales, lip: matBelly, nose: matScales, teeth: matBone },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );

    if (headgearStyle === 'crest_frill') {
        const crestAngles = [
            { az: 0, el: 58, len: 0.065 * S },
            { az: 0, el: 78, len: 0.088 * S },
            { az: 180, el: 76, len: 0.095 * S },
            { az: 180, el: 52, len: 0.082 * S },
            { az: 180, el: 28, len: 0.068 * S },
            { az: 180, el: 6, len: 0.052 * S }
        ];
        crestAngles.forEach((c, idx) => {
            const pt = evalVinylHeadPoint(L.headH, c.az, c.el, -0.008 * S);
            const finGeo = makeTaperedTube([[0, 0, 0], [0, c.len * 0.55, -c.len * 0.35], [0, c.len * 0.82, -c.len * 0.85]], [0.018 * S, 0.012 * S, 0.0025 * S], 6, 7, { profile: 'blade_lock', widthHint: [1, 0, 0] });
            const fin = makeMesh(`head_dorsal_crest_${idx + 1}`, finGeo, idx % 2 === 0 ? matCloth : matBone);
            fin.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(fin);
            finGeo.dispose();
        });
        for (const sgn of [-1, 1]) {
            const p0 = evalVinylHeadPoint(L.headH, sgn * 76, 18, -0.008 * S);
            const frillGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.055 * S, 0.025 * S, -0.055 * S], [sgn * 0.082 * S, 0.052 * S, -0.115 * S]], [0.022 * S, 0.014 * S, 0.003 * S], 8, 8);
            const frill = markNamedPart(makeMesh(`cheek_horn_frill_${sgn > 0 ? 'l' : 'r'}`, frillGeo, matBone));
            frill.position.set(p0[0], L.headH * 0.46 + p0[1], p0[2]);
            trunk.headPivot.add(frill);
            frillGeo.dispose();
        }
    } else if (headgearStyle === 'bone_helm') {
        const helmCfg = { style: 'combat_helm', crownRidge: 0.022 * S, browPeak: 0.018 * S, faceOpenHalfWDeg: 56, cheekDropDeg: 20 };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('warrior_bone_helm', helmGeo, matBone));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 38, 0.024 * S);
        const browGemGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPt[0], L.headH * 0.46 + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hPt = evalVinylHeadPoint(L.headH, sgn * 74, 42, 0.012 * S);
            const hornGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.075 * S, 0.045 * S, -0.025 * S], [sgn * 0.115 * S, 0.115 * S, 0.015 * S]], [0.026 * S, 0.016 * S, 0.003 * S], 10, 8);
            const horn = makeMesh(`helm_war_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBronze);
            horn.position.set(hPt[0], L.headH * 0.46 + hPt[1], hPt[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();
        }
    } else {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.06, 0], [L.headRx * 1.12, 0.055 * S], [L.headRx * 1.02, 0.062 * S], [0, 0.062 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('sun_war_crown', crownBandGeo, matBronze));
        crownBand.position.set(0, L.headH * 0.72, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', trunk.headPivot, [0, L.headH * 0.80, L.headRz * 1.04], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 0, bobAmpMeters: 0.004 * S, bobHz: 1.2 }
        });
        const crownGemGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.4);
        corePivot.add(makeMesh('crown_core_gem', crownGemGeo, matGem, false));
        crownGemGeo.dispose();

        for (let i = -2; i <= 2; i++) {
            const ang = i * 0.42;
            const rayLen = (0.11 - Math.abs(i) * 0.016) * S;
            const rayGeo = makeTaperedTube([[0, 0, 0], [0, rayLen * 0.55, -0.012 * S], [0, rayLen, -0.028 * S]], [0.016 * S, 0.011 * S, 0.003 * S], 6, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
            const ray = makeMesh(`crown_sun_plume_${i + 3}`, rayGeo, i === 0 ? matBronze : matCloth);
            ray.position.set(Math.sin(ang) * L.headRx * 0.96, L.headH * 0.78, Math.cos(ang) * L.headRz * 0.90);
            ray.rotation.z = -ang * 0.65;
            trunk.headPivot.add(ray);
            rayGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScales, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.45, yEndFrac: 0.78, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, bicepBandGeo, matBronze));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`war_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        if (side === 'r') {
            for (let k = 0; k < 2; k++) {
                const spGeo = makeTaperedTube([[0, 0, 0], [-0.022 * S, 0.006 * S, -0.016 * S], [-0.044 * S, 0.012 * S, -0.028 * S]], [0.010 * S, 0.006 * S, 0.0018 * S], 5, 6);
                const sp = makeMesh(`bracer_spike_r_${k + 1}`, spGeo, matBone);
                sp.position.set(-0.046 * S, -L.lowerArmLen * (0.36 + k * 0.24), -0.010 * S);
                arm.lowerAttachFrame.add(sp);
                spGeo.dispose();
            }
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matScales, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBronze));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const spikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.035 * S, 0.048 * S, 0], [sgn * 0.068 * S, 0.095 * S, -0.012 * S]], [0.016 * S, 0.010 * S, 0.002 * S], 6, 7);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone);
                spike.position.set(sgn * (pW * 0.42), 0.032 * S, 0);
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matScales, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matBronze));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBronze }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.54)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0.25, 0, 0.15], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0.02 * S, L.headRz * 0.95], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({ name: 'col_lizard_tail', type: 'capsule', parentNode: tailPivot, center: [0, -0.03 * S, -L.tailLen * 0.45], radius: 0.075 * S, height: L.tailLen * 0.85, axis: 'z', layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}