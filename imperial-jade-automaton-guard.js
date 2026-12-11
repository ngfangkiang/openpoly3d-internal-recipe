// Asset: imperial_jade_automaton_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Imperial Jade Automaton Guard — Vinyl Chibi Biped Humanoid with Clockwork Dorsal Gear, Layered Jade Lamellar Armor & 3 Headgear Modes

export const meta = {
    id: 'imperial_jade_automaton_guard',
    name: 'Imperial Jade Automaton Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'clockwork_core'],
    sceneTags: ['character', 'paladin', 'knight', 'automaton', 'jade', 'imperial', 'ancient_china', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celadon_jade', options: ['celadon_jade', 'obsidian_gilt', 'cinnabar_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'imperial_crest', options: ['imperial_crest', 'sealed_visor', 'ceremonial_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Sentinel', values: { colorway: 'celadon_jade', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'imperial_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard Scout', values: { colorway: 'celadon_jade', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'ceremonial_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Palace Juggernaut', values: { colorway: 'cinnabar_lacquer', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'imperial_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spirit-Lit Nightwatch', values: { colorway: 'obsidian_gilt', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'sealed_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Envoy', values: { colorway: 'cinnabar_lacquer', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'ceremonial_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['imperial_jade_halberd', 'celadon_dragon_buckler', 'imperial_palace_lantern', 'ancient_china_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celadon_jade', 'obsidian_gilt', 'cinnabar_lacquer'], 'celadon_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['imperial_crest', 'sealed_visor', 'ceremonial_crown'], 'imperial_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        celadon_jade: {
            jade: '#4D9A7C', frame: '#333A42', brass: '#D8A648',
            silk: '#B8343E', face: '#D9E6DC', hair: '#262A34', core: '#00E5B8'
        },
        obsidian_gilt: {
            jade: '#36404A', frame: '#242930', brass: '#E4B854',
            silk: '#2F528F', face: '#CFE0D8', hair: '#232732', core: '#00E5FF'
        },
        cinnabar_lacquer: {
            jade: '#A93732', frame: '#3B322C', brass: '#DFB052',
            silk: '#2E7D6B', face: '#EDE2D0', hair: '#2D2420', core: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.celadon_jade;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        dorsalPackD: 0.085 * S, dorsalPackW: 0.18 * S, dorsalPackH: 0.21 * S
    });

    const matJade = makeMat('mat_jade_armor', 'primary_surface', {
        color: pal.jade, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16, aoBottom: 0.78
    });
    const matFrame = makeMat('mat_automaton_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.14, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_imperial_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matSilk = makeMat('mat_imperial_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFace = makeMat('mat_porcelain_face', 'organic_skin', {
        color: pal.face, roughness: 0.44, metalness: 0.04
    });
    const matHair = makeMat('mat_char_hair', 'stone_mineral', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matCore = makeMat('mat_spirit_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVisor = makeMat('mat_jade_visor', 'glass_clear', {
        color: pal.jade, roughness: 0.12, metalness: 0.38,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matWadangDecal = makeCanvasDecal('decal_chest_wadang', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.jade, primaryColor: pal.brass, accentColor: coreHex, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celadon_jade;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_jade_armor) matByName.mat_jade_armor.color.set(p.jade);
        if (matByName.mat_automaton_frame) matByName.mat_automaton_frame.color.set(p.frame);
        if (matByName.mat_imperial_brass) matByName.mat_imperial_brass.color.set(p.brass);
        if (matByName.mat_imperial_silk) matByName.mat_imperial_silk.color.set(p.silk);
        if (matByName.mat_porcelain_face) matByName.mat_porcelain_face.color.set(p.face);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_spirit_core) {
            matByName.mat_spirit_core.color.set(c);
            setDayEmissive(matByName.mat_spirit_core, c, 0.32);
            setNightEmissive(matByName.mat_spirit_core, c, 1.45);
        }
        if (matByName.mat_jade_visor) {
            matByName.mat_jade_visor.color.set(p.jade);
            setDayEmissive(matByName.mat_jade_visor, c, 0.18);
            setNightEmissive(matByName.mat_jade_visor, c, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & armored abdomen
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matFrame);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFrame));
    trunk.torsoPivot.add(torsoMesh);

    // Layer 1: Imperial silk under-tunic
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matSilk)));
    tunicGeo.dispose();

    // Layer 2: Sculpted Jade Cuirass
    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('jade_cuirass', cuirassGeo, matJade));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Lamellar brass ribs (non-stacking trim bands)
    for (const [idx, yFrac] of [0.34, 0.44].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.016 * S, ribY + 0.016 * S, {
            isTrimBand: true, thickness: 0.010 * S, registerLayer: false
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`lamellar_rib_${idx + 1}`, ribGeo, matBrass)));
        ribGeo.dispose();
    }

    // Layer 3: Imperial Waist Obi & Buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('imperial_belt', beltGeo, matBrass)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const beltGem = makeMesh('belt_jade_gem', beltGemGeo, matCore, false);
    beltGem.rotation.x = Math.PI * 0.5;
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    // Chest Spirit-Jade Core + Wadang Medallion Decal
    const chestCoreY = L.torsoH * 0.72;
    const chestPos = torsoSpec.evalOuterSurfaceAt(chestCoreY, 0, 0.006 * S);
    const rCore = 0.044 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [rCore * 1.24, -0.012 * S], [rCore * 1.28, 0.004 * S],
        [rCore * 1.06, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const coreBezel = makeMesh('chest_core_bezel', coreBezelGeo, matBrass);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2]);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestPos[0], trunk.toUpperTorsoY(chestPos[1]), chestPos[2] + 0.010 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const coreDiscGeo = makeLatheProfile([
        [0, -0.006 * S], [rCore * 0.96, -0.006 * S], [rCore * 0.96, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const coreDisc = markNamedPart(makeMesh('chest_jade_core', coreDiscGeo, matCore, false));
    coreDisc.rotation.x = Math.PI * 0.5;
    corePivot.add(coreDisc);
    coreDiscGeo.dispose();

    const wadangDiam = rCore * 1.72;
    mountSurfaceDecal('chest_wadang_decal', coreDisc, matWadangDecal, [wadangDiam, wadangDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
    });

    // Hero Asymmetry #1: Diagonal Imperial Bandolier Strap + Left Hip Jade Talisman Pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.004 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.006 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('asymmetric_bandolier', bandolierGeo, matSilk)));
    bandolierGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.088 * S, 0.068 * S, 0.014 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_talisman_pouch_l', pouchGeo, matJade));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1] - 0.02 * S, hipPouchPos[2]);
    hipPouch.rotation.z = -0.14;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.060 * S, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(hipPouchPos[0], hipPouchPos[1] + 0.016 * S, hipPouchPos[2]);
    pouchClasp.rotation.z = -0.14;
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Back-3/4 Focal Anchor: Clockwork Automaton Dorsal Gear Pack
    const backAnchorZ = -(L.torsoD * 0.5 + 0.014 * S);
    const dorsalY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const dorsalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dorsalPackW, L.dorsalPackH, L.dorsalPackD, 0.022 * S, 2, 2.4, 0.92), 0.10);
    const dorsalPack = markNamedPart(makeMesh('dorsal_clockwork_pack', dorsalGeo, matFrame));
    dorsalPack.position.set(0, dorsalY, backAnchorZ - L.dorsalPackD * 0.36);
    trunk.upperTorsoHost.add(dorsalPack);
    dorsalGeo.dispose();

    const dorsalRimGeo = makeRoundedBox(L.dorsalPackW * 1.06, 0.024 * S, L.dorsalPackD * 0.88, 0.008 * S, 2, 2.4);
    const dorsalRim = makeMesh('dorsal_pack_cap', dorsalRimGeo, matBrass);
    dorsalRim.position.set(0, dorsalY + L.dorsalPackH * 0.46, backAnchorZ - L.dorsalPackD * 0.36);
    trunk.upperTorsoHost.add(dorsalRim);
    dorsalRimGeo.dispose();

    const dorsalGearPivot = mountPivotAtLocal('dorsal_gear_pivot', trunk.upperTorsoHost, [0, dorsalY, backAnchorZ - L.dorsalPackD * 0.84], {
        role: 'clockwork_gear', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rGear = 0.066 * S;
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, rGear, rGear * 0.76, 0.45), 0.018 * S, 0.004 * S, { axis: 'z' }), 0.14);
    const gearMesh = markNamedPart(makeMesh('dorsal_brass_gear', gearGeo, matBrass));
    gearMesh.position.set(0, 0, -0.008 * S);
    dorsalGearPivot.add(gearMesh);
    gearGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.012 * S], [rGear * 0.36, -0.012 * S], [rGear * 0.36, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const gearHub = makeMesh('dorsal_gear_hub', gearHubGeo, matCore, false);
    gearHub.rotation.x = Math.PI * 0.5;
    gearHub.position.set(0, 0, -0.014 * S);
    dorsalGearPivot.add(gearHub);
    gearHubGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ventGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        const vent = makeMesh(`dorsal_spirit_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matCore, false);
        vent.position.set(sgn * (L.dorsalPackW * 0.42), dorsalY + 0.015 * S, backAnchorZ - L.dorsalPackD * 0.52);
        trunk.upperTorsoHost.add(vent);
        ventGeo.dispose();
    }

    // Skinned Imperial Front & Rear Tassets + Rigid Side Hip Armor Plates
    const tassetFrontPivot = makeBonePivot('tasset_front_pivot', trunk.hipsPivot, [0, 0.055 * S, pelvisD * 0.5 + 0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 18], z: [-15, 15] }
    });
    const tassetFrontGeo = makeSubdividedSheet(0.145 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.12, curveZ: 0.028 * S, wrapCurvX: 1.2, centered: false
    });
    const tassetFrontRig = bindAutoSkinByAxis('tasset_front', tassetFrontGeo, matSilk, {
        boneCount: 2, bonePrefix: 'tasset_front', axis: 'y', invert: true, pinRoot: true, parent: tassetFrontPivot
    });
    tassetFrontGeo.dispose();
    for (const b of tassetFrontRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 18], z: [-12, 12] } });
    }

    const tassetRearPivot = makeBonePivot('tasset_rear_pivot', trunk.hipsPivot, [0, 0.055 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 42], z: [-15, 15] }
    });
    const tassetRearGeo = makeSubdividedSheet(0.17 * S, 0.28 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.90, bottomWidthRatio: 1.22, curveZ: -0.042 * S, wrapCurvX: -1.1, centered: false
    });
    const tassetRearRig = bindAutoSkinByAxis('tasset_rear', tassetRearGeo, matSilk, {
        boneCount: 2, bonePrefix: 'tasset_rear', axis: 'y', invert: true, pinRoot: true, parent: tassetRearPivot
    });
    tassetRearGeo.dispose();
    for (const b of tassetRearRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 34], z: [-12, 12] } });
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.12 * S, 0.16 * S, 0.016 * S, 2.2 / (0.12 * S), 0.6 / (0.16 * S), { oval: 0.35 }), 0.12);
        const sidePlate = makeMesh(`hip_tasset_plate_${tag}`, sidePlateGeo, matJade);
        sidePlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.18);
        sidePlate.position.set(sgn * (pelvisW * 0.5 + 0.016 * S), -0.025 * S, 0);
        trunk.hipsPivot.add(sidePlate);
        sidePlateGeo.dispose();
    }

    // Segmented Automaton Neck & Jade Gorget Collar
    const rNeck = 0.056 * S;
    const neckGeo = makeLatheProfile([
        [0, 0], [rNeck * 1.12, 0], [rNeck * 1.10, 0.026 * S], [rNeck * 0.96, 0.036 * S],
        [rNeck * 1.06, 0.052 * S], [rNeck * 0.94, 0.068 * S], [rNeck * 1.04, 0.088 * S],
        [rNeck * 0.96, 0.115 * S], [0, 0.115 * S]
    ], 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matFrame);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.03 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0], [rNeck * 1.65, 0], [rNeck * 1.82, 0.018 * S], [rNeck * 1.52, 0.038 * S],
        [rNeck * 1.24, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gorgetMesh = markNamedPart(makeMesh('neck_gorget_collar', gorgetGeo, matBrass));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Eyes, 6-Channel Facial Morphs & Brow Seal
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFace));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.face, skinMat: matFace
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFace, lip: matBrass, nose: matFace }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Forehead Jade Seal Jewel (clear of eye equator)
    const browPt = evalVinylHeadPoint(L.headH, 0, 26, 0.002 * S);
    const browGemGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const browGem = makeMesh('forehead_jade_seal', browGemGeo, matCore, false);
    browGem.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
    trunk.headPivot.add(browGem);
    browGemGeo.dispose();

    // Headgear Modes (Structure Knob)
    if (headgearStyle === 'imperial_crest') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'topknot', matHair, { underHelmet: true, hasTail: false, claspMat: matBrass });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', faceOpenHalfWDeg: 52, faceTopElevDeg: 28, faceBotElevDeg: -38,
            crownRidge: 0.018 * S, browPeak: 0.016 * S, napeFlare: 0.018 * S, wallThick: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('imperial_combat_helm', helmGeo, matJade));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Crown Brass Finial Spire
        const spireGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.038 * S, 0.024 * S], [0.024 * S, 0.056 * S],
            [0.032 * S, 0.072 * S], [0.012 * S, 0.115 * S], [0, 0.125 * S]
        ], 14);
        const spireMesh = markNamedPart(makeMesh('helm_crown_spire', spireGeo, matBrass));
        spireMesh.position.set(0, headCenterY + L.headH * 0.50, -0.008 * S);
        trunk.headPivot.add(spireMesh);
        spireGeo.dispose();

        // Hero Asymmetry #2: Sweeping Crimson Silk Plume to Left-Rear
        const plumeGeo = makeTaperedTube([
            [0, headCenterY + L.headH * 0.59, -0.012 * S],
            [0.055 * S, headCenterY + L.headH * 0.64, -0.075 * S],
            [0.125 * S, headCenterY + L.headH * 0.54, -0.155 * S],
            [0.175 * S, headCenterY + L.headH * 0.36, -0.215 * S]
        ], [0.014 * S, 0.032 * S, 0.026 * S, 0.006 * S], 14, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('helm_silk_plume', plumeGeo, matSilk)));
        plumeGeo.dispose();

        // Ear Brass Medallions
        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.018 * S);
            const earGeo = makeLatheProfile([
                [0, -0.010 * S], [0.046 * S, -0.010 * S], [0.046 * S, 0.008 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
            ], 14);
            const earDisc = makeMesh(`helm_ear_medallion_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBrass);
            earDisc.rotation.z = -sgn * Math.PI * 0.5;
            earDisc.position.set(earPt[0], headCenterY + earPt[1], earPt[2]);
            trunk.headPivot.add(earDisc);
            earGeo.dispose();
        }
    } else if (headgearStyle === 'sealed_visor') {
        const helmCfg = {
            style: 'eva_helmet', faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -32,
            crownRidge: 0.016 * S, wallThick: 0.015 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('imperial_sealed_helm', helmGeo, matJade));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, headCenterY + 0.04 * S, 0.02 * S], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', keelRidge: 0.014 * S, pivotOrigin: [0, 0.04 * S, 0.02 * S]
        });
        visorPivot.add(markNamedPart(makeMesh('imperial_jade_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        const crestPts = [[0, 0], [0.075 * S, 0.018 * S], [0.055 * S, 0.068 * S], [-0.045 * S, 0.056 * S], [-0.085 * S, 0.012 * S]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.022 * S, 0.005 * S, { axis: 'x' }), 0.12);
        const crestMesh = markNamedPart(makeMesh('sealed_helm_crest', crestGeo, matBrass));
        crestMesh.position.set(0, headCenterY + L.headH * 0.48, 0.01 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.022 * S);
            const podGeo = makeRoundedBox(0.032 * S, 0.064 * S, 0.068 * S, 0.010 * S, 2, 2.4);
            const pod = makeMesh(`helm_sensor_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matBrass);
            pod.position.set(podPt[0], headCenterY + podPt[1], podPt[2]);
            trunk.headPivot.add(pod);
            podGeo.dispose();
        }
    } else {
        const hairTopknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { hasTail: true, claspMat: matBrass });
        hairTopknot.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairTopknot.group);

        const rCrown = L.headRx * 0.88;
        const crownBandGeo = makeLatheProfile([
            [rCrown * 0.90, 0], [rCrown * 1.04, 0], [rCrown * 1.08, 0.042 * S],
            [rCrown * 0.96, 0.054 * S], [rCrown * 0.88, 0.048 * S], [rCrown * 0.90, 0]
        ], 18);
        const crownBand = markNamedPart(makeMesh('ceremonial_guan_band', crownBandGeo, matBrass));
        crownBand.position.set(0, headCenterY + L.headH * 0.34, -0.008 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const frontCrestPts = [
            [-0.068 * S, 0], [0.068 * S, 0], [0.056 * S, 0.052 * S],
            [0.024 * S, 0.092 * S], [0, 0.112 * S], [-0.024 * S, 0.092 * S], [-0.056 * S, 0.052 * S]
        ];
        const frontCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontCrestPts, 0.018 * S, 0.004 * S, { axis: 'z' }), 0.14);
        const frontCrest = markNamedPart(makeMesh('guan_front_diadem', frontCrestGeo, matBrass));
        frontCrest.position.set(0, headCenterY + L.headH * 0.37, L.headRz * 0.86);
        trunk.headPivot.add(frontCrest);
        frontCrestGeo.dispose();

        const hairpinGeo = makeLatheProfile([
            [0, -0.145 * S], [0.014 * S, -0.140 * S], [0.008 * S, -0.115 * S],
            [0.008 * S, 0.115 * S], [0.014 * S, 0.140 * S], [0, 0.145 * S]
        ], 10);
        const hairpin = makeMesh('guan_jade_hairpin', hairpinGeo, matJade);
        hairpin.rotation.z = Math.PI * 0.5;
        hairpin.position.set(0, headCenterY + L.headH * 0.54, -0.045 * S);
        trunk.headPivot.add(hairpin);
        hairpinGeo.dispose();
    }

    // Skinned Arms, Bracers, Pauldrons (Tier 1-3) & Armored Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.84, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_sleeve_${side}`, sleeveGeo, matJade));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`jade_bracer_${side}`, bracerGeo, matJade)));
        bracerGeo.dispose();

        const elbowGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.066 * S, 0.014 * S, 2.6 / (0.072 * S), 1.8 / (0.066 * S), { oval: 0.78 }), 0.12);
        const elbowCap = makeMesh(`elbow_guard_${side}`, elbowGeo, matBrass);
        elbowCap.position.set(0, -0.012 * S, -0.056 * S);
        elbowCap.rotation.y = Math.PI;
        arm.lowerAttachFrame.add(elbowCap);
        elbowGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBrass, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeCurvedPatch(0.095 * S, 0.092 * S, 0.016 * S, 2.8 / (0.095 * S), 1.6 / (0.092 * S), { oval: 0.75 });
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matBrass);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
            capMesh.position.set(sgn * 0.022 * S, 0.018 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.132 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / pW, 1.4 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matJade));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const bossGeo = makeLatheProfile([
                [0, 0], [0.028 * S, 0], [0.026 * S, 0.012 * S], [0.014 * S, 0.020 * S], [0, 0.022 * S]
            ], 12);
            const boss = makeMesh(`pauldron_boss_${side}`, bossGeo, matBrass);
            boss.rotation.z = -sgn * 0.55;
            boss.position.set(sgn * (pW * 0.44), 0.034 * S, 0);
            pPivot.add(boss);
            bossGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, pH * 0.72, 0.018 * S, 2.6 / (pW * 0.88), 1.3 / (pH * 0.72), { oval: 0.55 }), 0.12);
                const tier2Mesh = makeMesh(`pauldron_lamellar_${side}`, tier2Geo, matBrass);
                tier2Mesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                tier2Mesh.position.set(sgn * (pW * 0.62), -0.042 * S, 0);
                pPivot.add(tier2Mesh);
                tier2Geo.dispose();
            }
        }
    }

    // Skinned Legs (Armor-Aware 30% Tightened Limits), Greaves, Knee Guards & Imperial Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] }
        };
        const lowerSpec = {
            ...leg.jointSpecs.lower,
            limitsDeg: { x: [0, 92] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, lowerSpec);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matJade));
        cuisseGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`jade_greave_${side}`, greaveGeo, matJade)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.084 * S, 0.016 * S, 2.5 / (0.088 * S), 1.8 / (0.084 * S), { oval: 0.76 }), 0.14);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeGuard.position.set(0, -0.008 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matJade, sole: matFrame, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Mandatory Humanoid Sockets + Paladin Hip Sheath Extension
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, dorsalY, backAnchorZ - L.dorsalPackD * 0.92], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.dorsalPackD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.036 * S, 0.02 * S, -0.02 * S], [0.22, 0, -0.14], {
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