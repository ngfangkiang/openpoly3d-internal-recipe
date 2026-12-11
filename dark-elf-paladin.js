// Asset: dark_elf_paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Dark Elf Paladin with articulated plate, pointed ears, oath baldric, and skinned cape.
// Rig: biped_humanoid (lite_11 / standard_15), sockets: hand_r, hand_l, head_top, back_mount, hip_sheath_l.

export const meta = {
    id: 'dark_elf_paladin',
    name: 'Dark Elf Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'paladin', 'dark_elf', 'knight', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oath', options: ['obsidian_oath', 'twilight_templar', 'crimson_inquisitor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.94, max: 1.22, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'open_helm', 'bare'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Oath', values: { colorway: 'obsidian_oath', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Unarmored Squire', values: { colorway: 'obsidian_oath', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'bare', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Grand Templar', values: { colorway: 'crimson_inquisitor', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'open_helm', hasCape: true, scale: 1.20 } },
        night_or_state: { label: 'Twilight Sentinel', values: { colorway: 'twilight_templar', accentColor: '#00E5FF', buildWidth: 1.10, pauldronsTier: 3, headgearStyle: 'circlet', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Vanguard', values: { colorway: 'crimson_inquisitor', accentColor: '#FF9E2C', buildWidth: 1.01, pauldronsTier: 2, headgearStyle: 'open_helm', hasCape: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_oath_greatsword', 'drow_kite_shield', 'elven_paladin_wings', 'moonlit_sanctum_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oath', 'twilight_templar', 'crimson_inquisitor'], 'obsidian_oath');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'open_helm', 'bare'], 'circlet');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        obsidian_oath: {
            armor: '#2D3242', cloth: '#4C2D6E', leather: '#232530', trim: '#CFAF66',
            skin: '#6F6884', blush: '#9D6B8E', hair: '#DCE3EE', gem: '#D946EF', sole: '#1B1D24'
        },
        twilight_templar: {
            armor: '#283652', cloth: '#225968', leather: '#1E2430', trim: '#B8C4D0',
            skin: '#76708C', blush: '#94749A', hair: '#E3EBF4', gem: '#00E5FF', sole: '#181C24'
        },
        crimson_inquisitor: {
            armor: '#34303B', cloth: '#8B2439', leather: '#2A2024', trim: '#D4A24C',
            skin: '#7C6C80', blush: '#B06A7E', hair: '#E8E2D8', gem: '#FF9E2C', sole: '#1D181B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_oath;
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
        neckLocalY: 0.452 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        pauldronsTier,
        hasCape
    });

    const matSkin = makeMat('mat_drow_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_drow_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.02 });
    const matHair = makeMat('mat_drow_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matArmor = makeMat('mat_paladin_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, hdrClearcoat: 0.30
    });
    const matTrim = makeMat('mat_paladin_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.40
    });
    const matCloth = makeMat('mat_paladin_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_paladin_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matSole = makeMat('mat_paladin_sole', 'stone_mineral', {
        color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGem = makeMat('mat_oath_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_oath_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.cloth,
            primaryColor: pal.trim,
            accentColor: gemHex,
            transparentBg: true
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.24);
        ctx.lineTo(w * 0.11, 0);
        ctx.lineTo(0, h * 0.24);
        ctx.lineTo(-w * 0.11, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }, {
        size: 256, roughness: 0.34, metalness: 0.35, clipCircle: true,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oath;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_drow_skin) matByName.mat_drow_skin.color.set(p.skin);
        if (matByName.mat_drow_blush) matByName.mat_drow_blush.color.set(p.blush);
        if (matByName.mat_drow_hair) matByName.mat_drow_hair.color.set(p.hair);
        if (matByName.mat_paladin_armor) matByName.mat_paladin_armor.color.set(p.armor);
        if (matByName.mat_paladin_trim) matByName.mat_paladin_trim.color.set(p.trim);
        if (matByName.mat_paladin_cloth) matByName.mat_paladin_cloth.color.set(p.cloth);
        if (matByName.mat_paladin_leather) matByName.mat_paladin_leather.color.set(p.leather);
        if (matByName.mat_oath_gem) {
            matByName.mat_oath_gem.color.set(g);
            setDayEmissive(matByName.mat_oath_gem, g, 0.28);
            setNightEmissive(matByName.mat_oath_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    }), 0.10);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.scale.set(0.85, 1.15, 0.55);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const chestAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestAnchor[0], trunk.toUpperTorsoY(chestAnchor[1]), chestAnchor[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] },
        idleMotion: { bobAmpMeters: 0.0, bobHz: 0.0 }
    });
    const broochGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.044 * S], [0.032 * S, 0], [0, -0.044 * S], [-0.032 * S, 0]
    ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), 0.14);
    const broochMesh = markNamedPart(makeMesh('chest_oath_brooch', broochGeo, matTrim));
    corePivot.add(broochMesh);
    broochGeo.dispose();

    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0));
    const coreGem = makeMesh('chest_oath_gem', coreGemGeo, matGem, false);
    coreGem.scale.set(0.75, 1.25, 0.55);
    coreGem.position.set(0, 0, 0.012 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.95, 0.004 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.25, 0.004 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const baldricMesh = markNamedPart(makeMesh('oath_baldric', baldricGeo, matTrim));
    trunk.torsoPivot.add(baldricMesh);
    baldricGeo.dispose();

    const tabardW = 0.145 * S * buildWidth;
    const tabardH = 0.25 * S;
    const tabardZ = pelvisD * 0.5 + 0.022 * S;
    const frontTabardGeo = makeRoundedBox(tabardW, tabardH, 0.018 * S, 0.006 * S, 2, 2.4, 0.88);
    const frontTabard = markNamedPart(makeMesh('front_tabard', frontTabardGeo, matCloth));
    frontTabard.position.set(0, -0.065 * S, tabardZ);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(tabardW + 0.010 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('front_tabard_hem_trim', tabardTrimGeo, matTrim);
    tabardTrim.position.set(0, -0.065 * S - tabardH * 0.48, tabardZ + 0.002 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    mountSurfaceDecal('tabard_oath_decal', frontTabard, decalCrest, [tabardW * 0.72, tabardW * 0.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.01 * S]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.165 * S, 0.016 * S, 2.2 / (0.115 * S), 0.9 / (0.165 * S), { oval: 0.65 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matArmor);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), -0.025 * S, 0.01 * S);
        tasset.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * 0.14);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const reliquaryGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.072 * S, 0.010 * S, 2, 2.4), 0.10);
    const reliquary = markNamedPart(makeMesh('hip_reliquary_r', reliquaryGeo, matLeather));
    reliquary.position.set(-(pelvisW * 0.5 + 0.032 * S), 0.045 * S, -0.025 * S);
    reliquary.rotation.set(0.06, -0.18, -0.12);
    trunk.hipsPivot.add(reliquary);
    reliquaryGeo.dispose();

    const relClaspGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.032 * S, 0.005 * S, 2, 2.5);
    const relClasp = makeMesh('hip_reliquary_clasp', relClaspGeo, matTrim);
    relClasp.position.set(-(pelvisW * 0.5 + 0.056 * S), 0.048 * S, -0.025 * S);
    trunk.hipsPivot.add(relClasp);
    relClaspGeo.dispose();

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.005 * S);
    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.22 * S, 0.032 * S, 0.010 * S, 2, 2.4, 1.18), 0.12);
    const backSpine = markNamedPart(makeMesh('back_spine_plate', backSpineGeo, matArmor));
    backSpine.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backPos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(backSpine);
    backSpineGeo.dispose();

    const backMedallionGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.024 * S, 0.018 * S], [0, 0.020 * S]
    ], 14);
    const backMedallion = makeMesh('back_oath_medallion', backMedallionGeo, matTrim);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.69), backPos[2] - 0.020 * S);
    trunk.upperTorsoHost.add(backMedallion);
    backMedallionGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.024 * S, 0.007 * S, 2, 2.4);
        const vent = makeMesh(`back_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), backPos[2] - 0.002 * S);
        vent.rotation.z = -sgn * 0.14;
        trunk.upperTorsoHost.add(vent);
        ventGeo.dispose();
    }

    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.098 * S, 0.018 * S], [0.078 * S, 0.052 * S], [0.068 * S, 0.058 * S], [0, 0.058 * S]
    ], 18, [1.08, 1.0, 0.96]), 0.12);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matArmor));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const gorgetTrimGeo = new THREE.TorusGeometry(0.074 * S, 0.008 * S, 8, 20);
    const gorgetTrim = makeMesh('paladin_gorget_trim', gorgetTrimGeo, matTrim);
    gorgetTrim.rotation.x = Math.PI * 0.5;
    gorgetTrim.scale.set(1.06, 0.96, 1.0);
    gorgetTrim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.030 * S), 0);
    trunk.upperTorsoHost.add(gorgetTrim);
    gorgetTrimGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();

        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -3, -0.012 * S);
        const earMid = [earBase[0] + sgn * 0.052 * S, earBase[1] + 0.016 * S, earBase[2] - 0.028 * S];
        const earTip = [earBase[0] + sgn * 0.112 * S, earBase[1] + 0.044 * S, earBase[2] - 0.064 * S];
        const earGeo = makeTaperedTube([earBase, earMid, earTip], [0.024 * S, 0.018 * S, 0.004 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
        });
        const earMesh = markNamedPart(makeMesh(`elf_ear_${tag}`, earGeo, matSkin));
        earMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        const earCuffGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 12);
        const earCuff = makeMesh(`elf_ear_cuff_${tag}`, earCuffGeo, matTrim);
        earCuff.position.set(earMid[0], headCenterY + earMid[1], earMid[2]);
        earCuff.rotation.set(0.35, sgn * 0.65, sgn * 0.25);
        trunk.headPivot.add(earCuff);
        earCuffGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        underHelmet: headgearStyle === 'open_helm',
        hasAhoge: headgearStyle !== 'open_helm'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'circlet') {
        const circletPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 19;
            const el = i === 0 ? 25 : 32 + Math.abs(i) * 2.2;
            circletPts.push(evalVinylHeadPoint(L.headH, az, el, 0.016 * S));
        }
        const circletGeo = makeTaperedTube(circletPts, [
            0.006 * S, 0.009 * S, 0.011 * S, 0.013 * S, 0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S
        ], 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        const circletMesh = markNamedPart(makeMesh('elven_circlet', circletGeo, matTrim));
        circletMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.026 * S);
        const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0));
        const browGem = makeMesh('circlet_oath_gem', browGemGeo, matGem, false);
        browGem.scale.set(0.75, 1.35, 0.55);
        browGem.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();
    } else if (headgearStyle === 'open_helm') {
        const helmCfg = {
            style: 'open_face',
            faceOpenHalfWDeg: 56,
            crownRidge: 0.018 * S,
            browPeak: 0.016 * S,
            napeFlare: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('paladin_open_helm', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.044 * S);
        const helmGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const helmGem = makeMesh('helm_brow_gem', helmGemGeo, matGem, false);
        helmGem.scale.set(0.72, 1.35, 0.55);
        helmGem.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        trunk.headPivot.add(helmGem);
        helmGemGeo.dispose();

        const wingPts = [
            [0, 0], [-0.03 * S, 0.045 * S], [-0.085 * S, 0.105 * S],
            [-0.115 * S, 0.085 * S], [-0.075 * S, 0.035 * S], [-0.025 * S, -0.015 * S]
        ];
        for (const sgn of [-1, 1]) {
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
            const wing = makeMesh(`helm_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim);
            const templePt = evalVinylHeadPoint(L.headH, sgn * 80, 20, 0.024 * S);
            wing.position.set(templePt[0], headCenterY + templePt[1], templePt[2]);
            wing.rotation.set(0.08, sgn * 0.22, -sgn * 0.18);
            trunk.headPivot.add(wing);
            wingGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matArmor, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matArmor));
        vambraceGeo.dispose();

        const trimBandGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.12, yEndFrac: 0.26, clearance: 0.021 * S, flareTop: 0.005 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_trim_${side}`, trimBandGeo, matTrim));
        trimBandGeo.dispose();

        const couterGeo = makeRoundedBox(0.056 * S, 0.062 * S, 0.046 * S, 0.016 * S, 2, 2.4);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matTrim);
        couter.position.set(0, 0.006 * S, -0.036 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matArmor, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.105 * S, 0.11 * S, 0.018 * S, 3.0 / (0.105 * S), 1.5 / (0.11 * S), { oval: 0.78 }), 0.12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            capMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / pW, 1.35 / pH, { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.88, 0.018 * S, pH * 0.22, 0.006 * S, 2, 2.4);
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matTrim);
            rimMesh.position.set(sgn * (pW * 0.46), 0.048 * S, 0);
            rimMesh.rotation.z = -sgn * 0.38;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.85, pH * 0.78, 0.020 * S, 2.5 / pW, 1.2 / pH, { oval: 0.68 }), 0.14);
                const lameMesh = makeMesh(`pauldron_wing_lame_${side}`, lameGeo, matTrim);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.18);
                lameMesh.position.set(sgn * (pW * 0.56), 0.072 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const pGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.42), 0.056 * S, 0.046 * S);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const heavyUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-18, 18], z: [-18, 18] }
        };
        registerJoint(leg.upperBone, heavyUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            yStartFrac: 0.10, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
        }), 0.10);
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matArmor));
        greaveGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.048 * S, 0.018 * S, 2, 2.4), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matTrim);
        poleyn.position.set(0, -0.012 * S, 0.044 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matSole, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S,
            claspMat: matTrim, shoulderStrap: true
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
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.03 * S, -0.02 * S], [0.22, 0, 0.12], {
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}