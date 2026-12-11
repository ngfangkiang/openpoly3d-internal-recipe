// Asset: goblin_chief | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'goblin_chief',
    name: 'Goblin Chief',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'orc', 'monster', 'boss', 'chief', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_warlord', options: ['moss_warlord', 'ashen_raider', 'crimson_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.28, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'bone_crown', options: ['bone_crown', 'war_helm', 'mohawk_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moss Warlord',
            values: { colorway: 'moss_warlord', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'bone_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Raider',
            values: { colorway: 'moss_warlord', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Iron Warchief',
            values: { colorway: 'ashen_raider', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, headgearStyle: 'war_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Blood Shaman',
            values: { colorway: 'crimson_shaman', accentColor: '#FF3B6B', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'bone_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Horned Marauder',
            values: { colorway: 'ashen_raider', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'war_helm', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['goblin_cleaver_axe', 'spiked_war_shield', 'tribal_totem_banner', 'dungeon_loot_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeSubdividedSheet, makeHelmetShell, bakeConvexEdgeHighlight, makeVinylHead,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_warlord', 'ashen_raider', 'crimson_shaman'], 'moss_warlord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['bone_crown', 'war_helm', 'mohawk_bare'], 'bone_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_warlord: { skin: '#5E8C43', cloth: '#B8383E', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', bone: '#E8DEC8', hair: '#262A34', gem: '#FF9E2C' },
        ashen_raider: { skin: '#6C7D5A', cloth: '#3A404C', leather: '#453328', iron: '#48525E', brass: '#C68B45', bone: '#E2D6BE', hair: '#2B2F3A', gem: '#00E5FF' },
        crimson_shaman: { skin: '#637C42', cloth: '#7A2848', leather: '#3E2924', iron: '#4A3F38', brass: '#E0B44A', bone: '#EDE2CE', hair: '#232732', gem: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_warlord;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        headCenterY: 0.42 * S * 0.46,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.25 * S,
        pelvisD: 0.21 * S,
        hipY: 0.64 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.30 * S,
        lowerLegLen: 0.30 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matCloth = makeMat('mat_goblin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matBone = makeMat('mat_goblin_bone', 'primary_surface', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_goblin_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25, nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_goblin_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#2B2420';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.74, h * 0.46);
        ctx.lineTo(w * 0.64, h * 0.76);
        ctx.lineTo(w * 0.36, h * 0.76);
        ctx.lineTo(w * 0.26, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B2420';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.44);
        ctx.lineTo(w * 0.46, h * 0.50);
        ctx.lineTo(w * 0.38, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.66, h * 0.44);
        ctx.lineTo(w * 0.54, h * 0.50);
        ctx.lineTo(w * 0.62, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_warlord;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_cloth) matByName.mat_goblin_cloth.color.set(p.cloth);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.iron);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_bone) matByName.mat_goblin_bone.color.set(p.bone);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_gem) {
            matByName.mat_goblin_gem.color.set(g);
            setDayEmissive(matByName.mat_goblin_gem, g, 0.25);
            setNightEmissive(matByName.mat_goblin_gem, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso, Pelvis & Layered Warlord Armor
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, L.pelvisD), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 40, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matIron));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    // Circular Warlord Belt Medallion + Tribal Emblem Decal
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const rBuckle = 0.034 * S;
    const buckleGeo = makeLatheProfile([[0, -0.010 * S], [rBuckle, -0.010 * S], [rBuckle * 1.04, 0], [rBuckle * 0.94, 0.012 * S], [0, 0.012 * S]], 16);
    buckleGeo.rotateX(Math.PI * 0.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_emblem_decal', buckle, matEmblem, [rBuckle * 1.68, rBuckle * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Hero Asymmetry 1: Diagonal Trophy Bandolier + Bone Teeth
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.40, 0.11 * S, 0.04 * S],
        { inBackMountSpace: false, strapWidth: 0.048 * S, strapThick: 0.014 * S, clearance: 0.032 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, frac] of [0.28, 0.50, 0.72].entries()) {
        const yTooth = L.torsoH * (0.26 + frac * 0.54);
        const azTooth = (frac - 0.5) * 0.95;
        const pTooth = torsoSpec.evalOuterSurfaceAt(yTooth, azTooth, 0.012 * S);
        const fangGeo = makeTaperedTube([[0, 0, 0], [0.004 * S, -0.022 * S, 0.012 * S], [0.006 * S, -0.048 * S, 0.004 * S]], [0.009 * S, 0.006 * S, 0.0015 * S], 6, 8);
        const fang = makeMesh(`bandolier_tooth_${idx}`, fangGeo, matBone);
        fang.position.set(pTooth[0], pTooth[1], pTooth[2]);
        fang.rotation.set(0.15, azTooth, -0.35);
        trunk.torsoPivot.add(fang);
        fangGeo.dispose();
    }

    // Hero Asymmetry 2: Left Hip Trophy Pouch
    const pouchGeo = makeRoundedBox(0.088 * S, 0.105 * S, 0.068 * S, 0.018 * S, 2, 2.3);
    const pouch = makeMesh('hip_pouch_l', pouchGeo, matLeather);
    pouch.position.set(pelvisW * 0.5 + 0.022 * S, 0.04 * S, 0.02 * S);
    pouch.rotation.set(0, 0, -0.10);
    trunk.hipsPivot.add(pouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.092 * S, 0.045 * S, 0.074 * S, 0.012 * S, 2, 2.3);
    const flap = makeMesh('hip_pouch_flap_l', flapGeo, matCloth);
    flap.position.set(0, 0.036 * S, 0.002 * S);
    pouch.add(flap);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const clasp = makeMesh('hip_pouch_clasp_l', claspGeo, matBrass, false);
    clasp.position.set(0.042 * S, 0.014 * S, 0);
    pouch.add(clasp);
    claspGeo.dispose();

    // Front Armored Tasset + Skinned Rear Tribal Loincloth
    const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.16 * S, 0.19 * S, 0.020 * S, 1.8 / Math.max(0.08, 0.16 * S), 0.6, { oval: 0.35 }), 0.10);
    const tasset = makeMesh('front_tasset', tassetGeo, matCloth);
    tasset.position.set(0, -0.055 * S, L.pelvisD * 0.5 + 0.022 * S);
    tasset.rotation.set(-0.08, 0, 0);
    trunk.hipsPivot.add(tasset);
    tassetGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rStud = 0.011 * S;
        const stud = makeMesh(`tasset_stud_${side}`, new THREE.SphereGeometry(rStud, 8, 6), matBrass, false);
        stud.position.set(sgn * 0.048 * S, 0.045 * S, 0.012 * S);
        tasset.add(stud);
    }

    const loinclothPivot = makeBonePivot('loincloth_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const rearClothGeo = makeSubdividedSheet(0.20 * S, 0.24 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.85, bottomWidthRatio: 1.18,
        curveZ: -0.05 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const rearClothRig = bindAutoSkinByAxis('rear_loincloth', rearClothGeo, matCloth, {
        boneCount: 2, bonePrefix: 'loincloth', axis: 'y', invert: true, pinRoot: true, parent: loinclothPivot
    });
    if (rearClothRig && rearClothRig.mesh) rearClothRig.mesh.receiveShadow = false;
    rearClothGeo.dispose();

    // Back-View Focal Anchor: Riveted Dorsal Armor Plate + Shaman Talisman + Trophy Tusks
    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S * buildWidth, 0.24 * S, 0.022 * S, 2.2 / Math.max(0.1, 0.22 * S), 0.7, { oval: 0.45 }), 0.12);
    const backPlate = markNamedPart(makeMesh('back_armor_plate', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.68), -(L.torsoD * 0.5 + 0.022 * S));
    backPlate.rotation.set(0, Math.PI, 0);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    const rTalisman = 0.036 * S;
    const talismanRingGeo = new THREE.TorusGeometry(rTalisman, 0.008 * S, 8, 16);
    const talismanRing = makeMesh('back_talisman_ring', talismanRingGeo, matBrass, false);
    talismanRing.position.set(0, 0.01 * S, 0.016 * S);
    backPlate.add(talismanRing);
    talismanRingGeo.dispose();

    const rBackGem = 0.022 * S;
    const backGem = makeMesh('back_talisman_gem', new THREE.OctahedronGeometry(rBackGem, 1), matGem, false);
    backGem.position.set(0, 0.01 * S, 0.018 * S);
    backPlate.add(backGem);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rRivet = 0.010 * S;
        const rivet = makeMesh(`back_rivet_${side}`, new THREE.SphereGeometry(rRivet, 8, 6), matBrass, false);
        rivet.position.set(sgn * 0.072 * S, -0.068 * S, 0.014 * S);
        backPlate.add(rivet);

        const tuskGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.048 * S, 0.055 * S, 0.038 * S], [sgn * 0.088 * S, 0.135 * S, 0.018 * S]],
            [0.016 * S, 0.011 * S, 0.003 * S], 8, 8
        );
        const backTusk = makeMesh(`back_trophy_tusk_${side}`, tuskGeo, matBone);
        backTusk.position.set(sgn * 0.065 * S, 0.055 * S, 0.008 * S);
        backPlate.add(backTusk);
        tuskGeo.dispose();
    }

    // Neck Bridge + Fang Necklace
    const rNeckTop = 0.058 * S;
    const rNeckBot = 0.066 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeckTop, rNeckBot, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarRingGeo = new THREE.TorusGeometry(0.078 * S, 0.012 * S, 8, 18);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('neck_collar_ring', collarRingGeo, matLeather);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0.006 * S);
    trunk.upperTorsoHost.add(collarRing);
    collarRingGeo.dispose();

    for (const [idx, angDeg] of [-28, 0, 28].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const neckFangGeo = makeTaperedTube([[0, 0, 0], [0, -0.026 * S, 0.014 * S], [0, -0.054 * S, 0.006 * S]], [0.009 * S, 0.006 * S, 0.0018 * S], 6, 8);
        const neckFang = makeMesh(`neck_fang_${idx}`, neckFangGeo, matBone);
        neckFang.position.set(Math.sin(rad) * 0.084 * S, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), Math.cos(rad) * 0.084 * S + 0.004 * S);
        neckFang.rotation.set(0, rad, 0);
        trunk.upperTorsoHost.add(neckFang);
        neckFangGeo.dispose();
    }

    // Head, Eyes, Brows, Feral Snout & Tusked Jaw
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const browInner = evalVinylHeadPoint(L.headH, sgn * 8, 8, 0.008 * S);
        const browOuter = evalVinylHeadPoint(L.headH, sgn * 36, 15, 0.006 * S);
        const browGeo = makeTaperedTube(
            [[browInner[0], browInner[1] + L.headCenterY, browInner[2]], [browOuter[0], browOuter[1] + L.headCenterY, browOuter[2]]],
            [0.014 * S, 0.009 * S], 6, 8
        );
        trunk.headPivot.add(makeMesh(`brow_ridge_${side}`, browGeo, matSkin));
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matSkin, teeth: matBone },
        { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle }
    );

    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, [0, -0.02 * S, 0.14 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    // Articulated Pointed Goblin Ears (+ Asymmetric Gold Earring on Left Ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 86, -2, -0.015 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + L.headCenterY, earAnchor[2]], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [sgn * 0.085 * S, 0.018 * S, -0.032 * S],
                [sgn * 0.185 * S, 0.042 * S, -0.082 * S],
                [sgn * 0.245 * S, 0.056 * S, -0.112 * S]
            ],
            [0.034 * S, 0.028 * S, 0.016 * S, 0.003 * S],
            10, 8, { profile: 'blade_lock', normalHint: [0, 1, 0] }
        );
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            const rEarRing = 0.022 * S;
            const ringGeo = new THREE.TorusGeometry(rEarRing, 0.0055 * S, 8, 16);
            const earRing = makeMesh('ear_ring_l', ringGeo, matBrass, false);
            earRing.position.set(sgn * 0.135 * S, 0.008 * S, -0.056 * S);
            earRing.rotation.set(0.2, 0.45, 0);
            earPivot.add(earRing);
            ringGeo.dispose();
        }
    }

    // Headgear Structure Variants: bone_crown | war_helm | mohawk_bare
    if (headgearStyle === 'bone_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const crownPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 42, 0.014 * S);
            crownPts.push([p[0], p[1] + L.headCenterY, p[2]]);
        }
        const circletGeo = makeTaperedTube(crownPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('chief_bone_circlet', circletGeo, matIron)));
        circletGeo.dispose();

        for (const [idx, az] of [-58, -28, 0, 28, 58].entries()) {
            const base = evalVinylHeadPoint(L.headH, az, 43, 0.015 * S);
            const hSpike = idx === 2 ? 0.125 * S : (idx === 1 || idx === 3 ? 0.095 * S : 0.072 * S);
            const rad = (az * Math.PI) / 180;
            const spikeGeo = makeTaperedTube(
                [
                    [base[0], base[1] + L.headCenterY, base[2]],
                    [base[0] + Math.sin(rad) * 0.018 * S, base[1] + L.headCenterY + hSpike * 0.55, base[2] + Math.cos(rad) * 0.018 * S],
                    [base[0] + Math.sin(rad) * 0.008 * S, base[1] + L.headCenterY + hSpike, base[2] + Math.cos(rad) * 0.024 * S]
                ],
                [0.017 * S, 0.011 * S, 0.0025 * S], 6, 8
            );
            trunk.headPivot.add(makeMesh(`crown_bone_spike_${idx}`, spikeGeo, matBone));
            spikeGeo.dispose();
        }

        const gemAnchor = evalVinylHeadPoint(L.headH, 0, 42, 0.026 * S);
        const rCrownGem = 0.020 * S;
        const crownGem = makeMesh('crown_center_gem', new THREE.OctahedronGeometry(rCrownGem, 1), matGem, false);
        crownGem.position.set(gemAnchor[0], gemAnchor[1] + L.headCenterY, gemAnchor[2]);
        trunk.headPivot.add(crownGem);
    } else if (headgearStyle === 'war_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = { style: 'combat_helm', expand: 1.09, browOverhang: 0.026 * S, crownRidge: 0.024 * S, faceOpenHalfWDeg: 56 };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('chief_war_helm', helmGeo, matIron));
        helmMesh.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Asymmetric Battle Horns (left full, right battle-chipped)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 62, 34, 0.018 * S);
            const hornLen = side === 'l' ? 1.0 : 0.62;
            const hornGeo = makeTaperedTube(
                [
                    [hBase[0], hBase[1] + L.headCenterY, hBase[2]],
                    [hBase[0] + sgn * 0.075 * S * hornLen, hBase[1] + L.headCenterY + 0.032 * S * hornLen, hBase[2] + 0.025 * S * hornLen],
                    [hBase[0] + sgn * 0.125 * S * hornLen, hBase[1] + L.headCenterY + 0.105 * S * hornLen, hBase[2] + 0.055 * S * hornLen]
                ],
                [0.028 * S, 0.020 * S, side === 'l' ? 0.004 * S : 0.013 * S], 8, 10
            );
            trunk.headPivot.add(makeMesh(`helm_horn_${side}`, hornGeo, matBone));
            hornGeo.dispose();
        }

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 32, 0.044 * S);
        const rHelmGem = 0.018 * S;
        const helmGem = makeMesh('helm_brow_gem', new THREE.OctahedronGeometry(rHelmGem, 1), matGem, false);
        helmGem.position.set(browGemPos[0], browGemPos[1] + L.headCenterY, browGemPos[2]);
        trunk.headPivot.add(helmGem);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headCenterY, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.010 * S);
            bandPts.push([p[0], p[1] + L.headCenterY, p[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { closed: true, profile: 'strap', normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('war_headband', bandGeo, matCloth));
        bandGeo.dispose();
    }

    // Skinned Arms, Studded Bracers, Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        const bracer = makeMesh(`bracer_${side}`, bracerGeo, matLeather);
        arm.lowerAttachFrame.add(bracer);
        bracerGeo.dispose();

        for (const [idx, yFrac] of [0.35, 0.68].entries()) {
            const rBracerStud = 0.009 * S;
            const bStud = makeMesh(`bracer_stud_${side}_${idx}`, new THREE.SphereGeometry(rBracerStud, 8, 6), matBrass, false);
            bStud.position.set(sgn * 0.054 * S, -L.lowerArmLen * yFrac, 0.014 * S);
            arm.lowerAttachFrame.add(bStud);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.88, 0.032 * S, 0.028 * S, 2.6 / Math.max(0.05, pW), 0.6, { oval: 0.3 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matBrass);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pTrim.position.set(sgn * (pW * 0.44), 0.012 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                for (const [sIdx, zOff] of [-0.032, 0.032].entries()) {
                    const spGeo = makeTaperedTube(
                        [[0, 0, 0], [sgn * 0.025 * S, 0.048 * S, zOff * 0.4 * S], [sgn * 0.045 * S, 0.095 * S, zOff * 0.6 * S]],
                        [0.014 * S, 0.009 * S, 0.002 * S], 6, 8
                    );
                    const sp = makeMesh(`pauldron_spike_${side}_${sIdx}`, spGeo, matBone);
                    sp.position.set(sgn * (pW * 0.28), 0.030 * S, zOff * S);
                    pPivot.add(sp);
                    spGeo.dispose();
                }
            }
        }
    }

    // Skinned Legs, Knee Guards & Stylized Warlord Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCloth, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.34, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_guard_${side}`, kneeGeo, matIron));
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Standard & Role-Extended Sockets + Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.5 + 0.042 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.02 * S, -0.04 * S], [0.25, 0, 0.15], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.04 * S, 0.05 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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