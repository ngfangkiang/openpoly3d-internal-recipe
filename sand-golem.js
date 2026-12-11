// Asset: sand_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi sandstone golem with runic chest core, tilted back obelisk & articulated boulder pauldrons
// Rig: biped_humanoid (11-Joint Golden Skeleton + standard_15 ready + core_pivot + pauldron_l/r_pivot)

export const meta = {
    id: 'sand_golem',
    name: 'Sand Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'golem', 'monster', 'desert', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_sandstone', options: ['dune_sandstone', 'obsidian_basalt', 'oasis_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.32, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sandstone_crown', options: ['none', 'sandstone_crown', 'obelisk_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dune Guardian', values: { colorway: 'dune_sandstone', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'sandstone_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sandling Scout', values: { colorway: 'dune_sandstone', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Oasis Colossus', values: { colorway: 'oasis_jade', accentColor: '#3FB950', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'obelisk_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Basalt', values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'sandstone_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sun Obelisk', values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', buildWidth: 1.15, pauldronsTier: 2, headgearStyle: 'obelisk_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_rune_maul', 'sandstone_tower_shield', 'arid_obelisk_shrine', 'dune_scarab_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_sandstone', 'obsidian_basalt', 'oasis_jade'], 'dune_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'sandstone_crown', 'obelisk_crest'], 'sandstone_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        dune_sandstone: { sand: '#DFBE86', trim: '#9B6B43', cloth: '#8B4A32', dark: '#544234', metal: '#D4A24C', core: '#00E5FF' },
        obsidian_basalt: { sand: '#5D626E', trim: '#3D424D', cloth: '#6D352C', dark: '#272B33', metal: '#C89B4B', core: '#FF9E2C' },
        oasis_jade: { sand: '#C7B893', trim: '#6C7D69', cloth: '#2F6F5E', dark: '#3A453F', metal: '#E2B857', core: '#3FB950' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.dune_sandstone;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.46 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.47 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSand = makeMat('mat_golem_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_golem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_golem_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_golem_dark', 'primary_surface', {
        color: pal.dark, roughness: 0.90, metalness: 0.03, microKind: 'stone', aoBottom: 0.72
    });
    const matBrass = makeMat('mat_golem_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matChestRune = makeCanvasDecal('mat_golem_chest_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.dark, primaryColor: pal.metal, accentColor: coreHex, transparentBg: false
        });
    }, {
        size: 512, clipCircle: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matBackSunburst = makeCanvasDecal('mat_golem_back_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.dark, primaryColor: pal.metal, accentColor: coreHex, transparentBg: false
        });
    }, {
        size: 512, clipCircle: true, roughness: 0.38, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.10,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_sandstone;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_sand) matByName.mat_golem_sand.color.set(p.sand);
        if (matByName.mat_golem_trim) matByName.mat_golem_trim.color.set(p.trim);
        if (matByName.mat_golem_cloth) matByName.mat_golem_cloth.color.set(p.cloth);
        if (matByName.mat_golem_dark) matByName.mat_golem_dark.color.set(p.dark);
        if (matByName.mat_golem_brass) matByName.mat_golem_brass.color.set(p.metal);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(cHex);
            setDayEmissive(matByName.mat_golem_core, cHex, 0.30);
            setNightEmissive(matByName.mat_golem_core, cHex, 1.45);
        }
        if (matByName.mat_golem_chest_rune) {
            setDayEmissive(matByName.mat_golem_chest_rune, cHex, 0.12);
            setNightEmissive(matByName.mat_golem_chest_rune, cHex, 0.75);
        }
        if (matByName.mat_golem_back_sunburst) {
            setDayEmissive(matByName.mat_golem_back_sunburst, cHex, 0.10);
            setNightEmissive(matByName.mat_golem_back_sunburst, cHex, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.86
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisWrap = makeMesh(
        'pelvis_wrap',
        makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0),
        matTrim
    );
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);

    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matSand));
    trunk.torsoPivot.add(torsoMesh);

    const sashShell = markNamedPart(makeMesh(
        'golem_desert_sash',
        makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.52, { clearance: 0.014 * S, thickness: 0.015 * S, hemFlare: 0.024 * S }),
        matCloth
    ));
    trunk.torsoPivot.add(sashShell);

    const chestArmor = markNamedPart(makeMesh(
        'golem_chest_slab',
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.024 * S }),
        matTrim
    ));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);

    const beltMesh = makeMesh(
        'golem_waist_belt',
        makeConformedGarmentShell(torsoSpec, 0.07 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S }),
        matDark
    );
    trunk.torsoPivot.add(beltMesh);

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh(
        'golem_belt_buckle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12),
        matBrass
    );
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.42, 0.016 * S);
    const hipPouch = markNamedPart(makeMesh(
        'golem_hip_pouch_l',
        makeRoundedBox(0.064 * S, 0.088 * S, 0.048 * S, 0.014 * S, 2, 2.4),
        matCloth
    ));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.set(0, Math.PI * 0.42, -0.08);
    trunk.torsoPivot.add(hipPouch);

    const pouchClasp = makeMesh(
        'golem_hip_pouch_clasp',
        makeRoundedBox(0.026 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.5),
        matBrass
    );
    pouchClasp.position.set(0, 0.012 * S, 0.022 * S);
    hipPouch.add(pouchClasp);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.24, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.12 * S, -Math.PI * 0.36, 0.006 * S);
    const chestStrap = markNamedPart(makeMesh(
        'golem_rune_bandolier',
        makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
            mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
        }),
        matBrass
    ));
    trunk.torsoPivot.add(chestStrap);

    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal(
        'core_pivot',
        trunk.upperTorsoHost,
        [chestFrontPt[0], trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2]],
        { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] } }
    );

    const rCoreBezel = 0.068 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [rCoreBezel, -0.014 * S], [rCoreBezel * 1.06, 0.004 * S],
        [rCoreBezel * 0.88, 0.016 * S], [0, 0.016 * S]
    ], 12);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = markNamedPart(makeMesh('golem_core_bezel', coreBezelGeo, matBrass));
    corePivot.add(coreBezel);

    const coreDiscGeo = new THREE.CylinderGeometry(rCoreBezel * 0.80, rCoreBezel * 0.80, 0.014 * S, 16);
    coreDiscGeo.rotateX(Math.PI * 0.5);
    const coreDisc = makeMesh('golem_chest_medallion', coreDiscGeo, matDark);
    coreDisc.position.set(0, 0, 0.012 * S);
    corePivot.add(coreDisc);
    mountSurfaceDecal('decal_chest_rune', coreDisc, matChestRune, [rCoreBezel * 1.44, rCoreBezel * 1.44], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16);
    coreCrystalGeo.scale(0.88, 1.25, 0.65);
    const coreCrystal = markNamedPart(makeMesh('golem_core_crystal', coreCrystalGeo, matCore));
    coreCrystal.position.set(0, 0, 0.026 * S);
    corePivot.add(coreCrystal);

    for (const sgn of [-1, 1]) {
        const chestBoulder = makeMesh(
            `golem_pectoral_rock_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.044 * S, 0.016 * S, 2, 2.2), 0.10),
            matSand
        );
        chestBoulder.position.set(sgn * (0.115 * S * buildWidth), trunk.toUpperTorsoY(L.torsoH * 0.78), chestFrontPt[2] - 0.026 * S);
        chestBoulder.rotation.set(0.08, sgn * 0.34, sgn * (0.04 + rand() * 0.04));
        trunk.upperTorsoHost.add(chestBoulder);
    }

    const backPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const obeliskGroup = new THREE.Group();
    obeliskGroup.name = 'golem_back_obelisk_assembly';
    obeliskGroup.position.set(0.012 * S, trunk.toUpperTorsoY(backPt[1] + 0.03 * S), backPt[2] - 0.032 * S);
    obeliskGroup.rotation.set(-0.14, 0.04, -0.07);
    trunk.upperTorsoHost.add(obeliskGroup);

    const obeliskBody = markNamedPart(makeMesh(
        'golem_back_obelisk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.28 * S, 0.082 * S, 0.018 * S, 2, 2.25, 0.78), 0.12),
        matTrim
    ));
    obeliskGroup.add(obeliskBody);

    const obeliskCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.082 * S, 0.092 * S, 4)), 0.14);
    obeliskCapGeo.rotateY(Math.PI * 0.25);
    const obeliskCap = makeMesh('golem_back_obelisk_cap', obeliskCapGeo, matBrass);
    obeliskCap.position.set(0, 0.18 * S, 0);
    obeliskGroup.add(obeliskCap);

    const backDiscGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.014 * S, 16);
    backDiscGeo.rotateX(Math.PI * 0.5);
    const backDisc = makeMesh('golem_back_medallion', backDiscGeo, matDark);
    backDisc.position.set(0, -0.01 * S, -0.040 * S);
    obeliskGroup.add(backDisc);
    mountSurfaceDecal('decal_back_sunburst', backDisc, matBackSunburst, [0.10 * S, 0.10 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const backCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.15);
    backCrystalGeo.scale(0.85, 1.35, 0.65);
    const backCrystal = makeMesh('golem_back_crystal', backCrystalGeo, matCore);
    backCrystal.position.set(0, 0.075 * S, -0.042 * S);
    obeliskGroup.add(backCrystal);

    for (const sx of [-1, 1]) {
        const rivet = makeMesh(
            `golem_back_rivet_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        rivet.position.set(sx * 0.058 * S, -0.095 * S, -0.040 * S);
        obeliskGroup.add(rivet);
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.072 * S, 0.115 * S, 12), matDark);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.106 * S, 0.022 * S], [0.088 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const collarMesh = makeMesh('golem_neck_collar', collarGeo, matBrass);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);

    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matSand));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: coreHex,
            scleraColor: '#2B231E',
            pupilShape: 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.trim,
            skinMat: matSand
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.008 * S);
        const browPlate = makeMesh(
            `golem_brow_ridge_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, 2.2), 0.10),
            matTrim
        );
        browPlate.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browPlate.rotation.set(0.14, sgn * 0.34, -sgn * 0.16);
        trunk.headPivot.add(browPlate);
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSand, nose: matTrim, lip: matDark, oralCavity: matDark, teeth: matBrass
    }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const crownConfigs = [
        { az: 180, el: 48, w: 0.15 * S, h: 0.065 * S, d: 0.065 * S, rz: 0.04 },
        { az: 132, el: 56, w: 0.10 * S, h: 0.056 * S, d: 0.058 * S, rz: -0.18 },
        { az: -132, el: 56, w: 0.10 * S, h: 0.056 * S, d: 0.058 * S, rz: 0.18 }
    ];
    for (const [idx, cfg] of crownConfigs.entries()) {
        const pt = evalVinylHeadPoint(L.headH, cfg.az, cfg.el, 0.004 * S);
        const slab = makeMesh(
            `golem_cranium_plate_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(cfg.w, cfg.h, cfg.d, 0.014 * S, 2, 2.2), 0.10),
            matTrim
        );
        slab.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        slab.rotation.set(-0.22, (cfg.az * Math.PI) / 180, cfg.rz);
        trunk.headPivot.add(slab);
    }

    if (headgearStyle === 'sandstone_crown') {
        const crownBandGeo = makeLatheProfile([
            [0.168 * S, 0], [0.194 * S, 0], [0.204 * S, 0.022 * S], [0.190 * S, 0.044 * S], [0.164 * S, 0.044 * S], [0.168 * S, 0]
        ], 18);
        const crownBand = markNamedPart(makeMesh('golem_crown_band', crownBandGeo, matBrass));
        crownBand.position.set(0, L.headH * 0.78, -0.008 * S);
        crownBand.rotation.set(-0.10, 0, 0);
        trunk.headPivot.add(crownBand);

        const spikeAngles = [0, 44, -44];
        for (const [idx, angDeg] of spikeAngles.entries()) {
            const pt = evalVinylHeadPoint(L.headH, angDeg, 48, 0.012 * S);
            const hSpike = idx === 0 ? 0.095 * S : 0.068 * S;
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, hSpike, 4)), 0.14);
            const spike = makeMesh(`golem_crown_spike_${idx + 1}`, spikeGeo, matBrass);
            spike.position.set(pt[0], pt[1] + L.headH * 0.46 + hSpike * 0.34, pt[2]);
            spike.rotation.set(idx === 0 ? 0.18 : 0.10, (angDeg * Math.PI) / 180, idx === 0 ? 0 : (angDeg > 0 ? -0.22 : 0.22));
            trunk.headPivot.add(spike);
        }

        const gemPt = evalVinylHeadPoint(L.headH, 0, 46, 0.020 * S);
        const crownGem = makeMesh(
            'golem_crown_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16),
            matCore
        );
        crownGem.position.set(gemPt[0], gemPt[1] + L.headH * 0.46, gemPt[2]);
        trunk.headPivot.add(crownGem);
    } else if (headgearStyle === 'obelisk_crest') {
        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.020 * S),
            evalVinylHeadPoint(L.headH, 0, 86, 0.048 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.056 * S),
            evalVinylHeadPoint(L.headH, 180, 24, 0.032 * S)
        ].map(p => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.022 * S, 0.046 * S, 0.042 * S, 0.018 * S], 14, 6, {
            profile: 'blade_lock', aspect: 1.55, widthHint: [1, 0, 0], capEnds: true
        });
        const crestMesh = markNamedPart(makeMesh('golem_obelisk_crest', crestGeo, matTrim));
        trunk.headPivot.add(crestMesh);

        const trimPts = [
            evalVinylHeadPoint(L.headH, 0, 60, 0.032 * S),
            evalVinylHeadPoint(L.headH, 0, 88, 0.062 * S),
            evalVinylHeadPoint(L.headH, 180, 64, 0.068 * S)
        ].map(p => [p[0], p[1] + L.headH * 0.46, p[2]]);
        const crestTrim = makeMesh(
            'golem_obelisk_crest_trim',
            makeTaperedTube(trimPts, [0.010 * S, 0.016 * S, 0.012 * S], 10, 6, {
                profile: 'd_trim', widthHint: [1, 0, 0], capEnds: true
            }),
            matBrass
        );
        trunk.headPivot.add(crestTrim);

        const browGemPt = evalVinylHeadPoint(L.headH, 0, 48, 0.016 * S);
        const crestGem = makeMesh(
            'golem_crest_gem',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), 0.16),
            matCore
        );
        crestGem.position.set(browGemPt[0], browGemPt[1] + L.headH * 0.46, browGemPt[2]);
        trunk.headPivot.add(crestGem);
    }

    const legLimitScale = Math.min(0.80, roleProfile.limitsScale);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSand, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.upperAttachFrame.add(makeMesh(
            `armband_${side}`,
            makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.36, yEndFrac: 0.68, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S }),
            matCloth
        ));

        arm.lowerAttachFrame.add(markNamedPart(makeMesh(
            `gauntlet_${side}`,
            makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.90, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }),
            matTrim
        )));

        const wristRing = makeMesh(
            `wrist_ring_${side}`,
            makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.92, clearance: 0.022 * S, flareTop: 0.004 * S, flareBot: 0.004 * S }),
            matBrass
        );
        arm.lowerAttachFrame.add(wristRing);

        const armGem = makeMesh(
            `gauntlet_rune_${side}`,
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), 0.14),
            matCore
        );
        armGem.position.set(sgn * 0.066 * S, -L.lowerArmLen * 0.52, 0.016 * S);
        arm.lowerAttachFrame.add(armGem);

        if (side === 'l') {
            const spur = makeMesh(
                'gauntlet_spur_l',
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.048 * S, 0.012 * S, 2, 2.2, 0.76), 0.12),
                matBrass
            );
            spur.position.set(0.072 * S, -L.lowerArmLen * 0.34, -0.014 * S);
            spur.rotation.set(0, 0, -0.34);
            arm.lowerAttachFrame.add(spur);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSand, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.155 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.032 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.76 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSand));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);

            const pTrim = makeMesh(
                `pauldron_trim_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.78, 0.026 * S, 0.052 * S, 0.008 * S, 2, 2.3), 0.12),
                matBrass
            );
            pTrim.position.set(sgn * (pW * 0.42), 0.042 * S, 0);
            pTrim.rotation.set(0, 0, -sgn * 0.44);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const topSlab = makeMesh(
                    `pauldron_tier3_slab_${side}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.68, 0.056 * S, 0.115 * S, 0.016 * S, 2, 2.2, 0.82), 0.12),
                    matTrim
                );
                topSlab.position.set(sgn * (pW * 0.28), 0.072 * S, 0);
                topSlab.rotation.set(0, 0, -sgn * 0.30);
                pPivot.add(topSlab);

                const pGem = makeMesh(
                    `pauldron_rune_${side}`,
                    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16),
                    matCore
                );
                pGem.position.set(sgn * (pW * 0.38), 0.108 * S, 0.018 * S);
                pPivot.add(pGem);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSand, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.078 * S, rJoint: 0.064 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-Math.round(55 * legLimitScale), Math.round(45 * legLimitScale)], y: [-20, 20], z: [-22, 22] }
        };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        leg.upperAttachFrame.add(makeMesh(
            `thigh_wrap_${side}`,
            makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.32, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S }),
            matCloth
        ));

        const kneeCap = makeMesh(
            `knee_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.076 * S, 0.042 * S, 0.014 * S, 2, 2.3), 0.12),
            matBrass
        );
        kneeCap.position.set(0, -0.024 * S, 0.066 * S);
        leg.lowerAttachFrame.add(kneeCap);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matDark, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.08 * S, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH * 0.98), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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