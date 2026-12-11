// Asset: mutant_brute | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Heavy Bio-Mutant Brute (Vinyl Chibi 4.2x) | Rig: biped_humanoid (lite_11 / standard_15)
// Features: Tusked jaw + dorsal mutagen canisters + asymmetric scrap armor + 3 headgear styles

export const meta = {
    id: 'mutant_brute',
    name: 'Mutant Brute',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mutant', 'brute', 'orc', 'monster', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_hulk', options: ['toxic_hulk', 'ash_behemoth', 'crimson_berserker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.06, max: 1.34, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk_crest', options: ['mohawk_crest', 'scrap_visor', 'bone_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Toxic Brute', values: { colorway: 'toxic_hulk', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'mohawk_crest', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrap Brawler', values: { colorway: 'toxic_hulk', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'mohawk_crest', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Juggernaut', values: { colorway: 'crimson_berserker', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'bone_horns', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Irradiated Stalker', values: { colorway: 'ash_behemoth', accentColor: '#39FF14', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'scrap_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Brute', values: { colorway: 'ash_behemoth', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'scrap_visor', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rebar_scrap_maul', 'mutagen_barrel_prop', 'wasteland_barricade_2m', 'toxic_sludge_puddle_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_hulk', 'ash_behemoth', 'crimson_berserker'], 'toxic_hulk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_crest', 'scrap_visor', 'bone_horns'], 'mohawk_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        toxic_hulk: {
            skin: '#6B8C52', leather: '#4C3424', cloth: '#52493D', armor: '#4B545E',
            hardware: '#B8843F', bone: '#D8CCB4', hair: '#272B33', mutagen: '#39FF14', eye: '#FF9E2C'
        },
        ash_behemoth: {
            skin: '#7A838E', leather: '#3B2F2A', cloth: '#454C56', armor: '#5D6672',
            hardware: '#C49A48', bone: '#DDD5C4', hair: '#232732', mutagen: '#00E5FF', eye: '#FF3B6B'
        },
        crimson_berserker: {
            skin: '#964940', leather: '#38251E', cloth: '#4E3832', armor: '#3D434C',
            hardware: '#D4A24C', bone: '#E2D4BC', hair: '#262A34', mutagen: '#FF9E2C', eye: '#FFE066'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.toxic_hulk;
    const mutagenHex = resolveHex(accentColor, pal.mutagen);

    const L = strictLayout({
        S,
        headH: 0.41 * S,
        headRx: 0.215 * S,
        headRz: 0.200 * S,
        torsoH: 0.45 * S,
        torsoW: 0.36 * S * buildWidth,
        torsoD: 0.27 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.20 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.24 * S,
        lowerArmLen: 0.23 * S,
        hipSpreadX: 0.105 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        rNeck: 0.068 * S,
        rCanister: 0.040 * S,
        canisterH: 0.20 * S
    });

    const matSkin = makeMat('mat_brute_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle', aoBottom: 0.74
    });
    const matLeather = makeMat('mat_brute_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_brute_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_brute_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_brute_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matBone = makeMat('mat_brute_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matHair = makeMat('mat_brute_hair', 'secondary_trim', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matGlass = makeMat('mat_brute_glass', 'glass_clear', {
        color: '#A8E6F0', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matMutagen = makeMat('mat_brute_mutagen', 'emissive_core', {
        color: mutagenHex, roughness: 0.14, metalness: 0.08,
        emissive: mutagenHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: mutagenHex, dayEmissiveIntensity: 0.30,
        nightEmissive: mutagenHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matMutagen, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.15] });

    const matBadgeDecal = makeCanvasDecal('mat_brute_hazard_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 3; i++) {
            const a0 = i * ((Math.PI * 2) / 3) - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, rad * 0.72, a0 - 0.36, a0 + 0.36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M-04', cx, cy + rad * 0.58, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_hulk;
        const mHex = rHex(applied.accentColor, p.mutagen);
        if (matByName.mat_brute_skin) matByName.mat_brute_skin.color.set(p.skin);
        if (matByName.mat_brute_leather) matByName.mat_brute_leather.color.set(p.leather);
        if (matByName.mat_brute_cloth) matByName.mat_brute_cloth.color.set(p.cloth);
        if (matByName.mat_brute_armor) matByName.mat_brute_armor.color.set(p.armor);
        if (matByName.mat_brute_hardware) matByName.mat_brute_hardware.color.set(p.hardware);
        if (matByName.mat_brute_bone) matByName.mat_brute_bone.color.set(p.bone);
        if (matByName.mat_brute_hair) matByName.mat_brute_hair.color.set(p.hair);
        if (matByName.mat_brute_mutagen) {
            matByName.mat_brute_mutagen.color.set(mHex);
            setDayEmissive(matByName.mat_brute_mutagen, mHex, 0.30);
            setNightEmissive(matByName.mat_brute_mutagen, mHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.80,
        hipFlare: 0.94
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.080 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.23 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const loinFrontGeo = makeRoundedBox(0.15 * S, 0.16 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.84);
    const loinFront = makeMesh('brute_loincloth_front', loinFrontGeo, matCloth);
    loinFront.position.set(0, -0.02 * S, pelvisD * 0.5 + 0.008 * S);
    loinFront.rotation.x = -0.08;
    trunk.hipsPivot.add(loinFront);
    loinFrontGeo.dispose();

    const loinBackGeo = makeRoundedBox(0.17 * S, 0.15 * S, 0.022 * S, 0.008 * S, 2, 2.3, 0.88);
    const loinBack = makeMesh('brute_loincloth_back', loinBackGeo, matCloth);
    loinBack.position.set(0, -0.015 * S, -(pelvisD * 0.5 + 0.008 * S));
    loinBack.rotation.x = 0.08;
    trunk.hipsPivot.add(loinBack);
    loinBackGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('brute_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const chestStrapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.90, 0.01 * S],
        [L.torsoW * 0.42, 0.09 * S, 0.02 * S],
        { mode: 'over_shoulder', clearance: 0.012 * S, strapWidth: 0.056 * S, strapThick: 0.016 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('brute_bandolier_strap', chestStrapGeo, matLeather)));
    chestStrapGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S, openFrontDeg: 110
    });
    const chestPlate = markNamedPart(makeMesh('brute_scrap_cuirass', chestPlateGeo, matArmor));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.24, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreRimGeo = makeLatheProfile([
        [0, -0.012 * S], [0.042 * S, -0.012 * S], [0.046 * S, 0.008 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const coreRim = makeMesh('mutagen_chest_bezel', coreRimGeo, matHardware);
    coreRim.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRim);
    coreRimGeo.dispose();

    const coreOrbGeo = makeSmoothBlob(0.028 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.4, seed: 11 });
    const coreOrb = markNamedPart(makeMesh('mutagen_chest_core', coreOrbGeo, matMutagen, false));
    coreOrb.position.set(0, 0, 0.010 * S);
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = -0.35 - i * 0.22;
        const yOff = L.torsoH * (0.64 + i * 0.07);
        const p = torsoSpec.evalSurfaceAt(yOff, ang, -0.004 * S);
        const rNode = (0.026 - i * 0.004) * S;
        const nodeGeo = makeSmoothBlob(rNode, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.1, seed: 30 + i });
        const nodeMesh = makeMesh(`mutant_bio_node_${i + 1}`, nodeGeo, i === 1 ? matMutagen : matSkin);
        nodeMesh.position.set(p[0], trunk.toUpperTorsoY(p[1]), p[2]);
        trunk.upperTorsoHost.add(nodeMesh);
        nodeGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('brute_heavy_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.095 * S, 0.084 * S, 0.028 * S, 0.012 * S, 2, 2.5);
    const buckleMesh = markNamedPart(makeMesh('brute_belt_buckle', buckleGeo, matHardware));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('brute_hazard_badge', buckleMesh, matBadgeDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.082 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = makeMesh('brute_hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const ringPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.010 * S);
    const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
    const hipRing = makeMesh('brute_hip_ring_l', ringGeo, matHardware);
    hipRing.position.set(ringPos[0], ringPos[1], ringPos[2]);
    hipRing.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(hipRing);
    ringGeo.dispose();

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.58, 0.004 * S);
    const packZ = -(backSlice.rz + 0.032 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packBodyGeo = makeRecessedPanel(0.22 * S, 0.23 * S, 0.095 * S, 0.022 * S, 0.018 * S, 0.012 * S, { upAxis: '-z' });
    const packBody = markNamedPart(makeMesh('mutagen_dorsal_pack', packBodyGeo, matArmor));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 1.12, 0], [L.rCanister * 1.12, 0.024 * S], [L.rCanister * 0.85, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const coreCylGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.72, 0], [L.rCanister * 0.74, L.canisterH], [0, L.canisterH]
    ], 14);
    const glassCylGeo = makeLatheProfile([
        [0, 0], [L.rCanister, 0], [L.rCanister, L.canisterH], [0, L.canisterH]
    ], 16);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cx = sgn * 0.062 * S;
        const cz = packZ - 0.048 * S;
        const cyBot = packY - L.canisterH * 0.5;

        const botCap = makeMesh(`mutagen_canister_bot_${side}`, capGeo, matHardware);
        botCap.position.set(cx, cyBot - 0.018 * S, cz);
        trunk.upperTorsoHost.add(botCap);

        const topCap = makeMesh(`mutagen_canister_top_${side}`, capGeo, matHardware);
        topCap.position.set(cx, cyBot + L.canisterH - 0.008 * S, cz);
        trunk.upperTorsoHost.add(topCap);

        const coreCyl = makeMesh(`mutagen_canister_core_${side}`, coreCylGeo, matMutagen, false);
        coreCyl.position.set(cx, cyBot, cz);
        trunk.upperTorsoHost.add(coreCyl);

        const glassCyl = makeMesh(`mutagen_canister_glass_${side}`, glassCylGeo, matGlass, false);
        glassCyl.position.set(cx, cyBot, cz);
        trunk.upperTorsoHost.add(glassCyl);

        const hosePts = [
            [cx, cyBot + L.canisterH + 0.018 * S, cz],
            [cx * 1.05, trunk.toUpperTorsoY(L.torsoH + 0.02 * S), cz + 0.05 * S],
            [sgn * 0.068 * S, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), -0.02 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, [0.014 * S, 0.013 * S, 0.012 * S], 14, 10, { profile: 'round' });
        trunk.upperTorsoHost.add(makeMesh(`mutagen_hose_${side}`, hoseGeo, matLeather));
        hoseGeo.dispose();
    }
    capGeo.dispose();
    coreCylGeo.dispose();
    glassCylGeo.dispose();

    const valveGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
    const valveWheel = makeMesh('mutagen_pack_valve', valveGeo, matHardware);
    valveWheel.position.set(0, packY + 0.125 * S, packZ - 0.01 * S);
    valveWheel.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(valveWheel);
    valveGeo.dispose();

    if (pauldronsTier >= 3) {
        const stackGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.13 * S], [0.032 * S, 0.145 * S], [0.022 * S, 0.155 * S], [0, 0.155 * S]
        ], 12);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stack = makeMesh(`dorsal_exhaust_${side}`, stackGeo, matArmor);
            stack.position.set(sgn * 0.11 * S, packY + 0.09 * S, packZ - 0.006 * S);
            stack.rotation.z = -sgn * 0.22;
            stack.rotation.x = -0.14;
            trunk.upperTorsoHost.add(stack);
        }
        stackGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(L.rNeck * 0.92, L.rNeck * 1.08, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.38, 0], [L.rNeck * 1.44, 0.018 * S], [L.rNeck * 1.36, 0.044 * S], [L.rNeck * 1.02, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const collarMesh = makeMesh('brute_neck_collar', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('brute_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browP = evalVinylHeadPoint(L.headH, sgn * 21, 14, 0.002 * S);
        const browGeo = makeRoundedBox(0.088 * S, 0.026 * S, 0.032 * S, 0.009 * S, 2, 2.3);
        const browMesh = makeMesh(`brute_brow_${side}`, browGeo, matSkin);
        browMesh.position.set(browP[0], L.headH * 0.46 + browP[1], browP[2]);
        browMesh.rotation.set(0.18, sgn * 0.24, -sgn * 0.26);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();

        const earP = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.010 * S);
        const earGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.026 * S, 0.010 * S, 2, 2.2, 0.72);
        const earMesh = makeMesh(`brute_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(earP[0], L.headH * 0.46 + earP[1], earP[2]);
        earMesh.rotation.set(0.08, -sgn * 0.32, sgn * 0.28);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
            const earRing = makeMesh('brute_ear_ring_l', earRingGeo, matHardware);
            earRing.position.set(earP[0] + 0.024 * S, L.headH * 0.46 + earP[1] - 0.014 * S, earP[2] + 0.006 * S);
            trunk.headPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw'
    });

    if (headgearStyle === 'mohawk_crest') {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matHardware });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);

        const studGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.012 * S, 0.030 * S], [0, 0.036 * S]], 8);
        for (let i = 0; i < 3; i++) {
            const sp = evalVinylHeadPoint(L.headH, 180, 26 + i * 16, -0.006 * S);
            const stud = makeMesh(`nape_bone_stud_${i + 1}`, studGeo, matBone);
            stud.position.set(sp[0], L.headH * 0.46 + sp[1], sp[2]);
            stud.rotation.x = -Math.PI * 0.42 + i * 0.16;
            trunk.headPivot.add(stud);
        }
        studGeo.dispose();
    } else if (headgearStyle === 'scrap_visor') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(underHair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.09, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, browOverhang: 0.022 * S, crownRidge: 0.016 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('brute_scrap_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('brute_tactical_visor', visorGeo, matMutagen, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        const cropHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {});
        cropHair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(cropHair.group);

        const hornRootL = evalVinylHeadPoint(L.headH, 44, 48, -0.014 * S);
        const hornPtsL = [
            [hornRootL[0], L.headH * 0.46 + hornRootL[1], hornRootL[2]],
            [hornRootL[0] + 0.065 * S, L.headH * 0.46 + hornRootL[1] + 0.068 * S, hornRootL[2] + 0.030 * S],
            [hornRootL[0] + 0.092 * S, L.headH * 0.46 + hornRootL[1] + 0.145 * S, hornRootL[2] + 0.072 * S]
        ];
        const hornGeoL = makeTaperedTube(hornPtsL, [0.034 * S, 0.022 * S, 0.007 * S], 12, 10, { profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh('brute_horn_l', hornGeoL, matBone)));
        hornGeoL.dispose();

        const hornRootR = evalVinylHeadPoint(L.headH, -44, 48, -0.014 * S);
        const hornPtsR = [
            [hornRootR[0], L.headH * 0.46 + hornRootR[1], hornRootR[2]],
            [hornRootR[0] - 0.055 * S, L.headH * 0.46 + hornRootR[1] + 0.056 * S, hornRootR[2] + 0.024 * S]
        ];
        const hornGeoR = makeTaperedTube(hornPtsR, [0.034 * S, 0.024 * S], 8, 10, { profile: 'round' });
        trunk.headPivot.add(markNamedPart(makeMesh('brute_horn_broken_r', hornGeoR, matBone)));
        hornGeoR.dispose();

        const bandGeo = new THREE.CylinderGeometry(0.031 * S, 0.034 * S, 0.024 * S, 10);
        const hornBand = makeMesh('brute_horn_band_r', bandGeo, matHardware);
        hornBand.position.set(hornRootR[0] - 0.028 * S, L.headH * 0.46 + hornRootR[1] + 0.028 * S, hornRootR[2] + 0.012 * S);
        hornBand.rotation.z = 0.72;
        trunk.headPivot.add(hornBand);
        bandGeo.dispose();
    }

    const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.007 * S, 0.048 * S], [0, 0.056 * S]], 8);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (side === 'l') {
            const shackleGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.62, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh('bicep_shackle_l', shackleGeo, matArmor));
            shackleGeo.dispose();
        }

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`brute_bracer_${side}`, bracerGeo, side === 'l' ? matArmor : matLeather)));
        bracerGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const sp = makeMesh(`bracer_spike_${side}_${k + 1}`, spikeGeo, matHardware);
            sp.position.set(sgn * 0.062 * S, -L.lowerArmLen * (0.36 + k * 0.28), 0);
            sp.rotation.z = -sgn * Math.PI * 0.5;
            arm.lowerAttachFrame.add(sp);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12
        });

        const knuckGeo = makeRoundedBox(0.022 * S, 0.064 * S, 0.028 * S, 0.007 * S, 2, 2.2);
        const knuckBar = makeMesh(`knuckle_guard_${side}`, knuckGeo, matHardware);
        knuckBar.position.set(mitten.gripLocalPos[0] + sgn * 0.028 * S, mitten.gripLocalPos[1], mitten.gripLocalPos[2] + 0.012 * S);
        mitten.host.add(knuckBar);
        knuckGeo.dispose();

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        const hasPauldron = (pauldronsTier >= 2) || (pauldronsTier === 1 && side === 'l');
        if (hasPauldron) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const asymBoost = side === 'l' ? 1.12 : 0.96;
            const pW = 0.145 * S * asymBoost * (0.86 + pauldronsTier * 0.10);
            const pH = 0.155 * S * asymBoost;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`brute_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = pauldronsTier >= 3 ? 3 : (side === 'l' ? 2 : 1);
            for (let sIdx = 0; sIdx < spikeCount; sIdx++) {
                const zOff = (sIdx - (spikeCount - 1) * 0.5) * 0.048 * S;
                const pSpike = makeMesh(`pauldron_spike_${side}_${sIdx + 1}`, spikeGeo, matHardware);
                pSpike.position.set(sgn * (pW * 0.46), 0.052 * S, zOff);
                pSpike.rotation.z = -sgn * 0.58;
                pPivot.add(pSpike);
            }
        }
    }
    spikeGeo.dispose();

    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.092 * S, 0.036 * S, 0.014 * S, 2, 2.3), 0.10);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.080 * S, rJoint: 0.066 * S, rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeMesh = makeMesh(`brute_knee_guard_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.022 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneeMesh);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matHardware
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }
    kneeGeo.dispose();

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), packZ - 0.058 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, -0.02 * S, L.headRz * 0.95], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(animGroup, { name: 'col_brute_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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