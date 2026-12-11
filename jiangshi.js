// Asset: jiangshi | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Qing Dynasty hopping vampire official in vinyl_chibi proportions with mandarin surcoat, court beads, braided queue, and hinged talisman.

export const meta = {
    id: 'jiangshi',
    name: 'Jiangshi',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'jiangshi', 'undead', 'east_asian', 'folklore', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_indigo', options: ['imperial_indigo', 'crimson_mandarin', 'jade_spectral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'official_hat', options: ['official_hat', 'talisman_only', 'bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Indigo', values: { colorway: 'imperial_indigo', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'official_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Novice', values: { colorway: 'imperial_indigo', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'talisman_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mandarin', values: { colorway: 'crimson_mandarin', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'official_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Night', values: { colorway: 'jade_spectral', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'official_hat', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unbound Official', values: { colorway: 'crimson_mandarin', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['taoist_peachwood_sword', 'paper_talisman_lantern', 'qing_ancestral_coffin', 'ancient_stone_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, evalVinylHeadPoint,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_indigo', 'crimson_mandarin', 'jade_spectral'], 'imperial_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['official_hat', 'talisman_only', 'bare'], 'official_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        imperial_indigo: { robe: '#1E2A45', surcoat: '#141B2D', trim: '#8F2432', gold: '#D4A24C', skin: '#D4DFD6', hair: '#232732', sole: '#EDE6D6', gem: '#FF9E2C', bead: '#4A2C22', paper: '#E8C55A', ink: '#C92A2A' },
        crimson_mandarin: { robe: '#6E1E2B', surcoat: '#241821', trim: '#2A3A5A', gold: '#E0B254', skin: '#DCD9D2', hair: '#24222B', sole: '#EFE8DA', gem: '#FF3B6B', bead: '#3B231A', paper: '#EBD06B', ink: '#B81D24' },
        jade_spectral: { robe: '#1D3B38', surcoat: '#132426', trim: '#4A2E4B', gold: '#C4B06A', skin: '#C4D9D4', hair: '#1E242E', sole: '#DDE8E4', gem: '#00E5FF', bead: '#263834', paper: '#D9C76C', ink: '#D63333' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.imperial_indigo;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        hasHat: headgearStyle === 'official_hat',
        hasTalisman: headgearStyle === 'official_hat' || headgearStyle === 'talisman_only'
    });

    const matSkin = makeMat('mat_js_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_js_robe', 'primary_surface', { color: pal.robe, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matSurcoat = makeMat('mat_js_surcoat', 'secondary_trim', { color: pal.surcoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_js_trim', 'cloth_accent', { color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matGold = makeMat('mat_js_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_js_hair', 'secondary_trim', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_js_sole', 'stone_mineral', { color: pal.sole, roughness: 0.88, metalness: 0.02 });
    const matBead = makeMat('mat_js_bead', 'wood_natural', { color: pal.bead, roughness: 0.56, metalness: 0.04 });
    const matPaper = makeMat('mat_js_paper', 'cloth_accent', { color: pal.paper, roughness: 0.84, metalness: 0.01 });
    const matBlush = makeMat('mat_js_blush', 'organic_skin', { color: '#9F8EA8', roughness: 0.52, metalness: 0.02 });
    const matFang = makeMat('mat_js_fang', 'stone_mineral', { color: '#F5F2EA', roughness: 0.22, metalness: 0.04 });
    const matPlume = makeMat('mat_js_plume', 'cloth_accent', { color: '#2E7D6B', roughness: 0.58, metalness: 0.12 });
    const matGem = makeMat('mat_js_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const buziDecalMat = makeCanvasDecal('mat_js_buzi', (ctx, w, h) => {
        ctx.fillStyle = '#182136';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.lineWidth = w * 0.02;
        ctx.strokeRect(w * 0.13, h * 0.13, w * 0.74, h * 0.74);
        ctx.fillStyle = '#3B6E8C';
        ctx.fillRect(w * 0.15, h * 0.72, w * 0.70, h * 0.13);
        ctx.fillStyle = '#EDE6D6';
        ctx.beginPath();
        ctx.ellipse(w * 0.50, h * 0.46, w * 0.16, h * 0.11, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.46);
        ctx.quadraticCurveTo(w * 0.22, h * 0.26, w * 0.44, h * 0.34);
        ctx.moveTo(w * 0.62, h * 0.44);
        ctx.quadraticCurveTo(w * 0.78, h * 0.24, w * 0.68, h * 0.48);
        ctx.fill();
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.26, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.18, transparent: false });

    const talismanDecalMat = makeCanvasDecal('mat_js_talisman_ink', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.055;
        ctx.strokeRect(w * 0.08, h * 0.05, w * 0.84, h * 0.90);
        ctx.fillStyle = pal.ink;
        ctx.fillRect(w * 0.34, h * 0.10, w * 0.32, h * 0.09);
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.24); ctx.lineTo(w * 0.78, h * 0.24);
        ctx.moveTo(w * 0.50, h * 0.20); ctx.lineTo(w * 0.50, h * 0.84);
        ctx.moveTo(w * 0.26, h * 0.36); ctx.lineTo(w * 0.74, h * 0.36);
        ctx.moveTo(w * 0.30, h * 0.46); ctx.bezierCurveTo(w * 0.78, h * 0.48, w * 0.22, h * 0.60, w * 0.74, h * 0.64);
        ctx.moveTo(w * 0.26, h * 0.74); ctx.lineTo(w * 0.74, h * 0.74);
        ctx.moveTo(w * 0.34, h * 0.84); ctx.lineTo(w * 0.66, h * 0.84);
        ctx.stroke();
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('敕令', w * 0.50, h * 0.34, w * 0.62);
    }, {
        width: 256, height: 512, roughness: 0.72, metalness: 0.02, transparent: true, alphaTest: 0.12,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_indigo;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_js_robe) matByName.mat_js_robe.color.set(p.robe);
        if (matByName.mat_js_surcoat) matByName.mat_js_surcoat.color.set(p.surcoat);
        if (matByName.mat_js_trim) matByName.mat_js_trim.color.set(p.trim);
        if (matByName.mat_js_gold) matByName.mat_js_gold.color.set(p.gold);
        if (matByName.mat_js_skin) matByName.mat_js_skin.color.set(p.skin);
        if (matByName.mat_js_sole) matByName.mat_js_sole.color.set(p.sole);
        if (matByName.mat_js_bead) matByName.mat_js_bead.color.set(p.bead);
        if (matByName.mat_js_paper) matByName.mat_js_paper.color.set(p.paper);
        if (matByName.mat_js_gem) {
            matByName.mat_js_gem.color.set(g);
            setDayEmissive(matByName.mat_js_gem, g, 0.22);
            setNightEmissive(matByName.mat_js_gem, g, 1.45);
        }
        if (matByName.mat_js_talisman_ink) {
            setDayEmissive(matByName.mat_js_talisman_ink, '#000000', 0.0);
            setNightEmissive(matByName.mat_js_talisman_ink, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSurcoat));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, -0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.22, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.015 * S });
    const surcoatMesh = markNamedPart(makeMesh('char_surcoat', surcoatGeo, matSurcoat));
    surcoatMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(surcoatMesh);
    surcoatGeo.dispose();

    mountSurfaceDecal('buzi_badge_front', surcoatMesh, buziDecalMat, [0.155 * S, 0.145 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });
    mountSurfaceDecal('buzi_badge_back', surcoatMesh, buziDecalMat, [0.155 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matGold);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    for (const [tag, ang] of [['l', Math.PI * 0.45], ['r', -Math.PI * 0.45], ['b', Math.PI]]) {
        const bp = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.002 * S);
        const plaqueGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const plaque = makeMesh(`belt_plaque_${tag}`, plaqueGeo, matGold, false);
        plaque.position.set(bp[0], bp[1], bp[2]);
        plaque.rotation.y = ang;
        trunk.torsoPivot.add(plaque);
        plaqueGeo.dispose();
    }

    const jadePos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.36, 0.012 * S);
    const jadeRingGeo = makeLatheProfile([[0, -0.008 * S], [0.034 * S, -0.008 * S], [0.038 * S, 0], [0.034 * S, 0.008 * S], [0, 0.008 * S]], 14);
    const jadePendant = markNamedPart(makeMesh('waist_jade_pendant', jadeRingGeo, matGem));
    jadePendant.rotation.set(Math.PI * 0.5, 0, -0.45);
    jadePendant.position.set(jadePos[0] + 0.012 * S, jadePos[1] - 0.045 * S, jadePos[2] + 0.008 * S);
    trunk.torsoPivot.add(jadePendant);
    jadeRingGeo.dispose();

    const jadeCordGeo = makeTaperedTube([[jadePos[0], jadePos[1] + 0.025 * S, jadePos[2]], [jadePos[0] + 0.012 * S, jadePos[1] - 0.045 * S, jadePos[2] + 0.008 * S], [jadePos[0] + 0.016 * S, jadePos[1] - 0.14 * S, jadePos[2] + 0.010 * S]], [0.006 * S, 0.005 * S, 0.016 * S], 10, 8);
    trunk.torsoPivot.add(makeMesh('waist_jade_tassel', jadeCordGeo, matTrim));
    jadeCordGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, -Math.PI * 0.42, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.042 * S, 0.014 * S, 2, 2.3, 0.88);
    const pouchMesh = makeMesh('waist_incense_pouch', pouchGeo, matTrim);
    pouchMesh.position.set(pouchPos[0] - 0.010 * S, pouchPos[1] - 0.032 * S, pouchPos[2]);
    pouchMesh.rotation.y = -Math.PI * 0.42;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('waist_pouch_clasp', pouchClaspGeo, matGold, false);
    pouchClasp.position.set(pouchPos[0] - 0.028 * S, pouchPos[1] - 0.012 * S, pouchPos[2] + 0.006 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const rBead = 0.014 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const dropY = L.torsoH * (0.86 - 0.24 * Math.pow(Math.cos(ang * 0.5), 2) - 0.10 * Math.pow(Math.sin(ang * 0.5), 2));
        const bp = torsoSpec.evalOuterSurfaceAt(dropY, ang, 0.010 * S);
        const bead = makeMesh(`chaozhu_bead_${i}`, beadGeo, i % 3 === 0 ? matGold : matBead, false);
        bead.position.set(bp[0], trunk.toUpperTorsoY(bp[1]), bp[2]);
        trunk.upperTorsoHost.add(bead);
    }
    beadGeo.dispose();

    const backWeightPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.012 * S);
    const backWeightGeo = makeRoundedBox(0.034 * S, 0.056 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const backWeight = makeMesh('chaozhu_counterweight_b', backWeightGeo, matGold);
    backWeight.position.set(backWeightPos[0], trunk.toUpperTorsoY(backWeightPos[1]), backWeightPos[2]);
    trunk.upperTorsoHost.add(backWeight);
    backWeightGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S], [0.084 * S, 0.054 * S], [0.072 * S, 0.058 * S], [0, 0.052 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('mandarin_collar', collarGeo, matTrim));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarClaspGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const collarClasp = makeMesh('mandarin_collar_clasp', collarClaspGeo, matGold, false);
    collarClasp.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.014 * S), 0.088 * S);
    trunk.upperTorsoHost.add(collarClasp);
    collarClaspGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 36], z: [-18, 18] }
    });
    const robeSheetGeo = makeSubdividedSheet(pelvisW * 0.96, 0.42 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.24, curveZ: -0.045 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('robe_hem_back', robeSheetGeo, matRobe, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, parent: robeHemPivot
    });
    robeHemRig.mesh.receiveShadow = false;
    for (let i = 0; i < robeHemRig.bones.length; i++) {
        registerJoint(robeHemRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 32], z: [-16, 16] }
        });
    }
    robeSheetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        blushGeo.scale(1.3, 0.65, 0.45);
        const blush = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const fangGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.005 * S, -0.012 * S], [0, -0.022 * S]], 8);
        const fangPos = evalVinylHeadPoint(L.headH, sgn * 10, -25, 0.004 * S);
        const fang = makeMesh(`face_fang_${tag}`, fangGeo, matFang, false);
        fang.position.set(fangPos[0], L.headH * 0.46 + fangPos[1], fangPos[2]);
        trunk.headPivot.add(fang);
        fangGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: L.hasHat });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const napePt = evalVinylHeadPoint(L.headH, 180, -18, 0.004 * S);
    const braidPivot = makeBonePivot('braid_pivot', trunk.headPivot, [napePt[0], L.headH * 0.46 + napePt[1], napePt[2]], {
        role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 40], z: [-25, 25] }
    });
    const braidRig = makeSkinnedTube('qing_queue_braid', [
        [0, 0.01 * S, 0.01 * S],
        [0, -0.09 * S, -0.045 * S],
        [0, -0.22 * S, -0.075 * S],
        [0, -0.36 * S, -0.092 * S],
        [0, -0.47 * S, -0.098 * S]
    ], [0.032 * S, 0.028 * S, 0.024 * S, 0.019 * S, 0.013 * S], matHair, {
        boneCount: 3, bonePrefix: 'braid', parent: braidPivot, tubularSeg: 14, radialSeg: 8
    });
    for (let i = 0; i < braidRig.bones.length; i++) {
        registerJoint(braidRig.bones[i], {
            role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 35], z: [-22, 22] }
        });
    }
    const braidTieGeo = makeLatheProfile([[0, -0.012 * S], [0.020 * S, -0.012 * S], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const braidTie = makeMesh('queue_tie_band', braidTieGeo, matTrim, false);
    braidTie.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.02 * S, braidRig.tipLocalPos[2]);
    braidRig.tipBone.add(braidTie);
    braidTieGeo.dispose();

    const braidTasselGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.024 * S, -0.065 * S], [0, -0.072 * S]], 10);
    const braidTassel = makeMesh('queue_tassel', braidTasselGeo, matTrim, false);
    braidTassel.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.008 * S, braidRig.tipLocalPos[2]);
    braidRig.tipBone.add(braidTassel);
    braidTasselGeo.dispose();

    if (L.hasHat) {
        const hatBaseY = L.headH * 0.78;
        const hatBrimGeo = makeLatheProfile([
            [0, 0.025 * S], [0.215 * S, 0.010 * S], [0.268 * S, 0.022 * S], [0.285 * S, 0.062 * S],
            [0.262 * S, 0.088 * S], [0.228 * S, 0.068 * S], [0.195 * S, 0.042 * S], [0, 0.045 * S]
        ], 24);
        const hatBrim = markNamedPart(makeMesh('guanmao_brim', hatBrimGeo, matSurcoat));
        hatBrim.position.set(0, hatBaseY, 0);
        trunk.headPivot.add(hatBrim);
        hatBrimGeo.dispose();

        const hatCrownGeo = makeLatheProfile([
            [0, 0.032 * S], [0.210 * S, 0.032 * S], [0.198 * S, 0.095 * S], [0.150 * S, 0.155 * S],
            [0.078 * S, 0.185 * S], [0, 0.192 * S]
        ], 22);
        const hatCrown = markNamedPart(makeMesh('guanmao_crown', hatCrownGeo, matRobe));
        hatCrown.position.set(0, hatBaseY, 0);
        trunk.headPivot.add(hatCrown);
        hatCrownGeo.dispose();

        const hatFringeGeo = makeLatheProfile([
            [0, 0.182 * S], [0.055 * S, 0.182 * S], [0.135 * S, 0.142 * S], [0.188 * S, 0.082 * S],
            [0.194 * S, 0.064 * S], [0.175 * S, 0.068 * S], [0, 0.168 * S]
        ], 20);
        const hatFringe = makeMesh('guanmao_red_fringe', hatFringeGeo, matTrim);
        hatFringe.position.set(0, hatBaseY + 0.005 * S, 0);
        trunk.headPivot.add(hatFringe);
        hatFringeGeo.dispose();

        const finialStemGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.048 * S], [0.026 * S, 0.068 * S], [0, 0.072 * S]
        ], 14);
        const finialStem = makeMesh('guanmao_finial_base', finialStemGeo, matGold);
        finialStem.position.set(0, hatBaseY + 0.184 * S, 0);
        trunk.headPivot.add(finialStem);
        finialStemGeo.dispose();

        const rFinial = 0.028 * S;
        const finialOrb = makeMesh('guanmao_finial_orb', new THREE.SphereGeometry(rFinial, 12, 10), matGem, false);
        finialOrb.position.set(0, hatBaseY + 0.272 * S, 0);
        trunk.headPivot.add(finialOrb);

        const plumeTubeGeo = makeTaperedTube([
            [0.016 * S, hatBaseY + 0.165 * S, -0.025 * S],
            [0.065 * S, hatBaseY + 0.175 * S, -0.145 * S],
            [0.125 * S, hatBaseY + 0.135 * S, -0.265 * S],
            [0.165 * S, hatBaseY + 0.075 * S, -0.355 * S]
        ], [0.012 * S, 0.016 * S, 0.028 * S, 0.008 * S], 12, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('guanmao_peacock_plume', plumeTubeGeo, matPlume)));
        plumeTubeGeo.dispose();
    }

    if (L.hasTalisman) {
        const talY = L.hasHat ? L.headH * 0.81 : L.headH * 0.68;
        const talZ = L.hasHat ? L.headRz + 0.048 * S : L.headRz + 0.018 * S;
        const talismanPivot = mountPivotAtLocal('talisman_pivot', trunk.headPivot, [0, talY, talZ], {
            role: 'talisman_hinge', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 25], z: [-20, 20] }
        });
        const talismanOffset = makeOffsetGroup(talismanPivot, 'talisman_offset', { rot: [-0.08, 0, 0.04] });
        const talStripGeo = makeRoundedBox(0.088 * S, 0.215 * S, 0.007 * S, 0.002 * S, 2, 2.2);
        const talStrip = markNamedPart(makeMesh('fulu_talisman_strip', talStripGeo, matPaper));
        talStrip.position.set(0, -0.105 * S, 0);
        talismanOffset.add(talStrip);
        talStripGeo.dispose();

        mountSurfaceDecal('fulu_talisman_glyphs', talStrip, talismanDecalMat, [0.080 * S, 0.200 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const talPinGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const talPin = makeMesh('fulu_talisman_pin', talPinGeo, matGold, false);
        talPin.position.set(0, -0.006 * S, -0.004 * S);
        talismanOffset.add(talPin);
        talPinGeo.dispose();
    }

    const legLimitScale = 0.72;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 18, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.96, clearance: 0.015 * S, flareTop: 0.006 * S, flareBot: 0.024 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matSurcoat)));
        cuffGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.78, yEndFrac: 0.94, clearance: 0.022 * S, flareTop: 0.014 * S, flareBot: 0.026 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_gold_trim_${side}`, cuffTrimGeo, matGold, false));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const shoulderTrimGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.092 * S, 0.008 * S, 2, 2.3);
        const shoulderTrim = makeMesh(`shoulder_trim_${side}`, shoulderTrimGeo, matGold, false);
        shoulderTrim.position.set(sgn * (L.shoulderHalfW - 0.024 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
        trunk.upperTorsoHost.add(shoulderTrim);
        shoulderTrimGeo.dispose();

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.14 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`cloud_pauldron_${side}`, pGeo, matTrim));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const bossGeo = makeRoundedBox(0.046 * S, 0.020 * S, 0.046 * S, 0.008 * S, 2, 2.4);
                const bossMesh = makeMesh(`cloud_pauldron_boss_${side}`, bossGeo, matGold);
                bossMesh.position.set(sgn * (pW * 0.42), 0.038 * S, 0);
                bossMesh.rotation.z = -sgn * 0.38;
                pPivot.add(bossMesh);
                bossGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSurcoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-Math.round(40 * legLimitScale), Math.round(35 * legLimitScale)], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matSurcoat, sole: matSole, hardware: matGold }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.06 * S, 0.04 * S], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_jiangshi_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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