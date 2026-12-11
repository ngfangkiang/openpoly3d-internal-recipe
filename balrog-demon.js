// Asset: balrog_demon | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Balrog Demon: Obsidian Hide, Magma Furnace Core, Asymmetric Ram Horns, Articulated Bat-Dragon Wings & Skinned Tail.

export const meta = {
    id: 'balrog_demon',
    name: 'Balrog Demon',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'boss_enemy', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'demon', 'balrog', 'monster', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_flame', options: ['obsidian_flame', 'ash_inferno', 'abyssal_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moria Flame Lord', values: { colorway: 'obsidian_flame', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, hasWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wingless Imp Lord', values: { colorway: 'obsidian_flame', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, hasWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Balrog', values: { colorway: 'ash_inferno', accentColor: '#FF4500', buildWidth: 1.36, pauldronsTier: 3, hasWings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Infernal Awakening', values: { colorway: 'obsidian_flame', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 3, hasWings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Abyssal Shadow', values: { colorway: 'abyssal_void', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 2, hasWings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['balrog_flame_whip', 'molten_greatsword', 'khazad_bridge_arch', 'volcanic_obsidian_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeCurvedPatch,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeDiamondBlade,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_flame', 'ash_inferno', 'abyssal_void'], 'obsidian_flame');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasWings = options.hasWings !== undefined ? Boolean(options.hasWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasWings, nightMode, scale: S });

    const PALETTES = {
        obsidian_flame: {
            hide: '#2B262C', iron: '#3E3A42', leather: '#4E2C24', wingMembrane: '#3B1E22',
            bone: '#C8B69E', flame: '#E8531E', magma: '#FF7B1A'
        },
        ash_inferno: {
            hide: '#383336', iron: '#4B454B', leather: '#593326', wingMembrane: '#4A241E',
            bone: '#D6C7B2', flame: '#F26419', magma: '#FF4500'
        },
        abyssal_void: {
            hide: '#242332', iron: '#35374A', leather: '#3B253B', wingMembrane: '#2D1D38',
            bone: '#B8B0C4', flame: '#C92A6A', magma: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.obsidian_flame;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.46 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        wingHumerus: 0.34 * S,
        wingRadius: 0.40 * S,
        wingManus: 0.32 * S
    });

    const matHide = makeMat('mat_balrog_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.86, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.72
    });
    const matIron = makeMat('mat_balrog_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30, microKind: 'panel_lines'
    });
    const matLeather = makeMat('mat_balrog_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWingMem = makeMat('mat_balrog_wing_mem', 'cloth_accent', {
        color: pal.wingMembrane, roughness: 0.64, metalness: 0.04, microKind: 'leather', side: THREE.DoubleSide
    });
    const matBone = makeMat('mat_balrog_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.58, metalness: 0.04, microKind: 'horn_bone', aoBottom: 0.74
    });
    const matFlame = makeMat('mat_balrog_flame', 'cloth_accent', {
        color: pal.flame, roughness: 0.42, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.05 : 0.32,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.32, nightEmissive: pal.flame, nightEmissiveIntensity: 1.05
    });
    const matMagma = makeMat('mat_balrog_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.10,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.55, nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.35] });

    const decalRuneMat = makeCanvasDecal('mat_balrog_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#241B1E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.38, cy + r * 0.10);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.38, cy + r * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF0C2';
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.04, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.20,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35, nightEmissive: magmaHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_flame;
        const g = rHex(applied.accentColor, p.magma);
        if (matByName.mat_balrog_hide) matByName.mat_balrog_hide.color.set(p.hide);
        if (matByName.mat_balrog_iron) matByName.mat_balrog_iron.color.set(p.iron);
        if (matByName.mat_balrog_leather) matByName.mat_balrog_leather.color.set(p.leather);
        if (matByName.mat_balrog_wing_mem) matByName.mat_balrog_wing_mem.color.set(p.wingMembrane);
        if (matByName.mat_balrog_bone) matByName.mat_balrog_bone.color.set(p.bone);
        if (matByName.mat_balrog_flame) {
            matByName.mat_balrog_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_balrog_flame, p.flame, 0.32);
            setNightEmissive(matByName.mat_balrog_flame, p.flame, 1.05);
        }
        if (matByName.mat_balrog_magma) {
            matByName.mat_balrog_magma.color.set(g);
            setDayEmissive(matByName.mat_balrog_magma, g, 0.55);
            setNightEmissive(matByName.mat_balrog_magma, g, 1.55);
        }
        if (matByName.mat_balrog_rune_decal) {
            setDayEmissive(matByName.mat_balrog_rune_decal, g, 0.35);
            setNightEmissive(matByName.mat_balrog_rune_decal, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.78, hipFlare: 1.04
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matHide);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('balrog_torso', torsoSpec.makeTorsoGeo(), matHide));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.009 * S, thickness: 0.020 * S
    });
    const cuirass = markNamedPart(makeMesh('balrog_chest_cuirass', cuirassGeo, matIron));
    cuirass.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirass);
    cuirassGeo.dispose();

    for (const [idx, yFrac] of [0.30, 0.42].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.022 * S, ribY + 0.022 * S, {
            isTrimBand: true, thickness: 0.011 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`abdomen_rib_${idx + 1}`, ribGeo, matIron)));
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('balrog_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.028 * S, 0.012 * S, 2, 2.5), 0.10);
    const buckleMesh = markNamedPart(makeMesh('balrog_belt_buckle', buckleGeo, matIron));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('balrog_belt_rune', buckleMesh, decalRuneMat, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const tassetGeo = makeSubdividedSheet(0.18 * S, 0.22 * S, 0.016 * S, {
        segX: 6, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.68, curveZ: 0.025 * S, wrapCurvX: 1.1, centered: false
    });
    const tasset = makeMesh('balrog_front_tasset', tassetGeo, matLeather);
    tasset.position.set(0, 0.06 * S, hipSlice.rz + 0.016 * S);
    trunk.hipsPivot.add(tasset);
    tassetGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.42, 0.010 * S);
    const hipPouchGeo = makeRoundedBox(0.075 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const hipPouch = makeMesh('hip_trophy_pouch_l', hipPouchGeo, matIron);
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    hipPouch.rotation.set(0, 0.45, -0.14);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const coreFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.002 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreFront[0], trunk.toUpperTorsoY(coreFront[1]), coreFront[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    });
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.064 * S, -0.012 * S], [0.068 * S, 0.006 * S],
        [0.054 * S, 0.016 * S], [0.036 * S, 0.014 * S], [0, 0.010 * S]
    ], 12);
    const bezelMesh = makeMesh('chest_furnace_bezel', bezelGeo, matIron);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(coreFront[0], trunk.toUpperTorsoY(coreFront[1]), coreFront[2] - 0.004 * S);
    trunk.upperTorsoHost.add(bezelMesh);
    bezelGeo.dispose();

    const rCore = 0.044 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), 0.14);
    const coreMesh = markNamedPart(makeMesh('chest_magma_core', coreGeo, matMagma, false));
    coreMesh.scale.set(0.95, 1.15, 0.65);
    coreMesh.position.set(0, 0, 0.012 * S);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.92, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.98, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.034 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    const bandolier = markNamedPart(makeMesh('chain_bandolier_asym', strapGeo, matIron));
    trunk.torsoPivot.add(bandolier);
    strapGeo.dispose();

    for (const [idx, yFrac] of [0.84, 0.68, 0.50, 0.32].entries()) {
        const spinePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, Math.PI, -0.008 * S);
        const spikeH = (0.068 - idx * 0.008) * S;
        const spikeGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.004 * S], [0.014 * S, spikeH * 0.55], [0, spikeH]
        ], 8);
        const spikeMesh = makeMesh(`dorsal_spine_${idx + 1}`, spikeGeo, idx < 2 ? matMagma : matBone);
        spikeMesh.position.set(spinePos[0], spinePos[1], spinePos[2]);
        spikeMesh.rotation.x = -Math.PI * 0.58;
        trunk.torsoPivot.add(spikeMesh);
        spikeGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 12), matHide);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.098 * S, 0.020 * S], [0.082 * S, 0.046 * S], [0.064 * S, 0.044 * S], [0, 0.038 * S]
    ], 14);
    const gorgetMesh = makeMesh('iron_neck_gorget', gorgetGeo, matIron);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('balrog_head', makeVinylHead(L.headH, 20), matHide));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: magmaHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.hide, skinMat: matHide
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const browPt = evalVinylHeadPoint(L.headH, sgn * 20, 12, 0.004 * S);
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.030 * S, 0.042 * S, 0.008 * S, 2, 2.4), 0.10);
        const browMesh = makeMesh(`brow_ridge_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHide);
        browMesh.position.set(browPt[0], browPt[1] + headCenterY, browPt[2]);
        browMesh.rotation.set(0.18, sgn * 0.28, -sgn * 0.34);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matHide, lip: matLeather, nose: matHide, oralCavity: matMagma, teeth: matBone, tongue: matMagma
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: magmaHex
    });

    const flameMane = buildStylizedHairstyle(L.headH, 'mohawk', matFlame, {
        hasTail: true, claspMat: matIron
    });
    flameMane.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(flameMane.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'r';
        const rootPt = evalVinylHeadPoint(L.headH, sgn * 50, 34, -0.022 * S);
        const hornPts = isChipped
            ? [
                [rootPt[0], rootPt[1] + headCenterY, rootPt[2]],
                [rootPt[0] + sgn * 0.10 * S, rootPt[1] + headCenterY + 0.055 * S, rootPt[2] - 0.045 * S],
                [rootPt[0] + sgn * 0.17 * S, rootPt[1] + headCenterY + 0.025 * S, rootPt[2] - 0.015 * S],
                [rootPt[0] + sgn * 0.19 * S, rootPt[1] + headCenterY + 0.055 * S, rootPt[2] + 0.035 * S]
            ]
            : [
                [rootPt[0], rootPt[1] + headCenterY, rootPt[2]],
                [rootPt[0] + sgn * 0.10 * S, rootPt[1] + headCenterY + 0.055 * S, rootPt[2] - 0.045 * S],
                [rootPt[0] + sgn * 0.18 * S, rootPt[1] + headCenterY + 0.020 * S, rootPt[2] - 0.015 * S],
                [rootPt[0] + sgn * 0.21 * S, rootPt[1] + headCenterY + 0.075 * S, rootPt[2] + 0.070 * S],
                [rootPt[0] + sgn * 0.17 * S, rootPt[1] + headCenterY + 0.155 * S, rootPt[2] + 0.135 * S]
            ];
        const hornRadii = isChipped
            ? [0.042 * S, 0.036 * S, 0.028 * S, 0.020 * S]
            : [0.042 * S, 0.036 * S, 0.028 * S, 0.018 * S, 0.005 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 16, 10);
        trunk.headPivot.add(markNamedPart(makeMesh(`ram_horn_${side}`, hornGeo, matBone)));
        hornGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.040 * S, 0.009 * S, 8, 12);
        const bandMesh = makeMesh(`horn_ring_${side}`, bandGeo, matIron);
        bandMesh.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
        bandMesh.rotation.set(0.3, sgn * 0.85, 0.2);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        if (isChipped) {
            const chipGlow = makeMesh('horn_chip_ember_r', new THREE.SphereGeometry(0.021 * S, 8, 8), matMagma, false);
            chipGlow.position.set(hornPts[3][0], hornPts[3][1], hornPts[3][2]);
            trunk.headPivot.add(chipGlow);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHide, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const studGeo = new THREE.ConeGeometry(0.014 * S, 0.036 * S, 6);
        const studMesh = makeMesh(`bracer_spike_${side}`, studGeo, matBone);
        studMesh.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.48, -0.012 * S);
        studMesh.rotation.z = -sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(studMesh);
        studGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHide, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.14 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.76 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const hornSpikeGeo = makeLatheProfile([
                [0, 0], [0.022 * S, 0.005 * S], [0.014 * S, 0.048 * S], [0, 0.095 * S]
            ], 8);
            const hornSpike = makeMesh(`pauldron_horn_${side}`, hornSpikeGeo, matBone);
            hornSpike.position.set(sgn * (pW * 0.50), 0.048 * S, 0);
            hornSpike.rotation.z = -sgn * 0.55;
            pPivot.add(hornSpike);
            hornSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const tierPlateGeo = makeCurvedPatch(pW * 0.86, 0.11 * S, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.11 * S), { oval: 0.72 });
                const tierPlate = makeMesh(`pauldron_tier3_${side}`, tierPlateGeo, matIron);
                tierPlate.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                tierPlate.position.set(sgn * (pW * 0.54), -0.026 * S, 0);
                pPivot.add(tierPlate);
                tierPlateGeo.dispose();

                const ventMesh = makeMesh(`pauldron_magma_vent_${side}`, makeRoundedBox(0.044 * S, 0.014 * S, 0.056 * S, 0.004 * S, 2, 2.2), matMagma, false);
                ventMesh.position.set(sgn * (pW * 0.28), 0.058 * S, 0);
                ventMesh.rotation.z = -sgn * 0.36;
                pPivot.add(ventMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matHide, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_${side}`, greaveGeo, matIron)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matHide, hardware: matBone
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -L.torsoD * 0.44], {
        role: 'tail_root', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-35, 35] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.05 * S, -0.14 * S],
        [0.03 * S, -0.09 * S, -0.32 * S],
        [0.08 * S, -0.02 * S, -0.48 * S],
        [0.10 * S, 0.09 * S, -0.58 * S]
    ];
    const tailRig = makeSkinnedTube('balrog_tail', tailPts, [0.052 * S, 0.042 * S, 0.032 * S, 0.022 * S, 0.014 * S], matHide, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 16, radialSeg: 10
    });
    const spadeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.11 * S, 0.034 * S, 0.062 * S, 0.018 * S, 0.25), 0.12);
    const tailSpade = markNamedPart(makeMesh('tail_ember_spade', spadeGeo, matIron));
    tailSpade.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailSpade.rotation.x = -Math.PI * 0.42;
    tailRig.tipBone.add(tailSpade);
    spadeGeo.dispose();

    let wingSpanVal = 0;
    if (hasWings) {
        const wingHubBone = makeBonePivot('wing_hub_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.46
        ], {
            role: 'wing_hub', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
        });
        const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.08 * S, 0.026 * S, 2, 2.3), 0.08);
        const hubMesh = markNamedPart(makeMesh('wing_scapula_housing', hubGeo, matIron));
        hubMesh.position.set(0, 0, -0.01 * S);
        wingHubBone.add(hubMesh);
        hubGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const chain = makeBackMountWingChain(side, wingHubBone, {
                space: 'humanoid_back', wingType: 'bat_dragon', scale: S * 1.15, archScale: 1.08,
                scapulaHalfW: 0.08 * S, humerusLength: L.wingHumerus, radiusLength: L.wingRadius,
                manusLength: L.wingManus, foldAmount: 0.12
            });
            makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.028 * S, 0.022 * S], matHide, {
                embed: 0.014 * S, radialSeg: 8, parent: chain.shoulderHost
            });
            makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.022 * S, 0.017 * S], matHide, {
                embed: 0.012 * S, radialSeg: 8, parent: chain.elbowHost
            });

            const clawPts = [
                [0, 0, 0],
                [sgn * 0.022 * S, 0.055 * S, 0.028 * S],
                [sgn * 0.015 * S, 0.105 * S, 0.068 * S]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.017 * S, 0.012 * S, 0.003 * S], 8, 6);
            chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, clawGeo, matBone));
            clawGeo.dispose();

            for (const [idx, spar] of chain.fingerSparsInWrist.entries()) {
                makeStrutBetween(`wing_spar_${side}_${idx + 1}`, spar.start, spar.end,
                    spar.isLeadingEdge ? [0.016 * S, 0.008 * S] : [0.012 * S, 0.005 * S],
                    matHide, { embed: 0.010 * S, radialSeg: 6, parent: chain.wristHost });
            }

            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
                parent: wingHubBone, segU: 12, segV: 8, scallopDepth: 0.14 * S, camber: 0.045 * S,
                expectedNormal: chain.wingPlaneNormal, curvesInRootBoneSpace: true, receiveShadow: false
            });
        }
        wingSpanVal = Number(((L.wingHumerus + L.wingRadius + L.wingManus) * 1.95).toFixed(4));
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, 0.02 * S, 0.18 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.02 * S, -0.02 * S], [0.25, 0, 0.15], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_balrog_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    const rigMetrics = {
        legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
        hipHeight: Number(L.hipY.toFixed(4)),
        upperLegLength: Number(L.upperLegLen.toFixed(4)),
        lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
        upperArmLength: Number(L.upperArmLen.toFixed(4)),
        lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
        ...(hasWings ? { wingSpan: wingSpanVal } : {})
    };

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics
    });
}