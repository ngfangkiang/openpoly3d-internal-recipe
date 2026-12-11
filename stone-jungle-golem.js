// Asset: stone_jungle_golem | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi mossy basalt jungle guardian with carved temple reliefs, articulated stone pauldrons, rotating emerald heart core & 3 headgear silhouettes.

export const meta = {
    id: 'stone_jungle_golem',
    name: 'Stone Jungle Golem',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'golem', 'monster', 'jungle', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_basalt', options: ['moss_basalt', 'jade_temple', 'obsidian_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.36, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'vine_crown', options: ['vine_crown', 'temple_crest', 'moss_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Basalt', values: { colorway: 'moss_basalt', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'vine_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ruin Pebble', values: { colorway: 'moss_basalt', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'moss_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Temple Colossus', values: { colorway: 'jade_temple', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'temple_crest', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Awakened Obsidian', values: { colorway: 'obsidian_ruin', accentColor: '#00E5FF', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'vine_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Sentinel', values: { colorway: 'jade_temple', accentColor: '#FF9E2C', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'temple_crest', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['jungle_rune_maul', 'mossy_temple_obelisk', 'ancient_jade_shield', 'overgrown_ruin_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_basalt', 'jade_temple', 'obsidian_ruin'], 'moss_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.36, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['vine_crown', 'temple_crest', 'moss_horns'], 'vine_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_basalt: { stone: '#737D84', darkStone: '#464E56', moss: '#4A9341', vine: '#6E4A2B', gold: '#D4A24C', rune: '#39E58C' },
        jade_temple: { stone: '#5F8077', darkStone: '#3B524D', moss: '#56A846', vine: '#7B5330', gold: '#E0B454', rune: '#FF9E2C' },
        obsidian_ruin: { stone: '#424854', darkStone: '#282C35', moss: '#2E6F40', vine: '#513726', gold: '#B88B4A', rune: '#00E5FF' }
    };
    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_basalt;
    const runeHex = resolveHex(accentColor, pal.rune);

    const headHVal = 0.42 * S;
    const L = strictLayout({
        S,
        buildWidth,
        pauldronsTier,
        headH: headHVal,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        rEye: 0.066 * headHVal,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.215 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.23 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S
    });

    const matStone = makeMat('mat_golem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_golem_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.84, metalness: 0.05, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_golem_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.90, metalness: 0.01, microKind: 'cloth'
    });
    const matVine = makeMat('mat_golem_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matGold = makeMat('mat_golem_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32
    });
    const matRune = makeMat('mat_golem_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.14,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTotemDecal = makeCanvasDecal('mat_golem_totem_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#363E46';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.46, cy);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.lineTo(cx - r * 0.46, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.strokeStyle = pal.gold;
            ctx.lineWidth = w * 0.028;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a) * r * 0.80, cy + Math.sin(a) * r * 0.80);
            ctx.stroke();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_basalt;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_golem_stone) matByName.mat_golem_stone.color.set(p.stone);
        if (matByName.mat_golem_dark_stone) matByName.mat_golem_dark_stone.color.set(p.darkStone);
        if (matByName.mat_golem_moss) matByName.mat_golem_moss.color.set(p.moss);
        if (matByName.mat_golem_vine) matByName.mat_golem_vine.color.set(p.vine);
        if (matByName.mat_golem_gold) matByName.mat_golem_gold.color.set(p.gold);
        if (matByName.mat_golem_rune) {
            matByName.mat_golem_rune.color.set(g);
            setDayEmissive(matByName.mat_golem_rune, g, 0.28);
            setNightEmissive(matByName.mat_golem_rune, g, 1.45);
        }
        if (matByName.mat_golem_totem_decal) {
            setDayEmissive(matByName.mat_golem_totem_decal, g, 0.14);
            setNightEmissive(matByName.mat_golem_totem_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.040 * S, 2, 2.35, 1.0), 0.10);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkStone);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const dir of [1, -1]) {
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * buildWidth, 0.15 * S, 0.034 * S, 0.010 * S, 2, 2.2, 0.86), 0.12);
        const slab = makeMesh(`loin_slab_${dir > 0 ? 'front' : 'back'}`, slabGeo, matStone);
        slab.position.set(0, -0.025 * S, dir * (pelvisD * 0.5 + 0.008 * S));
        slab.rotation.x = -dir * 0.10;
        trunk.hipsPivot.add(slab);
        slabGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('golem_torso', torsoSpec.makeTorsoGeo(), matDarkStone));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.94, {
            isArmorPlate: true, clearance: 0.010 * S, thickness: 0.024 * S
        }),
        0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('golem_chest_slab', cuirassGeo, matStone));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('golem_stone_belt', beltGeo, matGold)));
    beltGeo.dispose();

    const totemPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const rTotem = 0.044 * S;
    const totemGeo = makeLatheProfile([
        [0, 0], [rTotem * 1.05, 0], [rTotem, 0.016 * S], [rTotem * 0.92, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const totemBoss = makeMesh('waist_totem_boss', totemGeo, matDarkStone);
    totemBoss.rotation.x = Math.PI * 0.5;
    totemBoss.position.set(totemPos[0], totemPos[1], totemPos[2] - 0.006 * S);
    trunk.torsoPivot.add(totemBoss);
    totemGeo.dispose();
    mountSurfaceDecal('waist_totem_glyph', totemBoss, matTotemDecal, [rTotem * 1.65, rTotem * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.006 * S);
    const rBezel = 0.056 * S;
    const bezelGeo = makeLatheProfile([
        [0, 0], [rBezel * 1.12, 0], [rBezel * 1.04, 0.020 * S], [rBezel * 0.74, 0.024 * S], [0, 0.014 * S]
    ], 12);
    const chestBezel = makeMesh('chest_core_bezel', bezelGeo, matGold);
    chestBezel.rotation.x = Math.PI * 0.5;
    chestBezel.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] - 0.008 * S);
    trunk.upperTorsoHost.add(chestBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal(
        'core_pivot',
        trunk.upperTorsoHost,
        [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.010 * S],
        { role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 14, spinAxis: 'z' } }
    );
    const rCrystal = 0.036 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)), 0.16);
    const coreMesh = markNamedPart(makeMesh('golem_heart_crystal', coreGeo, matRune, false));
    coreMesh.scale.set(0.92, 1.25, 0.72);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.68, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.12, 0.008 * S);
    const vineStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.010 * S, strapWidth: 0.044 * S, strapThick: 0.018 * S
    });
    const vineStrap = markNamedPart(makeMesh('jungle_vine_bandolier', vineStrapGeo, matVine));
    trunk.torsoPivot.add(vineStrap);
    vineStrapGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.25 + i * 0.26;
        const mPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.28 + u * 0.54), -0.62 + u * 1.15, 0.012 * S);
        const mossGeo = makeSmoothBlob(0.028 * S * (0.85 + rand() * 0.3), { scaleX: 1.2, scaleY: 0.85, scaleZ: 0.75, amp: 0.18, seed: 31 + i });
        const mossBlob = makeMesh(`bandolier_moss_${i + 1}`, mossGeo, matMoss);
        mossBlob.position.set(mPos[0], mPos[1], mPos[2]);
        trunk.torsoPivot.add(mossBlob);
        mossGeo.dispose();
    }

    const relicPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.52, 0.012 * S);
    const rUrn = 0.038 * S;
    const urnGeo = makeLatheProfile([
        [0, 0], [rUrn * 0.75, 0], [rUrn, 0.04 * S], [rUrn * 0.88, 0.08 * S], [rUrn * 0.52, 0.105 * S], [rUrn * 0.66, 0.12 * S], [0, 0.12 * S]
    ], 12);
    const hipRelic = makeMesh('hip_relic_urn', urnGeo, matGold);
    hipRelic.position.set(relicPos[0] - 0.012 * S, relicPos[1] - 0.06 * S, relicPos[2]);
    hipRelic.rotation.z = -0.18;
    trunk.hipsPivot.add(hipRelic);
    urnGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.72, 0.004 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const steleH = (side === 'l' ? 0.24 : 0.20) * S;
        const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, steleH, 0.072 * S, 0.014 * S, 2, 2.2, 0.82), 0.14);
        const stele = makeMesh(`dorsal_stele_${side}`, steleGeo, matStone);
        stele.position.set(sgn * (0.085 * S * buildWidth), trunk.toUpperTorsoY(L.torsoH * 0.76), -(backSlice.rz + 0.014 * S));
        stele.rotation.set(-0.22, sgn * 0.14, -sgn * 0.16);
        trunk.upperTorsoHost.add(stele);
        steleGeo.dispose();

        const capMossGeo = makeSmoothBlob(0.036 * S, { scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, amp: 0.20, seed: side === 'l' ? 71 : 83 });
        const capMoss = makeMesh(`dorsal_stele_moss_${side}`, capMossGeo, matMoss);
        capMoss.position.set(sgn * (0.095 * S * buildWidth), trunk.toUpperTorsoY(L.torsoH * 0.76 + steleH * 0.44), -(backSlice.rz + 0.032 * S));
        trunk.upperTorsoHost.add(capMoss);
        capMossGeo.dispose();
    }

    const archGeo = makeRoundedBox(0.20 * S * buildWidth, 0.036 * S, 0.044 * S, 0.008 * S, 2, 2.4);
    const dorsalArch = makeMesh('dorsal_bronze_arch', archGeo, matGold);
    dorsalArch.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), -(backSlice.rz + 0.022 * S));
    trunk.upperTorsoHost.add(dorsalArch);
    archGeo.dispose();

    const backShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.14);
    const backShard = makeMesh('dorsal_rune_crystal', backShardGeo, matRune, false);
    backShard.scale.set(0.75, 1.55, 0.75);
    backShard.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.80), -(backSlice.rz + 0.028 * S));
    backShard.rotation.x = -0.26;
    trunk.upperTorsoHost.add(backShard);
    backShardGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const yS = L.torsoH * (0.24 + i * 0.18);
        const sBack = torsoSpec.evalOuterAtY(yS, 0.002 * S);
        const spGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.046 * S, 0.010 * S, 2, 2.2), 0.10);
        const spMesh = makeMesh(`spine_stone_${i + 1}`, spGeo, matDarkStone);
        spMesh.position.set(0, yS, -(sBack.rz + 0.006 * S));
        trunk.torsoPivot.add(spMesh);
        spGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.070 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matDarkStone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headGeo = bakeConvexEdgeHighlight(makeVinylHead(L.headH, 20), 0.08);
    const headMesh = markNamedPart(makeMesh('golem_head', headGeo, matStone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);
    headGeo.dispose();

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: runeHex, pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.darkStone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.006 * S);
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.038 * S, 0.009 * S, 2, 2.2), 0.12);
        const browMesh = makeMesh(`brow_stone_${sgn > 0 ? 'l' : 'r'}`, browGeo, matDarkStone);
        browMesh.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        browMesh.rotation.set(0.10, sgn * 0.22, -sgn * 0.16);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matStone, nose: matDarkStone, lip: matDarkStone, oralCavity: matDarkStone },
        { headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line' }
    );

    if (headgearStyle === 'vine_crown') {
        const crownPts = [];
        for (let i = 0; i < 12; i++) {
            const az = (i / 12) * 360;
            const el = 38 + Math.sin((i / 12) * Math.PI * 4) * 4;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.010 * S);
            crownPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const vineCrownGeo = makeTaperedTube(crownPts, 0.018 * S, 24, 8, { closed: true, profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh('head_vine_crown', vineCrownGeo, matVine)));
        vineCrownGeo.dispose();

        const mossAngles = [-68, -18, 42, 138];
        for (let i = 0; i < mossAngles.length; i++) {
            const pt = evalVinylHeadPoint(L.headH, mossAngles[i], 46 + (i % 2) * 10, 0.012 * S);
            const mGeo = makeSmoothBlob(0.036 * S * (0.9 + (i % 2) * 0.2), { scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1, amp: 0.22, seed: 101 + i });
            const mMesh = makeMesh(`crown_moss_${i + 1}`, mGeo, matMoss);
            mMesh.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(mMesh);
            mGeo.dispose();
        }

        const crestPt = evalVinylHeadPoint(L.headH, 24, 56, 0.014 * S);
        const sunGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.024 * S, 0.007 * S, 2, 2.2, 0.72), 0.14);
        const sunCrest = makeMesh('crown_sun_shard', sunGeo, matGold);
        sunCrest.position.set(crestPt[0], L.headH * 0.46 + crestPt[1] + 0.025 * S, crestPt[2]);
        sunCrest.rotation.set(-0.18, 0.28, -0.22);
        trunk.headPivot.add(sunCrest);
        sunGeo.dispose();
    } else if (headgearStyle === 'temple_crest') {
        const basePt = evalVinylHeadPoint(L.headH, 0, 74, 0.008 * S);
        const tier1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.052 * S, 0.16 * S, 0.012 * S, 2, 2.2, 0.88), 0.12);
        const tier1 = markNamedPart(makeMesh('temple_crest_base', tier1Geo, matStone));
        tier1.position.set(0, L.headH * 0.46 + basePt[1] + 0.012 * S, basePt[2] - 0.015 * S);
        trunk.headPivot.add(tier1);
        tier1Geo.dispose();

        const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.056 * S, 0.10 * S, 0.010 * S, 2, 2.2, 0.84), 0.14);
        const tier2 = makeMesh('temple_crest_top', tier2Geo, matGold);
        tier2.position.set(0, L.headH * 0.46 + basePt[1] + 0.062 * S, basePt[2] - 0.018 * S);
        trunk.headPivot.add(tier2);
        tier2Geo.dispose();

        const gemPt = evalVinylHeadPoint(L.headH, 0, 48, 0.014 * S);
        const fGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
        const fGem = makeMesh('temple_forehead_gem', fGemGeo, matRune, false);
        fGem.position.set(gemPt[0], L.headH * 0.46 + gemPt[1], gemPt[2]);
        trunk.headPivot.add(fGem);
        fGemGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.010 * S);
            const spoolGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 12);
            const spool = makeMesh(`temple_ear_spool_${sgn > 0 ? 'l' : 'r'}`, spoolGeo, matGold);
            spool.rotation.z = -sgn * Math.PI * 0.5;
            spool.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(spool);
            spoolGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const p0 = evalVinylHeadPoint(L.headH, sgn * 48, 46, -0.008 * S);
            const p1 = [p0[0] + sgn * 0.055 * S, p0[1] + 0.065 * S, p0[2] - 0.025 * S];
            const p2 = [p0[0] + sgn * 0.088 * S, p0[1] + 0.135 * S, p0[2] - 0.065 * S];
            const hornGeo = makeTaperedTube(
                [[p0[0], L.headH * 0.46 + p0[1], p0[2]], [p1[0], L.headH * 0.46 + p1[1], p1[2]], [p2[0], L.headH * 0.46 + p2[1], p2[2]]],
                [0.034 * S, 0.024 * S, 0.008 * S], 10, 8, { capEnds: true }
            );
            trunk.headPivot.add(markNamedPart(makeMesh(`golem_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matDarkStone)));
            hornGeo.dispose();
        }
        const capPt = evalVinylHeadPoint(L.headH, 16, 78, 0.008 * S);
        const capGeo = makeSmoothBlob(0.058 * S, { scaleX: 1.4, scaleY: 0.65, scaleZ: 1.2, amp: 0.22, seed: 55 });
        const capMesh = makeMesh('horn_crown_moss', capGeo, matMoss);
        capMesh.position.set(capPt[0], L.headH * 0.46 + capPt[1], capPt[2]);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const runePt = evalVinylHeadPoint(L.headH, 0, 44, 0.012 * S);
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);
        const rMesh = makeMesh('forehead_rune_shard', rGeo, matRune, false);
        rMesh.scale.set(0.8, 1.3, 0.7);
        rMesh.position.set(runePt[0], L.headH * 0.46 + runePt[1], runePt[2]);
        trunk.headPivot.add(rMesh);
        rGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matDarkStone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.068 * S, rJoint: 0.058 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const gauntletGeo = bakeConvexEdgeHighlight(
            makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.015 * S, flareTop: 0.014 * S, flareBot: 0.010 * S }),
            0.12
        );
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`stone_gauntlet_${side}`, gauntletGeo, matStone)));
        gauntletGeo.dispose();

        const cuffBandGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_gold_band_${side}`, cuffBandGeo, matGold));
        cuffBandGeo.dispose();

        const armMossGeo = makeSmoothBlob(0.026 * S, { scaleX: 0.95, scaleY: 1.25, scaleZ: 0.85, amp: 0.20, seed: side === 'l' ? 19 : 29 });
        const armMoss = makeMesh(`forearm_moss_${side}`, armMossGeo, matMoss);
        armMoss.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.42, 0.018 * S);
        arm.lowerAttachFrame.add(armMoss);
        armMossGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matStone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.022 * S, 2, 2.3), 0.10);
            const cap = makeMesh(`shoulder_stone_cap_${side}`, capGeo, matStone);
            cap.position.set(sgn * 0.022 * S, -0.02 * S, 0);
            arm.upperAttachFrame.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.145 * S * (0.92 + pauldronsTier * 0.10);
            const pH = 0.155 * S * (0.92 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.030 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`stone_pauldron_${side}`, pGeo, matStone));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.36), 0.028 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.038 * S, { scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, amp: 0.22, seed: side === 'l' ? 41 : 47 });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.34), 0.068 * S, -0.012 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 8);
            const bolt = makeMesh(`pauldron_gold_stud_${side}`, boltGeo, matGold);
            bolt.position.set(sgn * (pW * 0.56), 0.025 * S, 0.036 * S);
            bolt.rotation.x = Math.PI * 0.5;
            pPivot.add(bolt);
            boltGeo.dispose();

            if (pauldronsTier >= 3) {
                const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16);
                const spire = makeMesh(`pauldron_crystal_${side}`, spireGeo, side === 'l' ? matRune : matGold, side !== 'l');
                spire.scale.set(0.72, 1.65, 0.72);
                spire.position.set(sgn * (pW * 0.42), 0.095 * S, 0.008 * S);
                spire.rotation.z = -sgn * 0.32;
                pPivot.add(spire);
                spireGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkStone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.076 * S, rJoint: 0.064 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-30, 30], y: [-15, 15], z: [-18, 18] } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.082 * S, 0.044 * S, 0.016 * S, 2, 2.3), 0.12);
        const kneeMesh = makeMesh(`knee_stone_guard_${side}`, kneeGeo, matStone);
        kneeMesh.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matStone, sole: matDarkStone, hardware: matGold },
            { leg, soleH: L.soleH, scale: S }
        );
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(backSlice.rz + 0.055 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.72), trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S], [0, 0, 0], {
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