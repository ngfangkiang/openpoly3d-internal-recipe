// Asset: medusa | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Hero Medusa Gorgon with sculpted viper-crown hair, bronze aegis cuirass, draped Greek mantle & serpent accessories.

export const meta = {
    id: 'medusa',
    name: 'Medusa Gorgon',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'medusa', 'gorgon', 'greco_roman', 'mythology', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_gorgon', options: ['emerald_gorgon', 'marble_oracle', 'obsidian_curse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'gilded_diadem', options: ['serpent_crown', 'gilded_diadem', 'battle_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Gorgon', values: { colorway: 'emerald_gorgon', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'gilded_diadem', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Temple Maiden', values: { colorway: 'marble_oracle', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'serpent_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Gorgon', values: { colorway: 'emerald_gorgon', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'battle_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Obsidian Curse', values: { colorway: 'obsidian_curse', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'battle_crest', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marble Oracle', values: { colorway: 'marble_oracle', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'gilded_diadem', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gorgon_serpent_bow', 'aegis_mirror_shield', 'petrified_marble_column', 'greek_temple_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight, makeVinylHead, makeHairCap,
        evalVinylHeadPoint, mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape, snapToSurface,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_gorgon', 'marble_oracle', 'obsidian_curse'], 'emerald_gorgon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['serpent_crown', 'gilded_diadem', 'battle_crest'], 'gilded_diadem');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        emerald_gorgon: {
            cloth: '#2E6F5E', cape: '#1F4D42', leather: '#4B3626', bronze: '#D4A24C',
            skin: '#D6E4CA', snake: '#397B48', snakeBelly: '#8AB878', dark: '#28302C',
            lip: '#A96B68', gem: '#FFB830'
        },
        marble_oracle: {
            cloth: '#E6DEC8', cape: '#3B7A75', leather: '#6B4C35', bronze: '#C8964A',
            skin: '#EDE7DC', snake: '#4B6F67', snakeBelly: '#9DC2B8', dark: '#363C42',
            lip: '#C78A82', gem: '#00E5FF'
        },
        obsidian_curse: {
            cloth: '#2E263D', cape: '#4A1F38', leather: '#241E2B', bronze: '#BD8F4A',
            skin: '#D0C8DC', snake: '#382B4F', snakeBelly: '#7A639E', dark: '#1D1A24',
            lip: '#8E4962', gem: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.emerald_gorgon;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rMedallion: 0.048 * S, rVial: 0.022 * S
    });

    const matSkin = makeMat('mat_medusa_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matLip = makeMat('mat_medusa_lip', 'organic_skin', { color: pal.lip, roughness: 0.36, metalness: 0.02 });
    const matBlush = makeMat('mat_medusa_blush', 'organic_skin', { color: '#E89088', roughness: 0.48, metalness: 0.0 });
    const matCloth = makeMat('mat_medusa_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_medusa_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_medusa_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matScale = makeMat('mat_medusa_snake', 'primary_surface', { color: pal.snake, roughness: 0.46, metalness: 0.06, microKind: 'scales', aoBottom: 0.72 });
    const matSnakeAccent = makeMat('mat_medusa_snake_belly', 'secondary_trim', { color: pal.snakeBelly, roughness: 0.50, metalness: 0.04, microKind: 'scales' });
    const matBronze = makeMat('mat_medusa_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDark = makeMat('mat_medusa_dark', 'stone_mineral', { color: pal.dark, roughness: 0.86, metalness: 0.04 });
    const matGem = makeMat('mat_medusa_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matAegisDecal = makeCanvasDecal('mat_aegis_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#2B241A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.66, cy + Math.sin(a) * rOuter * 0.66);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.82, cy + Math.sin(a) * rOuter * 0.82);
            ctx.stroke();
        }

        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.52, cy);
        ctx.quadraticCurveTo(cx, cy - rOuter * 0.42, cx + rOuter * 0.52, cy);
        ctx.quadraticCurveTo(cx, cy + rOuter * 0.42, cx - rOuter * 0.52, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#181410';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.09, rOuter * 0.26, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_gorgon;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_medusa_skin) matByName.mat_medusa_skin.color.set(p.skin);
        if (matByName.mat_medusa_lip) matByName.mat_medusa_lip.color.set(p.lip);
        if (matByName.mat_medusa_cloth) matByName.mat_medusa_cloth.color.set(p.cloth);
        if (matByName.mat_medusa_cape) matByName.mat_medusa_cape.color.set(p.cape);
        if (matByName.mat_medusa_leather) matByName.mat_medusa_leather.color.set(p.leather);
        if (matByName.mat_medusa_snake) matByName.mat_medusa_snake.color.set(p.snake);
        if (matByName.mat_medusa_snake_belly) matByName.mat_medusa_snake_belly.color.set(p.snakeBelly);
        if (matByName.mat_medusa_bronze) matByName.mat_medusa_bronze.color.set(p.bronze);
        if (matByName.mat_medusa_dark) matByName.mat_medusa_dark.color.set(p.dark);
        if (matByName.mat_medusa_gem) {
            matByName.mat_medusa_gem.color.set(g);
            setDayEmissive(matByName.mat_medusa_gem, g, 0.28);
            setNightEmissive(matByName.mat_medusa_gem, g, 1.4);
        }
        if (matByName.mat_aegis_emblem) {
            setDayEmissive(matByName.mat_aegis_emblem, g, 0.12);
            setNightEmissive(matByName.mat_aegis_emblem, g, 0.75);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const tassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * buildWidth, 0.18 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.84), 0.10);
        const tasset = makeMesh(`chiton_panel_${tag}`, tassetGeo, matCloth);
        tasset.position.set(0, -0.055 * S, zSign * (pelvisD * 0.5 + 0.008 * S));
        tasset.rotation.x = zSign * -0.10;
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const hemTrimGeo = makeRoundedBox(0.146 * S * buildWidth, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.5);
        const hemTrim = makeMesh(`chiton_trim_${tag}`, hemTrimGeo, matBronze);
        hemTrim.position.set(0, -0.132 * S, zSign * (pelvisD * 0.5 + 0.017 * S));
        trunk.hipsPivot.add(hemTrim);
        hemTrimGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.13 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.11 * S), 0.9 / Math.max(0.05, 0.13 * S), { oval: 0.65 }), 0.12);
        const hipPlate = makeMesh(`hip_tasset_${side}`, hipPlateGeo, matBronze);
        hipPlate.position.set(sgn * (pelvisW * 0.5 + 0.006 * S), -0.025 * S, 0);
        hipPlate.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(hipPlate);
        hipPlateGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('medusa_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const chitonGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('medusa_chiton', chitonGeo, matCloth)));
    chitonGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('medusa_aegis_cuirass', cuirassGeo, matBronze));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const medallionPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medallionPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medallionPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const medallionPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.006 * S);
    const medallionMesh = markNamedPart(makeMesh('medusa_aegis_medallion', medallionGeo, matBronze));
    medallionMesh.position.set(medallionPos[0], trunk.toUpperTorsoY(medallionPos[1]), medallionPos[2]);
    trunk.upperTorsoHost.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('medusa_aegis_decal', medallionMesh, matAegisDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('medusa_serpent_belt', beltGeo, matScale)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_serpent_clasp', buckleFrameGeo, matBronze);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.25, scaleZ: 0.65, amp: 0.04, seed: 11 });
    const buckleGem = makeMesh('belt_clasp_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.028 * S, strapThick: 0.009 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_sash_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const vialAnchor = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.48, 0.016 * S);
    const vialGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rVial * 0.85, -0.040 * S], [L.rVial, -0.010 * S],
        [L.rVial * 0.55, 0.024 * S], [L.rVial * 0.65, 0.036 * S], [0, 0.038 * S]
    ], 12);
    const vialMesh = markNamedPart(makeMesh('venom_hip_vial', vialGeo, matGem));
    vialMesh.position.set(vialAnchor[0], vialAnchor[1], vialAnchor[2]);
    vialMesh.rotation.z = -0.18;
    trunk.torsoPivot.add(vialMesh);
    vialGeo.dispose();

    const vialCapGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    const vialCap = makeMesh('venom_vial_cap', vialCapGeo, matBronze);
    vialCap.position.set(vialAnchor[0] + 0.006 * S, vialAnchor[1] + 0.038 * S, vialAnchor[2]);
    vialCap.rotation.z = -0.18;
    trunk.torsoPivot.add(vialCap);
    vialCapGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0.062 * S, -0.022 * S], [0.096 * S, -0.018 * S], [0.088 * S, 0.012 * S],
        [0.068 * S, 0.022 * S], [0.062 * S, 0.018 * S]
    ], 18);
    const gorget = makeMesh('bronze_neck_gorget', gorgetGeo, matBronze);
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('medusa_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.022 * S, { scaleX: 1.3, scaleY: 0.75, scaleZ: 0.35, amp: 0.02, seed: 3 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, lip: matLip }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    const hairCapGeo = makeHairCap(L.headH, { crownExpand: 1.07, sideExpand: 1.06, backExpand: 1.09, frontCutRatio: 0.24, backCutRatio: -0.34 });
    const hairCap = markNamedPart(makeMesh('medusa_scalp_scales', hairCapGeo, matScale));
    hairCap.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hairCap);
    hairCapGeo.dispose();

    const snakeSpecs = [
        { id: 'crown_l', az: 24, el: 56, len: 0.24, curlX: 0.11, curlY: 0.16, curlZ: 0.07, rBase: 0.026, rTip: 0.015 },
        { id: 'crown_r', az: -28, el: 58, len: 0.22, curlX: -0.10, curlY: 0.15, curlZ: 0.04, rBase: 0.024, rTip: 0.014 },
        { id: 'crown_top', az: 6, el: 78, len: 0.25, curlX: 0.05, curlY: 0.17, curlZ: -0.05, rBase: 0.026, rTip: 0.015 },
        { id: 'temple_l', az: 68, el: 34, len: 0.26, curlX: 0.17, curlY: 0.07, curlZ: 0.06, rBase: 0.025, rTip: 0.014 },
        { id: 'temple_r', az: -66, el: 32, len: 0.25, curlX: -0.16, curlY: 0.06, curlZ: 0.05, rBase: 0.024, rTip: 0.014 },
        { id: 'side_l', az: 108, el: 22, len: 0.27, curlX: 0.15, curlY: -0.04, curlZ: -0.07, rBase: 0.025, rTip: 0.014 },
        { id: 'side_r', az: -108, el: 20, len: 0.26, curlX: -0.15, curlY: -0.05, curlZ: -0.08, rBase: 0.025, rTip: 0.014 },
        { id: 'nape_l', az: 148, el: 26, len: 0.28, curlX: 0.09, curlY: -0.10, curlZ: -0.15, rBase: 0.026, rTip: 0.015 },
        { id: 'nape_r', az: -148, el: 24, len: 0.28, curlX: -0.09, curlY: -0.11, curlZ: -0.15, rBase: 0.026, rTip: 0.015 },
        { id: 'nape_mid', az: 180, el: 44, len: 0.29, curlX: 0.02, curlY: 0.02, curlZ: -0.19, rBase: 0.027, rTip: 0.015 }
    ];

    const snakeGroup = new THREE.Group();
    snakeGroup.name = 'medusa_serpent_hair';
    snakeGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(snakeGroup);

    for (let i = 0; i < snakeSpecs.length; i++) {
        const sp = snakeSpecs[i];
        const p0 = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.014 * S);
        const p1 = evalVinylHeadPoint(L.headH, sp.az, sp.el, 0.042 * S);
        const wave = (i % 2 === 0 ? 1 : -1) * 0.032 * S;
        const p2 = [
            p1[0] + sp.curlX * 0.55 * S + wave,
            p1[1] + sp.curlY * 0.60 * S,
            p1[2] + sp.curlZ * 0.55 * S
        ];
        const p3 = [
            p1[0] + sp.curlX * S,
            p1[1] + sp.curlY * S,
            p1[2] + sp.curlZ * S
        ];
        const bodyGeo = makeTaperedTube([p0, p1, p2, p3], [sp.rBase * S, sp.rBase * 0.92 * S, sp.rTip * 1.05 * S, sp.rTip * S], 10, 7, { profile: 'round' });
        const snakeBody = makeMesh(`viper_hair_${sp.id}`, bodyGeo, i % 3 === 0 ? matSnakeAccent : matScale);
        snakeGroup.add(snakeBody);
        bodyGeo.dispose();

        const viperHeadGeo = makeSmoothBlob(0.023 * S, { wSeg: 8, hSeg: 6, scaleX: 0.88, scaleY: 0.68, scaleZ: 1.45, amp: 0.04, seed: 20 + i });
        const viperHead = makeMesh(`viper_head_${sp.id}`, viperHeadGeo, matScale);
        viperHead.position.set(p3[0], p3[1], p3[2]);
        const dir = new THREE.Vector3(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        viperHead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
        snakeGroup.add(viperHead);
        viperHeadGeo.dispose();

        if (i < 5) {
            const vEyeGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
            for (const eSgn of [-1, 1]) {
                const vEye = makeMesh(`viper_eye_${sp.id}_${eSgn > 0 ? 'l' : 'r'}`, vEyeGeo, matGem, false);
                vEye.position.set(eSgn * 0.012 * S, 0.006 * S, 0.014 * S);
                viperHead.add(vEye);
            }
            vEyeGeo.dispose();
        }
    }

    if (headgearStyle === 'gilded_diadem' || headgearStyle === 'battle_crest') {
        const diademPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -82 + (i / 10) * 164;
            const archEl = 28 + Math.cos((az * Math.PI) / 180) * 12;
            diademPts.push(evalVinylHeadPoint(L.headH, az, archEl, 0.016 * S));
        }
        const diademGeo = makeTaperedTube(diademPts, 0.013 * S, 14, 7, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const diademMesh = markNamedPart(makeMesh('medusa_gilded_diadem', diademGeo, matBronze));
        snakeGroup.add(diademMesh);
        diademGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 40, 0.024 * S);
        const browBezelGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.020 * S, 0.010 * S, 2, 2.4, 0.85);
        const browBezel = makeMesh('diadem_center_bezel', browBezelGeo, matBronze);
        browBezel.position.set(browGemPos[0], browGemPos[1], browGemPos[2]);
        browBezel.rotation.x = -0.35;
        snakeGroup.add(browBezel);
        browBezelGeo.dispose();

        const browGemGeo = makeSmoothBlob(0.016 * S, { scaleX: 0.85, scaleY: 1.35, scaleZ: 0.65, amp: 0.03, seed: 7 });
        const browGem = makeMesh('diadem_center_gem', browGemGeo, matGem, false);
        browGem.position.set(browGemPos[0], browGemPos[1] + 0.004 * S, browGemPos[2] + 0.010 * S);
        snakeGroup.add(browGem);
        browGemGeo.dispose();
    }

    if (headgearStyle === 'battle_crest') {
        const crestArcPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -96 + (i / 12) * 192;
            const el = 46 + Math.cos((az * Math.PI) / 220) * 20;
            crestArcPts.push(evalVinylHeadPoint(L.headH, az, el, 0.068 * S));
        }
        const crestArcGeo = makeTaperedTube(crestArcPts, 0.011 * S, 16, 6, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
        const crestArc = markNamedPart(makeMesh('gorgon_battle_halo', crestArcGeo, matBronze));
        snakeGroup.add(crestArc);
        crestArcGeo.dispose();

        for (const sgn of [-1, 1]) {
            const finBase = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.014 * S);
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0], [0.025 * S, 0.015 * S], [0.062 * S, 0.095 * S], [0.012 * S, 0.065 * S], [-0.010 * S, 0.018 * S]
            ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
            const fin = makeMesh(`temple_wing_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matBronze);
            fin.position.set(finBase[0], finBase[1], finBase[2]);
            fin.rotation.set(0, sgn * 0.45, sgn * -0.15);
            if (sgn < 0) fin.rotation.y = Math.PI - 0.45;
            snakeGroup.add(fin);
            finGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`serpent_bracer_${side}`, makeConformedLimbCuff(arm, {
            clearance: 0.013 * S, yStartFrac: 0.16, yEndFrac: 0.82, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), matBronze));

        if (pauldronsTier >= 3) {
            arm.upperAttachFrame.add(makeMesh(`coiled_armlet_${side}`, makeConformedLimbCuff(arm, {
                segment: 'upper', clearance: 0.012 * S, yStartFrac: 0.34, yEndFrac: 0.64, flareTop: 0.006 * S, flareBot: 0.006 * S
            }), matBronze));
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.128 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.128 * S), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`gorgon_pauldron_${side}`, pGeo, matBronze));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const rimGeo = makeRoundedBox(pW * 0.75, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.4);
                const rimMesh = makeMesh(`pauldron_crest_${side}`, rimGeo, matScale);
                rimMesh.position.set(sgn * (pW * 0.30), 0.044 * S, 0);
                rimMesh.rotation.z = -sgn * 0.36;
                pPivot.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.lowerAttachFrame.add(makeMesh(`bronze_greave_${side}`, makeConformedLimbCuff(leg, {
            clearance: 0.013 * S, yStartFrac: 0.14, yEndFrac: 0.68, flareTop: 0.009 * S, flareBot: 0.005 * S
        }), matBronze));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    buildHumanoidCape(torsoSpec, trunk, matCape, {
        scale: S, style: 'full_cape', length: 0.64 * S, flareZ: -0.10 * S,
        pleatAmp: 0.014 * S, pleatCount: 4, claspMat: matBronze
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.70), -L.torsoD * 0.52], [0.22, Math.PI, -0.30], {
        accepts: ['ammo_quiver']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.01 * S, -0.02 * S], [0.25, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_medusa_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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