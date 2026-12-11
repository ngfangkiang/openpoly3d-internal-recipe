// Asset: elf_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Elf Berserker (biped_humanoid) with pointed articulated ears,
// open war-vest, asymmetric horned/fur pauldron tiers, skinned side braid & kilt tail, and runic back totem.

export const meta = {
    id: 'elf_berserker',
    name: 'Elf Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'elf', 'berserker', 'warrior', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_glade', options: ['crimson_glade', 'frost_valkyrie', 'obsidian_thorn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_circlet', options: ['war_circlet', 'horned_crown', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Glade', values: { colorway: 'crimson_glade', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'war_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Skirmisher', values: { colorway: 'crimson_glade', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Juggernaut', values: { colorway: 'obsidian_thorn', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blood-Moon Frenzy', values: { colorway: 'obsidian_thorn', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'horned_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Valkyrie', values: { colorway: 'frost_valkyrie', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'war_circlet', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_twin_waraxes', 'thornwood_totem_shield', 'wolf_pelt_mantle', 'elven_war_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_glade', 'frost_valkyrie', 'obsidian_thorn'], 'crimson_glade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['war_circlet', 'horned_crown', 'none'], 'war_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_glade: {
            tunic: '#B83344', leather: '#5A3A22', fur: '#CFC4B4', iron: '#4A525E',
            brass: '#D4A24C', skin: '#F4C8AC', hair: '#E5CFA2', pants: '#363C38',
            bone: '#E6DCC8', gem: '#FF6B2B'
        },
        frost_valkyrie: {
            tunic: '#2E5B88', leather: '#4B4440', fur: '#E8EEF4', iron: '#8FA0B2',
            brass: '#C9B37E', skin: '#F5D2BE', hair: '#DCE6F2', pants: '#2B3544',
            bone: '#EFECE6', gem: '#00E5FF'
        },
        obsidian_thorn: {
            tunic: '#5E2438', leather: '#2D272B', fur: '#68626B', iron: '#3A414A',
            brass: '#C88D3E', skin: '#E9BEAA', hair: '#2D2634', pants: '#23262E',
            bone: '#D9CDB8', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_glade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.045 * S
    });

    const matSkin = makeMat('mat_elf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matTunic = makeMat('mat_elf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_elf_pants', 'cloth_accent', { color: pal.pants, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matFur = makeMat('mat_elf_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_elf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBone = makeMat('mat_elf_bone', 'stone_mineral', { color: pal.bone, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone' });
    const matIron = makeMat('mat_elf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_elf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.32 });
    const matHair = makeMat('mat_elf_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_elf_sole', 'secondary_trim', { color: '#262A30', roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matBlush = makeMat('mat_elf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matGem = makeMat('mat_elf_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matChestRuneDecal = makeCanvasDecal('mat_chest_warpaint', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.moveTo(w * 0.26, h * 0.30);
        ctx.lineTo(w * 0.5, h * 0.50);
        ctx.lineTo(w * 0.74, h * 0.30);
        ctx.moveTo(w * 0.32, h * 0.62);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.68, h * 0.62);
        ctx.stroke();
    }, {
        width: 256, height: 256, transparent: true, roughness: 0.42, metalness: 0.06,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matTotemDecal = makeCanvasDecal('mat_back_totem_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.74, h * 0.64);
        ctx.lineTo(w * 0.26, h * 0.64);
        ctx.closePath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.stroke();
    }, {
        width: 256, height: 256, transparent: true, clipCircle: true, roughness: 0.32, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_glade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_elf_skin) matByName.mat_elf_skin.color.set(p.skin);
        if (matByName.mat_elf_tunic) matByName.mat_elf_tunic.color.set(p.tunic);
        if (matByName.mat_elf_pants) matByName.mat_elf_pants.color.set(p.pants);
        if (matByName.mat_elf_fur) matByName.mat_elf_fur.color.set(p.fur);
        if (matByName.mat_elf_leather) matByName.mat_elf_leather.color.set(p.leather);
        if (matByName.mat_elf_bone) matByName.mat_elf_bone.color.set(p.bone);
        if (matByName.mat_elf_iron) matByName.mat_elf_iron.color.set(p.iron);
        if (matByName.mat_elf_brass) matByName.mat_elf_brass.color.set(p.brass);
        if (matByName.mat_elf_hair) matByName.mat_elf_hair.color.set(p.hair);
        if (matByName.mat_elf_gem) {
            matByName.mat_elf_gem.color.set(g);
            setDayEmissive(matByName.mat_elf_gem, g, 0.25);
            setNightEmissive(matByName.mat_elf_gem, g, 1.45);
        }
        if (matByName.mat_chest_warpaint) {
            setDayEmissive(matByName.mat_chest_warpaint, g, 0.12);
            setNightEmissive(matByName.mat_chest_warpaint, g, 1.15);
        }
        if (matByName.mat_back_totem_rune) {
            setDayEmissive(matByName.mat_back_totem_rune, g, 0.18);
            setNightEmissive(matByName.mat_back_totem_rune, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    mountSurfaceDecal('chest_warpaint_decal', torsoMesh, matChestRuneDecal, [0.11 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.055 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.016 * S, openFrontDeg: 84, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matTunic)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.026 * S, 0.010 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const beltGemGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const beltGem = makeMesh('char_belt_gem', beltGemGeo, matGem, false);
    beltGem.rotation.z = Math.PI * 0.25;
    beltGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(beltGem);
    beltGemGeo.dispose();

    for (const [idx, ang] of [-0.95, -0.48, 0.48, 0.95].entries()) {
        const rp = torsoSpec.evalOuterSurfaceAt(0.098 * S, ang, 0.003 * S);
        const rivet = makeMesh(`belt_rivet_${idx}`, new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.014 * S, 8), matBrass);
        rivet.position.set(rp[0], rp[1], rp[2]);
        rivet.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(rivet);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, Math.PI * 0.56, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.068 * S, 0.030 * S, 0.050 * S, 0.008 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matBrass);
    pouchFlap.position.set(pouchPos[0], pouchPos[1] + 0.028 * S, pouchPos[2]);
    pouchFlap.rotation.y = Math.PI * 0.5;
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.92, 0.01 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, u] of [0.24, 0.50, 0.76].entries()) {
        const cy = L.torsoH * (0.90 - u * 0.72);
        const cAng = (0.34 - u * 0.72) * 1.15;
        const cp = torsoSpec.evalOuterSurfaceAt(cy, cAng, 0.018 * S);
        const clasp = makeMesh(`bandolier_clasp_${idx}`, makeRoundedBox(0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
        clasp.position.set(cp[0], cp[1], cp[2]);
        clasp.rotation.set(0, cAng, 0.62);
        trunk.torsoPivot.add(clasp);
    }

    const furPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * 0.18 + (i / 14) * Math.PI * 1.36;
        const fp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.5 + a, 0.010 * S);
        furPts.push([fp[0], trunk.toUpperTorsoY(fp[1] + 0.012 * S), fp[2]]);
    }
    const furCollarGeo = makeTaperedTube(furPts, 0.034 * S, 18, 10, { profile: 'round' });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('fur_collar_ring', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    for (const [idx, ang] of [-2.45, -1.75, 1.75, 2.45].entries()) {
        const tp = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, ang, 0.024 * S);
        const tuftGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.042 * S, 0.016 * S, 2, 2.3);
        const tuft = makeMesh(`fur_collar_tuft_${idx}`, tuftGeo, matFur);
        tuft.position.set(tp[0], trunk.toUpperTorsoY(tp[1]), tp[2]);
        tuft.rotation.set(0.18, ang, (idx < 2 ? 1 : -1) * 0.22);
        trunk.upperTorsoHost.add(tuft);
        tuftGeo.dispose();
    }

    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.66, 0.012 * S);
    const backTotemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.135 * S, 0.026 * S, 0.032 * S, 2, 2.4), 0.10);
    const backTotemPlate = markNamedPart(makeMesh('back_totem_plate', backTotemGeo, matIron));
    backTotemPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.008 * S));
    trunk.upperTorsoHost.add(backTotemPlate);
    backTotemGeo.dispose();

    mountSurfaceDecal('back_totem_decal', backTotemPlate, matTotemDecal, [0.102 * S, 0.102 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const backGemGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.008 * S, 2, 2.2);
    const backGem = makeMesh('back_totem_gem', backGemGeo, matGem, false);
    backGem.rotation.z = Math.PI * 0.25;
    backGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.024 * S));
    trunk.upperTorsoHost.add(backGem);
    backGemGeo.dispose();

    const kiltPivot = makeBonePivot('kilt_tail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.012 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] }
    });
    const kiltGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.14,
        curveZ: -0.05 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const kiltRig = bindAutoSkinByAxis('kilt_tail', kiltGeo, matTunic, {
        boneCount: 3, bonePrefix: 'kilt_tail', axis: 'y', invert: true, pinRoot: true, parent: kiltPivot
    });
    kiltRig.mesh.receiveShadow = false;
    for (const b of kiltRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-12, 42], y: [-18, 18], z: [-18, 18] } });
    }
    kiltGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const chokerPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        chokerPts.push([Math.sin(a) * 0.066 * S, trunk.toUpperTorsoY(L.torsoH + 0.006 * S), Math.cos(a) * 0.066 * S]);
    }
    const chokerGeo = makeTaperedTube(chokerPts, 0.011 * S, 16, 8, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('neck_choker', chokerGeo, matLeather));
    chokerGeo.dispose();

    const fangGeo = makeTaperedTube([[0, 0, 0], [0, -0.028 * S, 0.010 * S], [0, -0.050 * S, 0.002 * S]], [0.009 * S, 0.006 * S, 0.0015 * S], 8, 8);
    const fangPendant = makeMesh('neck_fang_pendant', fangGeo, matBone);
    fangPendant.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.004 * S), 0.068 * S);
    trunk.upperTorsoHost.add(fangPendant);
    fangGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const browGeo = makeRoundedBox(0.066 * S, 0.015 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const brow = makeMesh(`brow_${side}`, browGeo, matHair);
        const bp = evalVinylHeadPoint(L.headH, sgn * 22, 11, 0.004 * S);
        brow.position.set(bp[0], L.headCenterY + bp[1], bp[2]);
        brow.rotation.set(0.08, sgn * 0.34, -sgn * 0.24);
        trunk.headPivot.add(brow);
        browGeo.dispose();

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.4);
        const blush = makeMesh(`blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ep = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.014 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [ep[0], L.headCenterY + ep[1], ep[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-14, 14] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, 0.016 * S, -0.022 * S],
            [sgn * 0.118 * S, 0.042 * S, -0.052 * S],
            [sgn * 0.168 * S, 0.068 * S, -0.072 * S]
        ], [0.026 * S, 0.022 * S, 0.013 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 1.5, normalHint: [0, 1, 0]
        });
        earPivot.add(markNamedPart(makeMesh(`elf_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
            const earCuff = makeMesh('ear_cuff_l', cuffGeo, matBrass);
            earCuff.position.set(0.088 * S, 0.029 * S, -0.038 * S);
            earCuff.rotation.set(0.35, 0.42, Math.PI * 0.42);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true, claspMat: matBrass });
    hair.group.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(hair.group);

    const braidStart = evalVinylHeadPoint(L.headH, -76, -12, 0.004 * S);
    const braidRig = makeSkinnedTube('side_braid', [
        [braidStart[0], L.headCenterY + braidStart[1], braidStart[2]],
        [braidStart[0] - 0.018 * S, L.headCenterY + braidStart[1] - 0.09 * S, braidStart[2] + 0.032 * S],
        [braidStart[0] - 0.010 * S, L.headCenterY + braidStart[1] - 0.18 * S, braidStart[2] + 0.055 * S],
        [braidStart[0] + 0.004 * S, L.headCenterY + braidStart[1] - 0.25 * S, braidStart[2] + 0.068 * S]
    ], [0.020 * S, 0.017 * S, 0.013 * S, 0.007 * S], matHair, {
        boneCount: 3, bonePrefix: 'braid', parent: trunk.headPivot, tubularSeg: 12, radialSeg: 8
    });
    for (const b of braidRig.bones) {
        registerJoint(b, { role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-24, 24] } });
    }
    const braidClasp = makeMesh('braid_clasp', new THREE.CylinderGeometry(0.014 * S, 0.013 * S, 0.020 * S, 8), matBrass);
    braidClasp.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.022 * S, braidRig.tipLocalPos[2]);
    braidRig.tipBone.add(braidClasp);

    if (headgearStyle !== 'none') {
        const circletPts = [];
        for (let i = 0; i <= 18; i++) {
            const az = -180 + (i / 18) * 360;
            const el = 30 + Math.cos((az * Math.PI) / 180) * 5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            circletPts.push([pt[0], L.headCenterY + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, headgearStyle === 'horned_crown' ? 0.018 * S : 0.013 * S, 24, 8, {
            closed: true, profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('headgear_circlet', circletGeo, headgearStyle === 'horned_crown' ? matIron : matBrass)));
        circletGeo.dispose();

        const browCenter = evalVinylHeadPoint(L.headH, 0, 35, 0.025 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.058 * S, 0.024 * S, 0.008 * S, 2, 2.3), 0.14);
        const crestMesh = makeMesh('headgear_crest', crestGeo, matBrass);
        crestMesh.position.set(browCenter[0], L.headCenterY + browCenter[1] + 0.012 * S, browCenter[2]);
        crestMesh.rotation.set(-0.22, 0, Math.PI * 0.25);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const browGem = makeMesh('headgear_gem', makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2), matGem, false);
        browGem.position.set(browCenter[0], L.headCenterY + browCenter[1] + 0.012 * S, browCenter[2] + 0.012 * S);
        browGem.rotation.set(-0.22, 0, Math.PI * 0.25);
        trunk.headPivot.add(browGem);

        if (headgearStyle === 'horned_crown') {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const hp = evalVinylHeadPoint(L.headH, sgn * 52, 42, 0.012 * S);
                const tipScale = side === 'r' ? 0.84 : 1.0;
                const hornGeo = makeTaperedTube([
                    [hp[0], L.headCenterY + hp[1], hp[2]],
                    [hp[0] + sgn * 0.075 * S, L.headCenterY + hp[1] + 0.045 * S, hp[2] + 0.018 * S],
                    [hp[0] + sgn * 0.115 * S * tipScale, L.headCenterY + hp[1] + 0.135 * S * tipScale, hp[2] + 0.036 * S * tipScale],
                    [hp[0] + sgn * 0.088 * S * tipScale, L.headCenterY + hp[1] + 0.205 * S * tipScale, hp[2] + 0.055 * S * tipScale]
                ], [0.028 * S, 0.022 * S, 0.013 * S, 0.003 * S], 12, 8);
                trunk.headPivot.add(markNamedPart(makeMesh(`crown_horn_${side}`, hornGeo, matBone)));
                hornGeo.dispose();

                const hornCollar = makeMesh(`crown_horn_collar_${side}`, new THREE.CylinderGeometry(0.031 * S, 0.033 * S, 0.022 * S, 8), matBrass);
                hornCollar.position.set(hp[0] + sgn * 0.014 * S, L.headCenterY + hp[1] + 0.008 * S, hp[2] + 0.004 * S);
                hornCollar.rotation.z = -sgn * 0.95;
                trunk.headPivot.add(hornCollar);
            }
        }
    }

    let rightLeg = null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const vambraceGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.062 * S, 0.115 * S, 0.014 * S, 14 / S, 0, { oval: 0.45 }), 0.12);
        const vambrace = makeMesh(`vambrace_plate_${side}`, vambraceGeo, matIron);
        vambrace.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.50, 0);
        vambrace.rotation.y = sgn * Math.PI * 0.5;
        arm.lowerAttachFrame.add(vambrace);
        vambraceGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.62,
                clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            arm.upperAttachFrame.add(makeMesh('armband_l', bandGeo, matBrass));
            bandGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const padGeo = makeCurvedPatch(0.105 * S, 0.105 * S, 0.016 * S, 18 / S, 10 / S, { oval: 0.72 });
            const padMesh = makeMesh(`shoulder_pad_${side}`, padGeo, matLeather);
            padMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.044 * S), 0);
            padMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        } else {
            const isHeroHeavy = pauldronsTier === 3 || side === 'l';
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = (isHeroHeavy ? 0.145 : 0.115) * S * (0.92 + pauldronsTier * 0.06);
            const pH = (isHeroHeavy ? 0.15 : 0.12) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, isHeroHeavy ? matIron : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (isHeroHeavy) {
                const rimGeo = makeRoundedBox(pW * 0.76, 0.028 * S, pH * 0.86, 0.010 * S, 2, 2.3);
                const rimFur = makeMesh(`pauldron_fur_${side}`, rimGeo, matFur);
                rimFur.position.set(sgn * (pW * 0.24), 0.006 * S, 0);
                rimFur.rotation.z = -sgn * 0.38;
                pPivot.add(rimFur);
                rimGeo.dispose();

                const spikeGeo = makeTaperedTube([
                    [sgn * (pW * 0.48), 0.036 * S, 0],
                    [sgn * (pW * 0.74), 0.072 * S, 0.008 * S],
                    [sgn * (pW * 0.92), 0.122 * S, 0.014 * S]
                ], [0.020 * S, 0.014 * S, 0.003 * S], 10, 8);
                pPivot.add(makeMesh(`pauldron_spike_${side}`, spikeGeo, matBone));
                spikeGeo.dispose();

                if (pauldronsTier === 3) {
                    const stud = makeMesh(`pauldron_rune_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.2), matGem, false);
                    stud.position.set(sgn * (pW * 0.58), 0.036 * S, 0.045 * S);
                    stud.rotation.set(0, sgn * 0.4, Math.PI * 0.25);
                    pPivot.add(stud);
                }
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        if (side === 'r') rightLeg = leg;
        const relaxedUpper = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-52, 42], y: [-24, 24], z: side === 'l' ? [-12, 34] : [-34, 12] }
        };
        registerJoint(leg.upperBone, relaxedUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.078 * S, 0.074 * S, 0.016 * S, 12 / S, 8 / S, { oval: 0.65 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeGuard.position.set(0, -0.022 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighStrapGeo = makeConformedLimbCuff(leg, {
                segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56,
                clearance: 0.014 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
            });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', thighStrapGeo, matLeather));
            thighStrapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S });

        const bootFurGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.52,
            clearance: 0.024 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_${side}`, bootFurGeo, matFur));
        bootFurGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.026 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.082 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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