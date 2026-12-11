// Asset: lava_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi volcanic basalt golem with recessed chest furnace core,
// articulated tusked magma jaw, dorsal furnace chimney, and modular pauldrons/headgear.

export const meta = {
    id: 'lava_golem',
    name: 'Lava Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_enemy'],
    sceneTags: ['character', 'monster', 'golem', 'lava', 'volcanic', 'orc', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_inferno', 'ash_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.38, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'magma_crown', options: ['magma_crown', 'horn_crest', 'vent_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Magma', values: { colorway: 'basalt_magma', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'magma_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cinder Scout', values: { colorway: 'basalt_magma', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'horn_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Titan', values: { colorway: 'obsidian_inferno', accentColor: '#FF4E1A', buildWidth: 1.38, pauldronsTier: 3, headgearStyle: 'vent_helm', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Cobalt Core', values: { colorway: 'ash_cobalt', accentColor: '#00E5FF', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'magma_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Forge Sentinel', values: { colorway: 'obsidian_inferno', accentColor: '#FF9E2C', buildWidth: 1.14, pauldronsTier: 1, headgearStyle: 'vent_helm', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_obsidian_hammer', 'magma_core_crystal', 'volcanic_lava_altar', 'basalt_forge_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeBeveledExtrude,
        makeRecessedPanel, makeSmoothBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_inferno', 'ash_cobalt'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.38, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['magma_crown', 'horn_crest', 'vent_helm'], 'magma_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        basalt_magma: { rock: '#484D57', crust: '#2B2F38', trim: '#63534A', metal: '#B38548', obsidian: '#20242E', magma: '#FF6B1A' },
        obsidian_inferno: { rock: '#36333F', crust: '#201D28', trim: '#66433B', metal: '#D49A44', obsidian: '#1A1722', magma: '#FF3E1D' },
        ash_cobalt: { rock: '#5A616E', crust: '#333A47', trim: '#4A5566', metal: '#98A8BD', obsidian: '#1E2736', magma: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ roleHint: 'orc_monster', id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.215 * S,
        headRz: 0.20 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S
    });

    const matRock = makeMat('mat_golem_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone', aoBottom: 0.68
    });
    const matCrust = makeMat('mat_golem_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.62, metalness: 0.08, microKind: 'stone', aoBottom: 0.66
    });
    const matTrim = makeMat('mat_golem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.06, microKind: 'stone'
    });
    const matMetal = makeMat('mat_golem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matObsidian = makeMat('mat_golem_obsidian', 'glass_clear', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.22, hdrMetalness: 0.45
    });
    const matMagma = makeMat('mat_golem_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.06,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.42,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_golem_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#23262F';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.56);
        ctx.lineTo(cx + rOuter * 0.36, cy + rOuter * 0.14);
        ctx.lineTo(cx, cy + rOuter * 0.54);
        ctx.lineTo(cx - rOuter * 0.36, cy + rOuter * 0.14);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.30);
        ctx.lineTo(cx, cy + rOuter * 0.28);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.18,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_golem_rock) matByName.mat_golem_rock.color.set(p.rock);
        if (matByName.mat_golem_crust) matByName.mat_golem_crust.color.set(p.crust);
        if (matByName.mat_golem_trim) matByName.mat_golem_trim.color.set(p.trim);
        if (matByName.mat_golem_metal) matByName.mat_golem_metal.color.set(p.metal);
        if (matByName.mat_golem_obsidian) matByName.mat_golem_obsidian.color.set(p.obsidian);
        if (matByName.mat_golem_magma) {
            matByName.mat_golem_magma.color.set(mHex);
            setDayEmissive(matByName.mat_golem_magma, mHex, 0.42);
            setNightEmissive(matByName.mat_golem_magma, mHex, 1.55);
        }
        if (matByName.mat_golem_rune_decal) {
            setDayEmissive(matByName.mat_golem_rune_decal, mHex, 0.18);
            setNightEmissive(matByName.mat_golem_rune_decal, mHex, 0.95);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.84, hipFlare: 1.06
    });

    // Pelvis & Basalt Tassets
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.082 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.3, 1.0)), 0.10);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCrust);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tassetPts = [[-0.072 * S, 0.055 * S], [0.072 * S, 0.055 * S], [0.052 * S, -0.075 * S], [0, -0.098 * S], [-0.052 * S, -0.075 * S]];
    const tassetGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(tassetPts, 0.024 * S, 0.006 * S, { bevelSegments: 2 })), 0.12);
    const tassetFront = makeMesh('golem_tasset_front', tassetGeo, matRock);
    tassetFront.position.set(0, -0.012 * S, pelvisD * 0.5 + 0.008 * S);
    tassetFront.rotation.x = -0.10;
    trunk.hipsPivot.add(tassetFront);
    const tassetRear = makeMesh('golem_tasset_rear', tassetGeo, matRock);
    tassetRear.position.set(0, -0.012 * S, -(pelvisD * 0.5 + 0.008 * S));
    tassetRear.rotation.x = 0.10;
    trunk.hipsPivot.add(tassetRear);
    tassetGeo.dispose();

    // Torso, Layered Basalt Cuirass, Girdle & Asymmetric Forge Bandolier
    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matRock));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.022 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('golem_chest_cuirass', cuirassGeo, matCrust));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const girdleGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('golem_waist_girdle', girdleGeo, matTrim));
    girdleGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.006 * S);
    const buckleGeo = makeRoundedBox(0.088 * S, 0.082 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const buckleMesh = markNamedPart(makeMesh('golem_belt_buckle', buckleGeo, matMetal));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('golem_buckle_rune', buckleMesh, matRuneDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Hero Asymmetry #1: Diagonal Forged Iron Bandolier Strap + Side Slag Clasp
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.62, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.044 * S, strapThick: 0.015 * S, inBackMountSpace: false
    });
    const bandolierMesh = makeMesh('golem_chest_bandolier', bandolierGeo, matMetal);
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    // Recessed Chest Magma Furnace Core (core_pivot)
    const coreSurfPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.67, 0, 0.012 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreSurfPos[0], trunk.toUpperTorsoY(coreSurfPos[1]), coreSurfPos[2]
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const furnaceBezelGeo = makeRecessedPanel(0.145 * S, 0.145 * S, 0.036 * S, 0.024 * S, 0.022 * S, 0.007 * S, { face: '+z' });
    const furnaceBezel = markNamedPart(makeMesh('chest_furnace_bezel', furnaceBezelGeo, matMetal));
    furnaceBezel.position.set(0, 0, -0.004 * S);
    corePivot.add(furnaceBezel);
    furnaceBezelGeo.dispose();

    const rCore = 0.044 * S;
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCore, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleZ: 0.55, seed: 17 })), 0.14);
    const coreGem = markNamedPart(makeMesh('chest_magma_core', coreGemGeo, matMagma, false));
    coreGem.position.set(0, 0, 0.004 * S);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.013 * S, 0.125 * S, 0.014 * S, 0.004 * S, 2, 2.2);
    for (const [idx, xOff] of [-0.030 * S, 0, 0.030 * S].entries()) {
        const bar = makeMesh(`furnace_bar_${idx + 1}`, cageBarGeo, matObsidian);
        bar.position.set(xOff, 0, 0.018 * S);
        corePivot.add(bar);
    }
    cageBarGeo.dispose();

    // Dedicated Back-View Focal Anchor: Dorsal Furnace, Spine Shards & Asymmetric Chimney
    const backCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
    const dorsalHousingGeo = makeRecessedPanel(0.20 * S, 0.22 * S, 0.072 * S, 0.028 * S, 0.026 * S, 0.010 * S, { face: '-z' });
    const dorsalHousing = markNamedPart(makeMesh('dorsal_furnace_housing', dorsalHousingGeo, matCrust));
    dorsalHousing.position.set(0, trunk.toUpperTorsoY(backCenter[1]), backCenter[2] - 0.024 * S);
    trunk.upperTorsoHost.add(dorsalHousing);
    dorsalHousingGeo.dispose();

    const dorsalCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.125 * S, 0.145 * S, 0.028 * S, 0.008 * S, 2, 2.2)), 0.10);
    const dorsalCore = makeMesh('dorsal_magma_core', dorsalCoreGeo, matMagma, false);
    dorsalCore.position.set(0, trunk.toUpperTorsoY(backCenter[1]), backCenter[2] - 0.044 * S);
    trunk.upperTorsoHost.add(dorsalCore);
    dorsalCoreGeo.dispose();

    // Hero Asymmetry #2: Off-center Tilted Volcanic Exhaust Chimney on Left Back
    const chimneyPts = [
        [0.088 * S, trunk.toUpperTorsoY(L.torsoH * 0.72), backCenter[2] - 0.018 * S],
        [0.112 * S, trunk.toUpperTorsoY(L.torsoH * 0.98), backCenter[2] - 0.048 * S],
        [0.126 * S, trunk.toUpperTorsoY(L.torsoH * 1.18), backCenter[2] - 0.062 * S]
    ];
    const chimneyGeo = makeTaperedTube(chimneyPts, [0.036 * S, 0.030 * S, 0.034 * S], 10, 8, { capEnds: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('dorsal_chimney_l', chimneyGeo, matTrim)));
    chimneyGeo.dispose();

    const chimneyGlowGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.5, seed: 31 });
    const chimneyGlow = makeMesh('dorsal_chimney_glow', chimneyGlowGeo, matMagma, false);
    chimneyGlow.position.set(0.126 * S, trunk.toUpperTorsoY(L.torsoH * 1.185), backCenter[2] - 0.062 * S);
    trunk.upperTorsoHost.add(chimneyGlow);
    chimneyGlowGeo.dispose();

    // Obsidian Dorsal Spine Shards
    for (let i = 0; i < 3; i++) {
        const yFrac = 0.24 + i * 0.24;
        const sp = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, Math.PI, 0.004 * S);
        const shardH = (0.075 - i * 0.008) * S;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, shardH, 0.064 * S, 0.010 * S, 2, 2.0, 0.55)), 0.14);
        const shard = makeMesh(`dorsal_spine_shard_${i + 1}`, shardGeo, matObsidian);
        shard.position.set(0, trunk.toUpperTorsoY(sp[1]), sp[2] - 0.056 * S);
        shard.rotation.set(-0.42 + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
        trunk.upperTorsoHost.add(shard);
        shardGeo.dispose();
    }

    // Neck Bridge & Basalt Gorget Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.064 * S, 0.074 * S, 0.12 * S, 12), matRock);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.086 * S, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), Math.cos(a) * 0.082 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('golem_neck_collar', collarGeo, matTrim));
    collarGeo.dispose();

    // Head, Glowing Slit Eyes, Angular Brow & Articulated Tusked Magma Jaw
    const headMesh = markNamedPart(makeMesh('golem_head', makeVinylHead(L.headH, 20), matRock));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: magmaHex, scleraColor: '#2B1610',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false,
            showEyelid: true, eyelidColor: pal.crust, skinMat: matRock
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 17, 0.006 * S);
        const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.088 * S, 0.032 * S, 0.042 * S, 0.008 * S, 2, 2.0)), 0.12);
        const browMesh = makeMesh(`golem_brow_${side}`, browGeo, matCrust);
        browMesh.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        browMesh.rotation.set(0.18, sgn * 0.24, -sgn * 0.22);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matRock, nose: matCrust, lip: matCrust, oralCavity: matMagma, teeth: matObsidian, tongue: matMagma
    }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'tusked_jaw'
    });

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // Modular Headgear Variants (Structure Knob)
    if (headgearStyle === 'magma_crown') {
        const crownSpecs = [
            { az: 0, el: 64, h: 0.115 * S, r: 0.032 * S },
            { az: 38, el: 56, h: 0.095 * S, r: 0.028 * S },
            { az: -38, el: 56, h: 0.088 * S, r: 0.028 * S },
            { az: 78, el: 52, h: 0.078 * S, r: 0.026 * S },
            { az: -78, el: 52, h: 0.082 * S, r: 0.026 * S },
            { az: 145, el: 54, h: 0.080 * S, r: 0.026 * S },
            { az: -145, el: 54, h: 0.074 * S, r: 0.026 * S }
        ];
        for (const [idx, sp] of crownSpecs.entries()) {
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.012 * S);
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sp.r * 1.9, sp.h, sp.r * 1.7, 0.008 * S, 2, 2.0, 0.42)), 0.14);
            const spike = makeMesh(`crown_spike_${idx + 1}`, spikeGeo, idx % 2 === 0 ? matObsidian : matCrust);
            spike.position.set(pt[0], pt[1] + L.headH * 0.46 + sp.h * 0.34, pt[2]);
            const azRad = (sp.az * Math.PI) / 180;
            spike.rotation.set(Math.cos(azRad) * 0.24, azRad * 0.25, -Math.sin(azRad) * 0.28);
            trunk.headPivot.add(spike);
            spikeGeo.dispose();
        }
        const crownCorePt = evalVinylHeadPoint(L.headH, 0, 76, 0.002 * S);
        const crownGlowGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleY: 0.48, seed: 42 });
        const crownGlow = makeMesh('crown_magma_core', crownGlowGeo, matMagma, false);
        crownGlow.position.set(crownCorePt[0], crownCorePt[1] + L.headH * 0.46, crownCorePt[2]);
        trunk.headPivot.add(crownGlow);
        crownGlowGeo.dispose();
    } else if (headgearStyle === 'horn_crest') {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const basePt = evalVinylHeadPoint(L.headH, sgn * 56, 46, -0.014 * S);
            const isBroken = sgn < 0;
            const hornPts = isBroken
                ? [
                    [basePt[0], basePt[1] + L.headH * 0.46, basePt[2]],
                    [basePt[0] + sgn * 0.062 * S, basePt[1] + L.headH * 0.46 + 0.056 * S, basePt[2] + 0.018 * S],
                    [basePt[0] + sgn * 0.088 * S, basePt[1] + L.headH * 0.46 + 0.082 * S, basePt[2] + 0.022 * S]
                ]
                : [
                    [basePt[0], basePt[1] + L.headH * 0.46, basePt[2]],
                    [basePt[0] + sgn * 0.075 * S, basePt[1] + L.headH * 0.46 + 0.068 * S, basePt[2] + 0.025 * S],
                    [basePt[0] + sgn * 0.105 * S, basePt[1] + L.headH * 0.46 + 0.145 * S, basePt[2] + 0.045 * S],
                    [basePt[0] + sgn * 0.072 * S, basePt[1] + L.headH * 0.46 + 0.205 * S, basePt[2] + 0.058 * S]
                ];
            const hornRadii = isBroken ? [0.036 * S, 0.026 * S, 0.020 * S] : [0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S];
            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, hornRadii, 12, 8, { capEnds: true })), 0.12);
            trunk.headPivot.add(markNamedPart(makeMesh(`golem_horn_${side}`, hornGeo, matObsidian)));
            hornGeo.dispose();

            const ringGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.056 * S, 0.008 * S, 2, 2.2);
            const ring = makeMesh(`horn_ring_${side}`, ringGeo, matMetal);
            ring.position.set(basePt[0] + sgn * 0.018 * S, basePt[1] + L.headH * 0.46 + 0.018 * S, basePt[2] + 0.006 * S);
            ring.rotation.z = -sgn * 0.65;
            trunk.headPivot.add(ring);
            ringGeo.dispose();
        }
    } else {
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, {
            style: 'combat_helm', expand: 1.08, crownExpand: 1.12, wallThick: 0.024 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 20, faceBotElevDeg: -26, chinGuard: false, crownRidge: 0.026 * S
        }), 0.12);
        const helmMesh = markNamedPart(makeMesh('golem_vent_helm', helmGeo, matCrust));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const crestPts = [
            [0, L.headH * 0.96, 0.08 * S],
            [0, L.headH * 1.07, 0.0],
            [0, L.headH * 1.01, -0.14 * S]
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.022 * S, 0.030 * S, 0.020 * S], 10, 8, { profile: 'blade_lock', widthHint: [1, 0, 0], capEnds: true });
        trunk.headPivot.add(makeMesh('helm_magma_crest', crestGeo, matMagma, false));
        crestGeo.dispose();
    }

    // Skinned Arms, Basalt Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRock, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.062 * S, rEnd: 0.058 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.64, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`arm_band_${side}`, armBandGeo, matMetal));
        armBandGeo.dispose();

        const gauntletGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.92, clearance: 0.016 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matCrust)));
        gauntletGeo.dispose();

        const knuckleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.082 * S, 0.044 * S, 0.044 * S, 0.010 * S, 2, 2.0)), 0.12);
        const knuckleGuard = makeMesh(`knuckle_guard_${side}`, knuckleGeo, matMagma, false);
        knuckleGuard.position.set(sgn * 0.032 * S, arm.endInAttachFrame[1] + 0.042 * S, 0.044 * S);
        arm.lowerAttachFrame.add(knuckleGuard);
        knuckleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matCrust, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(0.115 * S, 0.115 * S, 0.024 * S, 18 / S, 10 / S, { oval: 0.78 })), 0.12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matCrust);
            capMesh.position.set(sgn * 0.022 * S, 0.025 * S, 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.155 * S * (0.90 + pauldronsTier * 0.09);
            const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(pW, 0.165 * S, 0.032 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.165 * S), { oval: 0.72 })), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matCrust));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.34), 0.026 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.72, 0.024 * S, 0.12 * S, 0.008 * S, 2, 2.2);
            const rimMesh = makeMesh(`pauldron_rim_${side}`, rimGeo, matMetal);
            rimMesh.position.set(sgn * (pW * 0.36), 0.054 * S, 0);
            rimMesh.rotation.z = -sgn * 0.28;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.135 * S, 0.068 * S, 0.014 * S, 2, 2.0, 0.55)), 0.14);
                const spire = markNamedPart(makeMesh(`pauldron_vent_spire_${side}`, spireGeo, matObsidian));
                spire.position.set(sgn * (pW * 0.38), 0.105 * S, -0.012 * S);
                spire.rotation.set(-0.14, 0, -sgn * 0.26);
                pPivot.add(spire);
                spireGeo.dispose();

                const ventCoreGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 0.6, seed: side === 'l' ? 51 : 67 });
                const ventCore = makeMesh(`pauldron_vent_glow_${side}`, ventCoreGeo, matMagma, false);
                ventCore.position.set(sgn * (pW * 0.42), 0.162 * S, -0.022 * S);
                pPivot.add(ventCore);
                ventCoreGeo.dispose();
            }
        }
    }

    // Skinned Legs, Faceted Knee Guards & Basalt Sabatons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRock, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.082 * S, rJoint: 0.068 * S, rEnd: 0.062 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-30, 30], y: [-16, 16], z: [-16, 16] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.086 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.0, 0.78)), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matCrust);
        kneeGuard.position.set(0, 0.008 * S, 0.066 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        const heelCrackGeo = makeRoundedBox(0.032 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.0);
        const heelCrack = makeMesh(`shin_magma_vent_${side}`, heelCrackGeo, matMagma, false);
        heelCrack.position.set(0, -L.lowerLegLen * 0.42, -0.062 * S);
        leg.lowerAttachFrame.add(heelCrack);
        heelCrackGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matCrust, sole: matRock, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_golem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_golem_chest', type: 'box', parentNode: trunk.upperTorsoHost,
        center: [0, trunk.toUpperTorsoY(L.torsoH * 0.56), 0],
        halfExtents: [L.torsoW * 0.56, L.torsoH * 0.36, L.torsoD * 0.62],
        layer: 'character'
    });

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