// Asset: paladin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Radiant Paladin: vinyl_chibi heavy plate knight with hinged visor, articulated pauldrons & skinned cape.
export const meta = {
    id: 'paladin',
    name: 'Radiant Paladin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'paladin', 'knight', 'fantasy', 'heavy_armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_crusader', options: ['silver_crusader', 'dawn_gold', 'oathbreaker_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'visored_helm', options: ['visored_helm', 'open_circlet', 'bare_head'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Radiant Paladin', values: { colorway: 'silver_crusader', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'visored_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Initiate', values: { colorway: 'silver_crusader', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'bare_head', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Justicar', values: { colorway: 'dawn_gold', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'visored_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Vigilant Oath', values: { colorway: 'oathbreaker_obsidian', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'open_circlet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunborne Champion', values: { colorway: 'dawn_gold', accentColor: '#FF9E2C', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'open_circlet', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paladin_holy_greatsword', 'crusader_kite_shield', 'armored_warhorse_mount', 'cathedral_relic_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_crusader', 'dawn_gold', 'oathbreaker_obsidian'], 'silver_crusader');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['visored_helm', 'open_circlet', 'bare_head'], 'visored_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        silver_crusader: {
            plate: '#C4CFD9', trim: '#D4A24C', cloth: '#2F6FD6', leather: '#4D3320',
            mail: '#4A525E', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C', plume: '#C93B4B'
        },
        dawn_gold: {
            plate: '#DFC47A', trim: '#F2DC9B', cloth: '#C93B4B', leather: '#5A3A22',
            mail: '#524A42', skin: '#F2C1A0', hair: '#B8893D', gem: '#FFE066', plume: '#FFF6E5'
        },
        oathbreaker_obsidian: {
            plate: '#363D49', trim: '#92A0B2', cloth: '#4C2854', leather: '#232732',
            mail: '#2A2F38', skin: '#E9C0A6', hair: '#262A34', gem: '#00E5FF', plume: '#3B2446'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.silver_crusader;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.202 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matPlate = makeMat('mat_pal_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.28, microKind: 'metal'
    });
    const matTrim = makeMat('mat_pal_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.36
    });
    const matCloth = makeMat('mat_pal_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlume = makeMat('mat_pal_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_pal_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMail = makeMat('mat_pal_mail', 'secondary_trim', {
        color: pal.mail, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matSkin = makeMat('mat_pal_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matBlush = makeMat('mat_pal_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.46, metalness: 0.0
    });
    const matHair = makeMat('mat_pal_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matGem = makeMat('mat_pal_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.24,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTabardDecal = makeCanvasDecal('mat_pal_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: gemHex, transparentBg: true
        });
        ctx.save();
        ctx.translate(w * 0.5, h * 0.42);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * w * 0.10, Math.sin(ang) * w * 0.10);
            ctx.lineTo(Math.cos(ang) * w * 0.26, Math.sin(ang) * w * 0.26);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.stroke();
        ctx.restore();
    }, { size: 512, roughness: 0.76, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_crusader;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pal_plate) matByName.mat_pal_plate.color.set(p.plate);
        if (matByName.mat_pal_trim) matByName.mat_pal_trim.color.set(p.trim);
        if (matByName.mat_pal_cloth) matByName.mat_pal_cloth.color.set(p.cloth);
        if (matByName.mat_pal_plume) matByName.mat_pal_plume.color.set(p.plume);
        if (matByName.mat_pal_leather) matByName.mat_pal_leather.color.set(p.leather);
        if (matByName.mat_pal_mail) matByName.mat_pal_mail.color.set(p.mail);
        if (matByName.mat_pal_hair) matByName.mat_pal_hair.color.set(p.hair);
        if (matByName.mat_pal_gem) {
            matByName.mat_pal_gem.color.set(g);
            setDayEmissive(matByName.mat_pal_gem, g, 0.24);
            setNightEmissive(matByName.mat_pal_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis & Torso Base ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matMail));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('paladin_torso', torsoSpec.makeTorsoGeo(), matMail));
    trunk.torsoPivot.add(torsoMesh);

    // ---- Layered Garments (<= 3 Conformed Shells) ----
    const surcoatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_surcoat', surcoatGeo, matCloth)));
    surcoatGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('paladin_cuirass', cuirassGeo, matPlate));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const plackartGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.41, L.torsoH * 0.47, {
        isTrimBand: true, thickness: 0.010 * S
    });
    const plackartTrim = markNamedPart(makeMesh('cuirass_plackart_trim', plackartGeo, matTrim));
    plackartTrim.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(plackartTrim);
    plackartGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('paladin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matTrim);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // ---- Chest Radiant Core (`core_pivot`) ----
    const chestEmblemPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const bezelGeo = makeBeveledExtrude([
        [0, 0.056 * S], [0.044 * S, 0.014 * S], [0.034 * S, -0.052 * S],
        [0, -0.066 * S], [-0.034 * S, -0.052 * S], [-0.044 * S, 0.014 * S]
    ], 0.020 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const chestBezel = markNamedPart(makeMesh('cuirass_sun_bezel', bezelGeo, matTrim));
    chestBezel.position.set(chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1]), chestEmblemPos[2]);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestEmblemPos[0], trunk.toUpperTorsoY(chestEmblemPos[1]), chestEmblemPos[2] + 0.010 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGemGeo = makeBeveledExtrude([
        [0, 0.036 * S], [0.026 * S, 0], [0, -0.042 * S], [-0.026 * S, 0]
    ], 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    corePivot.add(makeMesh('radiant_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    // ---- Back Dorsal Spine Plate (Back-3/4 Polish) ----
    const backUpperPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.004 * S);
    const spinePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.026 * S, 0.010 * S, 2, 2.4), 0.10);
    const spinePlate = makeMesh('back_dorsal_plate', spinePlateGeo, matPlate);
    spinePlate.position.set(0, trunk.toUpperTorsoY(backUpperPos[1]), backUpperPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(spinePlate);
    spinePlateGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const studGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.3);
        const stud = makeMesh(`back_spine_stud_${i}`, studGeo, matTrim, false);
        stud.position.set(0, trunk.toUpperTorsoY(backUpperPos[1] + (1 - i) * 0.052 * S), backUpperPos[2] - 0.016 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    // ---- Hero Asymmetry: Diagonal Oath Bandolier & Right-Hip Reliquary ----
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.68, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.35, 0.016 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('oath_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const sealPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.64, 0.016 * S);
    const sealGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.014 * S, 10);
    const puritySeal = makeMesh('oath_wax_seal', sealGeo, matPlume, false);
    puritySeal.rotation.set(Math.PI * 0.5, 0, 0);
    puritySeal.position.set(sealPos[0], trunk.toUpperTorsoY(sealPos[1]), sealPos[2]);
    trunk.upperTorsoHost.add(puritySeal);
    sealGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.048 * S, 0.095 * S, 0.085 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_reliquary_r', pouchGeo, matLeather));
    hipPouch.position.set(hipPouchPos[0] - 0.014 * S, hipPouchPos[1] - 0.035 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.032 * S, 0.005 * S, 2, 2.3);
    const pouchClasp = makeMesh('hip_reliquary_clasp', pouchClaspGeo, matTrim, false);
    pouchClasp.position.set(hipPouchPos[0] - 0.036 * S, hipPouchPos[1] - 0.026 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // ---- Front Heraldic Tabard & Hip Tassets ----
    const tabardGeo = makeSubdividedSheet(0.165 * S, 0.28 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
        curveZ: 0.028 * S, wrapCurvX: 0.55, centered: false
    });
    const tabardMesh = markNamedPart(makeMesh('paladin_tabard_front', tabardGeo, matCloth));
    tabardMesh.position.set(0, 0.055 * S, pelvisD * 0.5 + 0.024 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    mountSurfaceDecal('tabard_heraldry_decal', tabardMesh, matTabardDecal, [0.125 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.12 * S, 0.17 * S, 0.016 * S, 1.8, 0.8, { oval: 0.45 }), 0.10);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matPlate);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.006 * S), -0.03 * S, 0.015 * S);
        tasset.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.16);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();

        const tassetRimGeo = makeRoundedBox(0.014 * S, 0.13 * S, 0.095 * S, 0.004 * S, 2, 2.3);
        const tassetRim = makeMesh(`hip_tasset_trim_${side}`, tassetRimGeo, matTrim, false);
        tassetRim.position.set(sgn * (pelvisW * 0.5 + 0.016 * S), -0.03 * S, 0.015 * S);
        trunk.hipsPivot.add(tassetRim);
        tassetRimGeo.dispose();
    }

    // ---- Neck Bridge & Sculpted Gorget Collar ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0.064 * S, 0.0],
        [0.096 * S, 0.0],
        [0.092 * S, 0.022 * S],
        [0.082 * S, 0.048 * S],
        [0.064 * S, 0.048 * S],
        [0.064 * S, 0.0]
    ], 18);
    const gorgetMesh = markNamedPart(makeMesh('paladin_gorget', gorgetGeo, matPlate));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.020 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const gorgetRimGeo = new THREE.TorusGeometry(0.084 * S, 0.008 * S, 8, 20);
    const gorgetRim = makeMesh('paladin_gorget_rim', gorgetRimGeo, matTrim, false);
    gorgetRim.rotation.x = Math.PI * 0.5;
    gorgetRim.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.026 * S), 0);
    trunk.upperTorsoHost.add(gorgetRim);
    gorgetRimGeo.dispose();

    // ---- Head, Eyes, Blush, Facial Morphs & Hair ----
    const headMesh = markNamedPart(makeMesh('paladin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.012 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle !== 'visored_helm',
        underHelmet: headgearStyle === 'visored_helm'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // ---- Headgear Variants (`visored_helm` | `open_circlet` | `bare_head`) ----
    if (headgearStyle === 'visored_helm') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 1.13,
            crownExpand: 1.16,
            sideExpand: 1.13,
            backExpand: 1.14,
            wallThick: 0.014 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 24,
            faceBotElevDeg: -26,
            crownRidge: 0.024 * S,
            napeDropDeg: 26,
            browOverhang: 0.016 * S,
            chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('paladin_helm', helmGeo, matPlate));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Hinged Flip-Up Visor (`visor_pivot` -> `visor_offset`)
        const visorPivotLocal = [0, L.headH * 0.50, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.26, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'riot_shield',
            visorThick: 0.012 * S,
            pivotOrigin: [0, L.headH * 0.04, 0.018 * S]
        }), 0.12);
        visorOffset.add(markNamedPart(makeMesh('paladin_visor', visorGeo, matTrim)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pTemple = evalVinylHeadPoint(L.headH, sgn * 86, 10, 0.032 * S);
            const hingeGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 10);
            const hingeCap = makeMesh(`visor_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matTrim, false);
            hingeCap.rotation.z = Math.PI * 0.5;
            hingeCap.position.set(pTemple[0], L.headH * 0.46 + pTemple[1], pTemple[2]);
            trunk.headPivot.add(hingeCap);
            hingeGeo.dispose();
        }

        const pCrownFwd = evalVinylHeadPoint(L.headH, 0, 62, 0.044 * S);
        const pCrownTop = evalVinylHeadPoint(L.headH, 0, 90, 0.072 * S);
        const pCrownAft = evalVinylHeadPoint(L.headH, 180, 52, 0.088 * S);
        const pNapeTip = evalVinylHeadPoint(L.headH, 180, 8, 0.105 * S);
        const plumeGeo = makeTaperedTube([
            [0, L.headH * 0.46 + pCrownFwd[1], pCrownFwd[2]],
            [0, L.headH * 0.46 + pCrownTop[1], pCrownTop[2]],
            [0, L.headH * 0.46 + pCrownAft[1], pCrownAft[2]],
            [0, L.headH * 0.46 + pNapeTip[1], pNapeTip[2]]
        ], [0.022 * S, 0.044 * S, 0.052 * S, 0.014 * S], 14, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0], aspect: 0.48
        });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_crest_plume', plumeGeo, matPlume)));
        plumeGeo.dispose();
    } else if (headgearStyle === 'open_circlet') {
        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.022 * S);
            bandPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(bandPts, 0.012 * S, 24, 8, { profile: 'strap', closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('paladin_circlet', circletGeo, matTrim)));
        circletGeo.dispose();

        const pBrow = evalVinylHeadPoint(L.headH, 0, 28, 0.028 * S);
        const gemCrownGeo = makeBeveledExtrude([
            [0, 0.030 * S], [0.020 * S, 0], [0, -0.024 * S], [-0.020 * S, 0]
        ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const gemCrown = makeMesh('circlet_sun_gem', gemCrownGeo, matGem, false);
        gemCrown.position.set(pBrow[0], L.headH * 0.46 + pBrow[1], pBrow[2]);
        trunk.headPivot.add(gemCrown);
        gemCrownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pEar = evalVinylHeadPoint(L.headH, sgn * 88, 22, 0.024 * S);
            const wingGeo = makeBeveledExtrude([
                [0, 0], [0.014 * S, 0.068 * S], [-0.048 * S, 0.082 * S], [-0.028 * S, 0.024 * S]
            ], 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 });
            const wingMesh = makeMesh(`circlet_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim, false);
            wingMesh.position.set(pEar[0], L.headH * 0.46 + pEar[1], pEar[2]);
            trunk.headPivot.add(wingMesh);
            wingGeo.dispose();
        }
    }

    // ---- Skinned Arms, Gauntlets, Mitten Hands & Articulated Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matMail, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.78,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matPlate));
        rerebraceGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.90,
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_vambrace_${side}`, vambraceGeo, matPlate)));
        vambraceGeo.dispose();

        const couterGeo = makeRoundedBox(0.054 * S, 0.056 * S, 0.048 * S, 0.016 * S, 2, 2.4);
        const couter = makeMesh(`elbow_couter_${side}`, couterGeo, matTrim);
        couter.position.set(sgn * 0.016 * S, -0.012 * S, -0.036 * S);
        arm.lowerAttachFrame.add(couter);
        couterGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPlate, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.155 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.06, pW), 1.4 / Math.max(0.06, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matPlate));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.84, 0.020 * S, pH * 0.96, 0.008 * S, 2, 2.3);
            const pRim = makeMesh(`pauldron_rim_${side}`, pRimGeo, matTrim);
            pRim.rotation.set(0, 0, -sgn * 0.44);
            pRim.position.set(sgn * (pW * 0.38), 0.040 * S, 0);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeBeveledExtrude([
                    [0, 0], [sgn * 0.075 * S, 0.068 * S], [sgn * 0.024 * S, 0.095 * S], [-sgn * 0.012 * S, 0.032 * S]
                ], 0.020 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
                const crest = makeMesh(`pauldron_crest_${side}`, crestGeo, matTrim);
                crest.position.set(sgn * (pW * 0.24), 0.048 * S, 0);
                pPivot.add(crest);
                crestGeo.dispose();

                const pGemGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.4);
                const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
                pGem.position.set(sgn * (pW * 0.52), 0.018 * S, 0);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    // ---- Skinned Legs, Knee Poleyns & Armored Sabatons (Heavy Plate Limits -30%) ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matMail, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-24, 24], y: [-15, 15], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 95] }
        });

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.80,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matPlate));
        cuisseGeo.dispose();

        const poleynGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.072 * S, 0.056 * S, 0.020 * S, 2, 2.4), 0.12);
        const poleyn = makeMesh(`knee_poleyn_${side}`, poleynGeo, matTrim);
        poleyn.position.set(0, -0.008 * S, 0.044 * S);
        leg.lowerAttachFrame.add(poleyn);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matPlate, sole: matLeather, hardware: matTrim
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Role-Conditional Skinned Paladin Cape (After All Outer Garments) ----
    if (pauldronsTier >= 2 && roleProfile.recommendCape !== false) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.70 * S, flareZ: -0.10 * S,
            claspMat: matTrim, shoulderStrap: true
        });
    }

    // ---- Standard & Role Sockets + Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_paladin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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