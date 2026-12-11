// Asset: dragonborn_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dragonborn Berserker with Asymmetric Horn Guard (Vinyl Chibi · Hybrid Skinned Biped)
// Rig: biped_humanoid (11-Joint Trunk + Jaw, Asymmetric Pauldrons, Skinned Tail)

export const meta = {
    id: 'dragonborn_berserker',
    name: 'Dragonborn Berserker with Asymmetric Horn Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dragonborn', 'berserker', 'orc', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_scale', options: ['crimson_scale', 'obsidian_ash', 'jade_wyrm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hornGuardStyle: { type: 'select', group: 'structure', default: 'asymmetric_guard', options: ['asymmetric_guard', 'twin_curved', 'war_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Berserker', values: { colorway: 'crimson_scale', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, hornGuardStyle: 'asymmetric_guard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Skirmisher', values: { colorway: 'crimson_scale', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, hornGuardStyle: 'twin_curved', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Juggernaut', values: { colorway: 'obsidian_ash', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, hornGuardStyle: 'asymmetric_guard', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Ember Rage', values: { colorway: 'obsidian_ash', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, hornGuardStyle: 'war_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Wyrmguard', values: { colorway: 'jade_wyrm', accentColor: '#00E5FF', buildWidth: 1.18, pauldronsTier: 2, hornGuardStyle: 'war_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_war_greataxe', 'spiked_warhorn_shield', 'draconic_totem_brazier', 'volcanic_forge_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight, makeVinylHead,
        makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, evalVinylHeadPoint,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_scale', 'obsidian_ash', 'jade_wyrm'], 'crimson_scale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hornGuardStyle = pick(options.hornGuardStyle, ['asymmetric_guard', 'twin_curved', 'war_crest'], 'asymmetric_guard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hornGuardStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_scale: { scale: '#A83232', belly: '#D8A878', horn: '#E4D6BE', leather: '#5A3A22', cloth: '#7A242B', iron: '#3A414A', brass: '#D4A24C', ember: '#FF9E2C' },
        obsidian_ash: { scale: '#3A3E48', belly: '#7E7872', horn: '#CFC6B4', leather: '#3F2A1E', cloth: '#52262C', iron: '#2A3038', brass: '#C89B4B', ember: '#FF5A2C' },
        jade_wyrm: { scale: '#2E6F56', belly: '#B8C496', horn: '#EAE0CC', leather: '#4B3624', cloth: '#254C4A', iron: '#3C464F', brass: '#D8B054', ember: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_scale;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.41 * S, headRx: 0.215 * S, headRz: 0.20 * S, rEye: 0.064 * 0.41 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        rHornBase: 0.036 * S, tailLen: 0.56 * S
    });

    const matScale = makeMat('mat_char_scale', 'organic_skin', { color: pal.scale, roughness: 0.48, metalness: 0.04, microKind: 'scales' });
    const matBelly = makeMat('mat_char_belly', 'secondary_trim', { color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matHorn = makeMat('mat_char_horn', 'stone_mineral', { color: pal.horn, roughness: 0.64, metalness: 0.02, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_char_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_char_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matEmber = makeMat('mat_char_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28, nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matClanSigil = makeCanvasDecal('mat_clan_sigil', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.64, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.36, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.horn;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.34);
        ctx.quadraticCurveTo(w * 0.36, h * 0.58, w * 0.28, h * 0.70);
        ctx.moveTo(w * 0.72, h * 0.34);
        ctx.quadraticCurveTo(w * 0.64, h * 0.58, w * 0.72, h * 0.70);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25, nightEmissive: emberHex, nightEmissiveIntensity: 0.75, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_scale;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_char_scale) matByName.mat_char_scale.color.set(p.scale);
        if (matByName.mat_char_belly) matByName.mat_char_belly.color.set(p.belly);
        if (matByName.mat_char_horn) matByName.mat_char_horn.color.set(p.horn);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_cloth) matByName.mat_char_cloth.color.set(p.cloth);
        if (matByName.mat_char_iron) matByName.mat_char_iron.color.set(p.iron);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_ember) {
            matByName.mat_char_ember.color.set(eHex);
            setDayEmissive(matByName.mat_char_ember, eHex, 0.28);
            setNightEmissive(matByName.mat_char_ember, eHex, 1.45);
        }
        if (matByName.mat_clan_sigil) setNightEmissive(matByName.mat_clan_sigil, eHex, 0.75);
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matScale));
    trunk.torsoPivot.add(torsoMesh);

    for (let i = 0; i < 3; i++) {
        const yPlate = (0.18 + i * 0.075) * S;
        const pSurf = torsoSpec.evalSurfaceAt(yPlate, 0, 0.004 * S);
        const wPlate = (0.135 - i * 0.008) * S * buildWidth;
        const bGeo = makeRoundedBox(wPlate, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5, 0.94);
        const bPlate = makeMesh(`belly_scute_${i}`, bGeo, matBelly);
        bPlate.position.set(pSurf[0], pSurf[1], pSurf[2] - 0.004 * S);
        trunk.torsoPivot.add(bPlate);
        bGeo.dispose();
    }

    const kiltGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, 0.19 * S, { clearance: 0.014 * S, thickness: 0.014 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_kilt', kiltGeo, matCloth)));
    kiltGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.016 * S, openFrontDeg: 105 });
    const harnessMesh = markNamedPart(makeMesh('char_shoulder_harness', harnessGeo, matLeather));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0],
        [-L.torsoW * 0.42, 0.13 * S, 0],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.058 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rMedallion = 0.044 * S;
    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.24, 0.018 * S);
    const medGeo = makeLatheProfile([[0, 0], [rMedallion, 0], [rMedallion, 0.012 * S], [rMedallion * 0.86, 0.016 * S], [0, 0.016 * S]], 16);
    const medMesh = markNamedPart(makeMesh('chest_clan_medallion', medGeo, matIron));
    medMesh.rotation.set(Math.PI * 0.5, 0, -0.22);
    medMesh.position.set(medPos[0], medPos[1], medPos[2]);
    trunk.torsoPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('decal_clan_sigil', medMesh, matClanSigil, [rMedallion * 1.56, rMedallion * 1.56], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.006 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckleMesh = markNamedPart(makeMesh('char_belt_buckle', buckleGeo, matIron));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.5);
    const buckleGem = makeMesh('belt_ember_core', buckleGemGeo, matEmber, false);
    buckleGem.rotation.z = Math.PI * 0.25;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tassetPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.010 * S);
    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.13 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.9 / Math.max(0.05, 0.13 * S), { oval: 0.55 }), 0.12);
    const tassetMesh = markNamedPart(makeMesh('hip_tasset_l', tassetGeo, matIron));
    tassetMesh.rotation.set(0, Math.PI * 0.48, -0.14);
    tassetMesh.position.set(tassetPos[0], tassetPos[1] - 0.03 * S, tassetPos[2]);
    trunk.torsoPivot.add(tassetMesh);
    tassetGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.46, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.084 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.015 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.008 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.024 * S, 0.010 * S, 2, 2.4, 0.88), 0.12);
    const backPlate = markNamedPart(makeMesh('back_spine_guard', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const backCoreGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const backCore = makeMesh('back_ember_rune', backCoreGeo, matEmber, false);
    backCore.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.011 * S);
    trunk.upperTorsoHost.add(backCore);
    backCoreGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const sy = L.torsoH * (0.28 + i * 0.14);
        const sp = torsoSpec.evalOuterSurfaceAt(sy, Math.PI, 0.004 * S);
        const ridgeGeo = makeTaperedTube([[0, 0, 0.01 * S], [0, 0.012 * S, -0.032 * S], [0, 0.004 * S, -0.056 * S]], [0.020 * S, 0.013 * S, 0.003 * S], 6, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const ridge = makeMesh(`dorsal_spine_${i}`, ridgeGeo, matHorn);
        ridge.position.set(0, trunk.toUpperTorsoY(sy), sp[2]);
        trunk.upperTorsoHost.add(ridge);
        ridgeGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.068 * S, 0.115 * S, 12), matScale);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matScale));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: emberHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.scale, skinMat: matScale
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const browP = evalVinylHeadPoint(L.headH, sgn * 23, 14, 0.006 * S);
        const browGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.032 * S, 0.007 * S, 2, 2.3);
        const browMesh = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matScale);
        browMesh.position.set(browP[0], L.headH * 0.46 + browP[1], browP[2]);
        browMesh.rotation.set(0.18, sgn * 0.34, -sgn * 0.24);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const finBase = evalVinylHeadPoint(L.headH, sgn * 86, -6, -0.012 * S);
        const finPts = [
            finBase,
            [finBase[0] + sgn * 0.048 * S, finBase[1] - 0.008 * S, finBase[2] - 0.042 * S],
            [finBase[0] + sgn * 0.072 * S, finBase[1] - 0.016 * S, finBase[2] - 0.095 * S]
        ];
        const finGeo = makeTaperedTube(finPts, [0.022 * S, 0.015 * S, 0.003 * S], 8, 6, { profile: 'blade_lock', widthHint: [0, 1, 0] });
        const finMesh = makeMesh(`cheek_frill_${sgn > 0 ? 'l' : 'r'}`, finGeo, matBelly);
        finMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matScale, nose: matBelly, lip: matBelly, teeth: matHorn },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' }
    );
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, L.headRz * 0.92], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    for (let i = 0; i < 3; i++) {
        const el = 64 - i * 22;
        const pCrest = evalVinylHeadPoint(L.headH, 180, el, -0.012 * S);
        const crestPts = [
            pCrest,
            [0, pCrest[1] + 0.018 * S, pCrest[2] - 0.048 * S],
            [0, pCrest[1] + 0.008 * S, pCrest[2] - 0.088 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.024 * S, 0.015 * S, 0.004 * S], 8, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const crestMesh = makeMesh(`head_crest_spike_${i}`, crestGeo, matHorn);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    }

    const hornRootL = evalVinylHeadPoint(L.headH, 46, 46, -0.016 * S);
    const hornPtsL = [
        hornRootL,
        [hornRootL[0] + 0.075 * S, hornRootL[1] + 0.055 * S, hornRootL[2] - 0.045 * S],
        [hornRootL[0] + 0.145 * S, hornRootL[1] + 0.135 * S, hornRootL[2] - 0.115 * S],
        [hornRootL[0] + 0.125 * S, hornRootL[1] + 0.225 * S, hornRootL[2] - 0.135 * S]
    ];
    const hornGeoL = makeTaperedTube(hornPtsL, [L.rHornBase, L.rHornBase * 0.80, L.rHornBase * 0.50, 0.006 * S], 14, 10);
    const hornL = markNamedPart(makeMesh('dragon_horn_l', hornGeoL, matHorn));
    hornL.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hornL);
    hornGeoL.dispose();

    const hornRootR = evalVinylHeadPoint(L.headH, -46, 46, -0.016 * S);
    const isBrokenRight = hornGuardStyle === 'asymmetric_guard';
    const hornPtsR = isBrokenRight
        ? [
            hornRootR,
            [hornRootR[0] - 0.068 * S, hornRootR[1] + 0.045 * S, hornRootR[2] - 0.038 * S],
            [hornRootR[0] - 0.105 * S, hornRootR[1] + 0.088 * S, hornRootR[2] - 0.072 * S]
        ]
        : [
            hornRootR,
            [hornRootR[0] - 0.075 * S, hornRootR[1] + 0.055 * S, hornRootR[2] - 0.045 * S],
            [hornRootR[0] - 0.145 * S, hornRootR[1] + 0.135 * S, hornRootR[2] - 0.115 * S],
            [hornRootR[0] - 0.125 * S, hornRootR[1] + 0.225 * S, hornRootR[2] - 0.135 * S]
        ];
    const hornRadiiR = isBrokenRight
        ? [L.rHornBase, L.rHornBase * 0.78, L.rHornBase * 0.58]
        : [L.rHornBase, L.rHornBase * 0.80, L.rHornBase * 0.50, 0.006 * S];
    const hornGeoR = makeTaperedTube(hornPtsR, hornRadiiR, 12, 10);
    const hornR = markNamedPart(makeMesh('dragon_horn_r', hornGeoR, matHorn));
    hornR.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hornR);
    hornGeoR.dispose();

    if (hornGuardStyle === 'asymmetric_guard' || hornGuardStyle === 'war_crest') {
        const guardPts = [hornPtsL[0], hornPtsL[1], [
            (hornPtsL[1][0] + hornPtsL[2][0]) * 0.5,
            (hornPtsL[1][1] + hornPtsL[2][1]) * 0.5,
            (hornPtsL[1][2] + hornPtsL[2][2]) * 0.5
        ]];
        const guardGeo = makeTaperedTube(guardPts, [L.rHornBase + 0.011 * S, L.rHornBase * 0.88 + 0.010 * S, L.rHornBase * 0.72 + 0.008 * S], 10, 10);
        const guardMesh = markNamedPart(makeMesh('horn_guard_sheath_l', guardGeo, matIron));
        guardMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(guardMesh);
        guardGeo.dispose();

        const bandGeoL = makeTaperedTube([hornPtsL[1], guardPts[2]], [L.rHornBase * 0.94 + 0.012 * S, L.rHornBase * 0.82 + 0.011 * S], 6, 10);
        const bandMeshL = makeMesh('horn_guard_band_l', bandGeoL, matBrass);
        bandMeshL.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMeshL);
        bandGeoL.dispose();

        const flangePos = evalVinylHeadPoint(L.headH, 52, 26, 0.010 * S);
        const flangeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.105 * S, 0.016 * S, 2.4 / Math.max(0.04, 0.088 * S), 1.4 / Math.max(0.04, 0.105 * S), { oval: 0.65 }), 0.12);
        const flangeMesh = markNamedPart(makeMesh('asymmetric_horn_cheek_guard', flangeGeo, matIron));
        flangeMesh.position.set(flangePos[0], L.headH * 0.46 + flangePos[1], flangePos[2]);
        flangeMesh.rotation.set(-0.22, 0.85, -0.18);
        trunk.headPivot.add(flangeMesh);
        flangeGeo.dispose();

        const runeStudGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const runeStud = makeMesh('horn_guard_ember_stud', runeStudGeo, matEmber, false);
        runeStud.position.set(flangePos[0] + 0.010 * S, L.headH * 0.46 + flangePos[1] + 0.005 * S, flangePos[2] + 0.008 * S);
        runeStud.rotation.set(0, 0.85, Math.PI * 0.25);
        trunk.headPivot.add(runeStud);
        runeStudGeo.dispose();
    }

    if (isBrokenRight) {
        const capGeo = makeTaperedTube([hornPtsR[1], hornPtsR[2]], [L.rHornBase * 0.84 + 0.008 * S, L.rHornBase * 0.64 + 0.009 * S], 6, 10);
        const capMesh = makeMesh('broken_horn_cap_r', capGeo, matBrass);
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();
    } else {
        for (const [idx, pts] of [hornPtsL, hornPtsR].entries()) {
            const cGeo = makeTaperedTube([pts[0], pts[1]], [L.rHornBase + 0.008 * S, L.rHornBase * 0.86 + 0.007 * S], 6, 10);
            const cMesh = makeMesh(`horn_collar_${idx === 0 ? 'l' : 'r'}`, cGeo, matBrass);
            cMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(cMesh);
            cGeo.dispose();
        }
    }

    if (hornGuardStyle === 'war_crest') {
        const browCrownP = evalVinylHeadPoint(L.headH, 0, 56, 0.012 * S);
        const crownGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.075 * S, 0.018 * S, 2.0 / Math.max(0.05, 0.16 * S), 1.2 / Math.max(0.05, 0.075 * S), { oval: 0.6 }), 0.12);
        const crownMesh = markNamedPart(makeMesh('war_crest_brow_plate', crownGeo, matIron));
        crownMesh.position.set(0, L.headH * 0.46 + browCrownP[1], browCrownP[2]);
        crownMesh.rotation.set(-0.55, 0, 0);
        trunk.headPivot.add(crownMesh);
        crownGeo.dispose();

        const crownGemGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const crownGem = makeMesh('war_crest_gem', crownGemGeo, matEmber, false);
        crownGem.position.set(0, L.headH * 0.46 + browCrownP[1] + 0.006 * S, browCrownP[2] + 0.010 * S);
        crownGem.rotation.set(-0.55, 0, 0);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    }

    const rStud = 0.010 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matScale, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerMat = side === 'l' ? matIron : matLeather;
        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, bracerMat)));
        bracerGeo.dispose();

        for (let b = 0; b < 2; b++) {
            const studGeo = new THREE.CylinderGeometry(rStud, rStud * 1.15, 0.012 * S, 8);
            const stud = makeMesh(`bracer_stud_${side}_${b}`, studGeo, matBrass);
            stud.rotation.z = Math.PI * 0.5;
            stud.position.set(sgn * (0.056 * S), -(0.06 + b * 0.07) * S, 0.015 * S);
            arm.lowerAttachFrame.add(stud);
            studGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matScale, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    if (pauldronsTier === 1) {
        const padGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.11 * S), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.72 });
        const padMesh = makeMesh('shoulder_strap_pad_l', padGeo, matLeather);
        padMesh.rotation.set(-Math.PI * 0.5, 0, -0.45);
        padMesh.position.set(L.shoulderHalfW + 0.015 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
        trunk.upperTorsoHost.add(padMesh);
        padGeo.dispose();
    } else {
        const pPivotL = mountPivotAtLocal('pauldron_l_pivot', trunk.upperTorsoHost, [L.shoulderHalfW - 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
            role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 42] }
        });
        const pWL = 0.145 * S * (0.92 + pauldronsTier * 0.08);
        const pGeoL = bakeConvexEdgeHighlight(makeCurvedPatch(pWL, 0.155 * S, 0.024 * S, 2.6 / Math.max(0.05, pWL), 1.4 / Math.max(0.05, 0.155 * S), { oval: 0.72 }), 0.14);
        const pMeshL = markNamedPart(makeMesh('pauldron_horn_guard_l', pGeoL, matIron));
        pMeshL.rotation.set(-Math.PI * 0.5, 0, -0.42);
        pMeshL.position.set(pWL * 0.36, 0.024 * S, 0);
        pPivotL.add(pMeshL);
        pGeoL.dispose();

        const pHornPts = [
            [pWL * 0.24, 0.046 * S, 0.018 * S],
            [pWL * 0.62, 0.095 * S, 0.008 * S],
            [pWL * 0.78, 0.165 * S, -0.028 * S]
        ];
        const pHornGeo = makeTaperedTube(pHornPts, [0.026 * S, 0.018 * S, 0.004 * S], 10, 8);
        const pHornMesh = markNamedPart(makeMesh('pauldron_trophy_horn_l', pHornGeo, matHorn));
        pPivotL.add(pHornMesh);
        pHornGeo.dispose();

        const pBandGeo = makeTaperedTube([pHornPts[0], [pWL * 0.42, 0.068 * S, 0.014 * S]], [0.032 * S, 0.026 * S], 6, 8);
        pPivotL.add(makeMesh('pauldron_horn_collar_l', pBandGeo, matBrass));
        pBandGeo.dispose();

        for (let r = 0; r < 2; r++) {
            const rivGeo = new THREE.CylinderGeometry(rStud, rStud, 0.014 * S, 8);
            const riv = makeMesh(`pauldron_rivet_l_${r}`, rivGeo, matBrass);
            riv.position.set(pWL * (0.28 + r * 0.24), 0.045 * S, (r === 0 ? 0.052 : -0.052) * S);
            pPivotL.add(riv);
            rivGeo.dispose();
        }

        if (pauldronsTier >= 3) {
            const pHornPts2 = [
                [pWL * 0.36, 0.036 * S, -0.032 * S],
                [pWL * 0.72, 0.064 * S, -0.058 * S],
                [pWL * 0.90, 0.115 * S, -0.088 * S]
            ];
            const pHornGeo2 = makeTaperedTube(pHornPts2, [0.020 * S, 0.013 * S, 0.003 * S], 8, 8);
            pPivotL.add(makeMesh('pauldron_secondary_horn_l', pHornGeo2, matHorn));
            pHornGeo2.dispose();

            const pPivotR = mountPivotAtLocal('pauldron_r_pivot', trunk.upperTorsoHost, [-(L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.034 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-42, 10] }
            });
            const pWR = 0.118 * S;
            const pGeoR = bakeConvexEdgeHighlight(makeCurvedPatch(pWR, 0.125 * S, 0.020 * S, 2.7 / Math.max(0.05, pWR), 1.4 / Math.max(0.05, 0.125 * S), { oval: 0.72 }), 0.12);
            const pMeshR = markNamedPart(makeMesh('pauldron_buckler_r', pGeoR, matIron));
            pMeshR.rotation.set(-Math.PI * 0.5, 0, 0.42);
            pMeshR.position.set(-pWR * 0.34, 0.020 * S, 0);
            pPivotR.add(pMeshR);
            pGeoR.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matScale, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.05, yEndFrac: 0.58, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, side === 'l' ? matIron : matLeather));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -L.torsoD * 0.42], {
        role: 'tail_base', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-38, 38] }
    });
    const tailPts = [
        [0, 0, 0.04 * S],
        [0, -0.05 * S, -0.16 * S],
        [0, -0.10 * S, -0.36 * S],
        [0, -0.06 * S, -L.tailLen]
    ];
    const tailRig = makeSkinnedTube('char_dragon_tail', tailPts, [0.068 * S, 0.052 * S, 0.034 * S, 0.010 * S], matScale, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0]
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], { role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-32, 32] } });
        const spGeo = makeTaperedTube([[0, 0.016 * S, 0], [0, 0.044 * S, -0.028 * S]], [(0.018 - i * 0.003) * S, 0.003 * S], 6, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        const spMesh = makeMesh(`tail_spike_${i}`, spGeo, matHorn);
        spMesh.position.set(0, 0.016 * S, -0.04 * S);
        tailRig.bones[i].add(spMesh);
        spGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.04 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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