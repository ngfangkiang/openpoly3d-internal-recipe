// Asset: iron_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Shading: hybrid
// Blueprint: Vinyl-chibi forged iron guardian with runic core, dorsal furnace & asymmetric vine bandolier

export const meta = {
    id: 'iron_golem',
    name: 'Iron Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'golem', 'construct', 'iron', 'guardian', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'mossy_relic', 'obsidian_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.02, max: 1.32, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'forged_helm', options: ['forged_helm', 'rune_crown', 'open_brow'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Guardian', values: { colorway: 'forged_iron', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'forged_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Construct', values: { colorway: 'forged_iron', accentColor: '', buildWidth: 1.02, pauldronsTier: 1, headgearStyle: 'open_brow', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossus Siege', values: { colorway: 'obsidian_forge', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'forged_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Runic Awakening', values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'rune_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mossy Ancient', values: { colorway: 'mossy_relic', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'rune_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['runic_warhammer', 'forged_tower_shield', 'ancient_forge_anvil', 'dungeon_guardian_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        evalVinylHeadPoint, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'mossy_relic', 'obsidian_forge'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.02, 1.32, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['forged_helm', 'rune_crown', 'open_brow'], 'forged_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        forged_iron: { iron: '#7C8591', darkIron: '#3A414A', brass: '#D4A24C', stone: '#8B929E', moss: '#4C8B48', leather: '#5A3A22', core: '#FF9E2C' },
        mossy_relic: { iron: '#707B76', darkIron: '#363E3B', brass: '#B89454', stone: '#7D8680', moss: '#3F8C46', leather: '#4E3B28', core: '#00E5FF' },
        obsidian_forge: { iron: '#434954', darkIron: '#252932', brass: '#CC7E3B', stone: '#545B66', moss: '#8F3A36', leather: '#3B2820', core: '#FF5A2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.46 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.27 * S,
        hipY: 0.67 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.19 * S, neckLocalY: 0.47 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.24 * S, lowerArmLen: 0.24 * S,
        hipSpreadX: 0.105 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.052 * S,
        rNeck: 0.064 * S, rCore: 0.068 * S, rBolt: 0.012 * S
    });

    const matIron = makeMat('mat_golem_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_golem_dark_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.58, metalness: 0.44, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_golem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32
    });
    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_golem_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCore = makeMat('mat_golem_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35, nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_golem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22);
            ctx.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, w * 0.45);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22, nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_golem_iron) matByName.mat_golem_iron.color.set(p.iron);
        if (matByName.mat_golem_dark_iron) matByName.mat_golem_dark_iron.color.set(p.darkIron);
        if (matByName.mat_golem_brass) matByName.mat_golem_brass.color.set(p.brass);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_leather) matByName.mat_golem_leather.color.set(p.leather);
        if (matByName.mat_golem_core) {
            matByName.mat_golem_core.color.set(cHex);
            setDayEmissive(matByName.mat_golem_core, cHex, 0.35);
            setNightEmissive(matByName.mat_golem_core, cHex, 1.55);
        }
        if (matByName.mat_golem_rune_decal) {
            setDayEmissive(matByName.mat_golem_rune_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_golem_rune_decal, cHex, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.080 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.23 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matDarkIron));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.055 * S, 0.016 * S, 2, 2.4, 0.84), 0.10);
    const codPlate = makeMesh('pelvis_guard', codGeo, matIron);
    codPlate.position.set(0, 0.015 * S, pelvisD * 0.5 + 0.008 * S);
    trunk.hipsPivot.add(codPlate);
    codGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.068 * S, 0.014 * S, 2, 2.4, 0.96);
    const hipPouchL = makeMesh('hip_rune_pouch_l', hipPouchGeo, matLeather);
    hipPouchL.position.set(pelvisW * 0.5 + 0.018 * S, 0.02 * S, 0.02 * S);
    hipPouchL.rotation.z = -0.10;
    trunk.hipsPivot.add(hipPouchL);
    hipPouchGeo.dispose();

    const hipPouchClasp = makeMesh('hip_pouch_clasp_l', makeRoundedBox(0.022 * S, 0.030 * S, 0.024 * S, 0.005 * S, 2, 2.5), matBrass, false);
    hipPouchClasp.position.set(pelvisW * 0.5 + 0.048 * S, 0.032 * S, 0.02 * S);
    trunk.hipsPivot.add(hipPouchClasp);

    const torsoMesh = markNamedPart(makeMesh('golem_torso_chassis', torsoSpec.makeTorsoGeo(), matDarkIron));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.18, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.011 * S, thickness: 0.022 * S, hemFlare: 0.012 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('golem_iron_cuirass', cuirassGeo, matIron));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, yFrac] of [0.28, 0.88].entries()) {
        const bandY = L.torsoH * yFrac;
        const bandGeo = makeConformedGarmentShell(torsoSpec, bandY - 0.018 * S, bandY + 0.018 * S, {
            isTrimBand: true, clearance: 0.006 * S, thickness: 0.012 * S
        });
        const bandMesh = markNamedPart(makeMesh(`torso_brass_band_${idx}`, bandGeo, matBrass));
        bandMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(bandMesh);
        bandGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_waist_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.028 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('golem_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const chestCoreY = L.torsoH * 0.65;
    const chestCorePos = torsoSpec.evalOuterSurfaceAt(chestCoreY, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreBezelGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rCore * 1.18, -0.018 * S], [L.rCore * 1.24, 0.004 * S],
        [L.rCore * 1.06, 0.022 * S], [0, 0.022 * S]
    ], 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = markNamedPart(makeMesh('chest_core_bezel', coreBezelGeo, matStone));
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0));
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matCore, false));
    coreCrystal.position.set(0, 0, 0.022 * S);
    coreCrystal.scale.set(1, 1, 0.58);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    mountSurfaceDecal('chest_rune_medallion', coreBezel, matRuneDecal, [L.rCore * 1.65, L.rCore * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.018 * S, 8);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bMesh = makeMesh(`chest_core_bolt_${i}`, boltGeo, matBrass, false);
        bMesh.position.set(Math.cos(ang) * L.rCore * 1.05, Math.sin(ang) * L.rCore * 1.05, 0.016 * S);
        corePivot.add(bMesh);
    }
    boltGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, -1.15, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('asymmetric_vine_bandolier', bandolierGeo, matMoss));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.62, 0.008 * S);
    const furnaceZ = -(backSlice.rz + 0.036 * S);
    const furnaceGeo = makeRecessedPanel(0.24 * S, 0.24 * S, 0.095 * S, 0.028 * S, 0.026 * S, 0.010 * S, { upAxis: '-z' });
    const furnacePack = markNamedPart(makeMesh('dorsal_furnace_pack', furnaceGeo, matIron));
    furnacePack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), furnaceZ);
    trunk.upperTorsoHost.add(furnacePack);
    furnaceGeo.dispose();

    const dorsalCoreGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const dorsalCore = makeMesh('dorsal_core_vent', dorsalCoreGeo, matCore, false);
    dorsalCore.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), furnaceZ - 0.024 * S);
    trunk.upperTorsoHost.add(dorsalCore);
    dorsalCoreGeo.dispose();

    const ventCapGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.034 * S, 0.068 * S], [0.024 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const vent = makeMesh(`dorsal_exhaust_${idx === 0 ? 'r' : 'l'}`, ventCapGeo, matBrass);
        vent.position.set(sgn * 0.072 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), furnaceZ + 0.006 * S);
        vent.rotation.set(-0.24, 0, -sgn * 0.14);
        trunk.upperTorsoHost.add(vent);
    }
    ventCapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const spY = L.torsoH * (0.24 + i * 0.10);
        const spPos = torsoSpec.evalOuterSurfaceAt(spY, Math.PI, 0.006 * S);
        const spGeo = makeRoundedBox(0.082 * S, 0.044 * S, 0.030 * S, 0.008 * S, 2, 2.4);
        const spMesh = makeMesh(`dorsal_spine_plate_${i}`, spGeo, matBrass);
        spMesh.position.set(spPos[0], trunk.toUpperTorsoY(spPos[1]), spPos[2] - 0.008 * S);
        trunk.upperTorsoHost.add(spMesh);
        spGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.06, 0.12 * S, 12), matDarkIron);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rNeck * 1.38, -0.022 * S], [L.rNeck * 1.46, 0.006 * S],
        [L.rNeck * 1.24, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const gorgetMesh = makeMesh('neck_brass_gorget', gorgetGeo, matBrass);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.005 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matIron));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, scleraColor: '#232830', pupilShape: 'round',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.iron
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matIron, nose: matStone, lip: matDarkIron
    }, { headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line' });

    const cheekPt = evalVinylHeadPoint(L.headH, 46, -15, 0.006 * S);
    const cheekPatchGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const cheekPatch = makeMesh('asymmetric_cheek_weld_l', cheekPatchGeo, matBrass, false);
    cheekPatch.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
    cheekPatch.rotation.set(0.15, 0.65, -0.18);
    trunk.headPivot.add(cheekPatch);
    cheekPatchGeo.dispose();

    if (headgearStyle === 'forged_helm') {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.10, sideExpand: 1.08, backExpand: 1.09,
            wallThick: 0.020 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 22, browOverhang: 0.018 * S, crownRidge: 0.022 * S
        }), 0.14);
        const helmMesh = markNamedPart(makeMesh('golem_forged_helm', helmGeo, matDarkIron));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [[-0.085 * S, 0], [0.095 * S, 0], [0.068 * S, 0.062 * S], [-0.062 * S, 0.048 * S]];
        const crestGeo = makeBeveledExtrude(crestPts, 0.028 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S });
        const crestMesh = makeMesh('helm_brass_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.94, 0.005 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else if (headgearStyle === 'rune_crown') {
        const crownRingGeo = makeLatheProfile([
            [0, -0.024 * S], [L.headRx * 0.98, -0.024 * S], [L.headRx * 1.04, 0.026 * S], [0, 0.026 * S]
        ], 18);
        const crownRing = markNamedPart(makeMesh('golem_rune_crown', crownRingGeo, matBrass));
        crownRing.position.set(0, L.headH * 0.84, -0.004 * S);
        trunk.headPivot.add(crownRing);
        crownRingGeo.dispose();

        for (const [idx, azDeg] of [-36, 0, 36].entries()) {
            const tinePt = evalVinylHeadPoint(L.headH, azDeg, 44, 0.016 * S);
            const tineH = idx === 1 ? 0.095 * S : 0.068 * S;
            const tineGeo = makeRoundedBox(0.032 * S, tineH, 0.020 * S, 0.006 * S, 2, 2.3, 0.65);
            const tine = makeMesh(`crown_tine_${idx}`, tineGeo, idx === 1 ? matCore : matBrass);
            tine.position.set(tinePt[0], L.headH * 0.46 + tinePt[1] + tineH * 0.34, tinePt[2]);
            tine.rotation.set(-0.14, (azDeg * Math.PI) / 180, 0);
            trunk.headPivot.add(tine);
            tineGeo.dispose();
        }
    } else {
        const browGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.095 * S, 0.022 * S, 2.2 / (0.24 * S), 0.9 / (0.095 * S), { oval: 0.45 }), 0.12);
        const browPlate = markNamedPart(makeMesh('golem_open_brow_plate', browGeo, matStone));
        browPlate.position.set(0, L.headH * 0.72, L.headRz * 0.94);
        trunk.headPivot.add(browPlate);
        browGeo.dispose();

        const capGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.15 * S, 0.010 * S, 2, 2.4);
        const capPlate = makeMesh('golem_crown_cap', capGeo, matBrass);
        capPlate.position.set(0, L.headH * 0.93, -0.006 * S);
        trunk.headPivot.add(capPlate);
        capGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkIron, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.062 * S, rEnd: 0.056 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.92,
            clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        }), 0.12);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntGeo, matIron)));
        gauntGeo.dispose();

        const elbowBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.96,
            clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elbow_ring_${side}`, elbowBandGeo, matBrass));
        elbowBandGeo.dispose();

        if (side === 'r' && (colorway === 'mossy_relic' || pauldronsTier >= 2)) {
            const vineCuffGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.44,
                clearance: 0.028 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
            });
            arm.lowerAttachFrame.add(makeMesh('forearm_moss_wrap_r', vineCuffGeo, matMoss));
            vineCuffGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capW = 0.115 * S;
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(capW, 0.115 * S, 0.020 * S, 2.4 / capW, 1.4 / capW, { oval: 0.72 }), 0.10);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matIron);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
            capMesh.position.set(sgn * 0.028 * S, 0.025 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.145 * S * (0.92 + pauldronsTier * 0.09);
            const pH = 0.155 * S * (0.92 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / pW, 1.4 / pH, { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.028 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(0.036 * S, 0.028 * S, pH * 0.84, 0.008 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matBrass);
            pRim.position.set(sgn * (pW * 0.56), -0.012 * S, 0);
            pRim.rotation.z = -sgn * 0.42;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const tier2Geo = makeCurvedPatch(pW * 0.78, pH * 0.74, 0.020 * S, 2.4 / pW, 1.2 / pH, { oval: 0.64 });
                const tier2 = makeMesh(`pauldron_upper_guard_${side}`, tier2Geo, matBrass);
                tier2.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.28);
                tier2.position.set(sgn * (pW * 0.22), 0.068 * S, 0);
                pPivot.add(tier2);
                tier2Geo.dispose();

                if (side === 'l') {
                    const stackGeo = makeLatheProfile([
                        [0, 0], [0.030 * S, 0], [0.034 * S, 0.105 * S], [0.022 * S, 0.128 * S], [0, 0.128 * S]
                    ], 10);
                    const stackMesh = makeMesh('asymmetric_pauldron_stack_l', stackGeo, matDarkIron);
                    stackMesh.position.set(pW * 0.18, 0.064 * S, -0.028 * S);
                    stackMesh.rotation.set(-0.22, 0, -0.18);
                    pPivot.add(stackMesh);
                    stackGeo.dispose();
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkIron, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.080 * S, rJoint: 0.068 * S, rEnd: 0.058 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const tightUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-16, 16] } };
        const tightLower = { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 88] } };
        registerJoint(leg.upperBone, tightUpper);
        registerJoint(leg.lowerBone, tightLower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.044 * S, 0.016 * S, 2, 2.4, 0.90), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneeMesh.position.set(0, -0.012 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matIron, sole: matDarkIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), furnaceZ - 0.048 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.025 * S, 0.02 * S, -0.02 * S], [0, 0, -0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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