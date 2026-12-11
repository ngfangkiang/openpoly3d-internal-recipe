// Asset: skeleton_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi

export const meta = {
    id: 'skeleton_king',
    name: 'Skeleton King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'undead', 'king', 'paladin', 'knight', 'boss', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cursed_gold', options: ['cursed_gold', 'frost_lich', 'ashen_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'horned_diadem', 'bare_skull'] },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cursed Sovereign', values: { colorway: 'cursed_gold', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'royal_crown', hasCape: true, scale: 1.0 } },
        compact_min: { label: 'Crypt Thrall', values: { colorway: 'ashen_warlord', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'bare_skull', hasCape: false, scale: 0.85 } },
        grand_max: { label: 'Dread Emperor', values: { colorway: 'cursed_gold', accentColor: '#FF3B6B', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_diadem', hasCape: true, scale: 1.2 } },
        night_or_state: { label: 'Soulfire Lich', values: { colorway: 'frost_lich', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'royal_crown', hasCape: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ashen Warlord', values: { colorway: 'ashen_warlord', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'horned_diadem', hasCape: false, scale: 1.05 } }
    },
    relatedAssets: ['cursed_greatsword', 'royal_bone_shield', 'crypt_throne_diorama', 'soulfire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cursed_gold', 'frost_lich', 'ashen_warlord'], 'cursed_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['royal_crown', 'horned_diadem', 'bare_skull'], 'royal_crown');
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, hasCape, scale: S });

    const PALETTES = {
        cursed_gold: { bone: '#EAE2D0', cape: '#8F1F2E', iron: '#363C47', gold: '#D4A24C', leather: '#422B1E', cavity: '#191C22', soul: '#38F29A' },
        frost_lich: { bone: '#DCE6F0', cape: '#22436B', iron: '#2C3442', gold: '#B8C4D0', leather: '#252A36', cavity: '#141922', soul: '#00E5FF' },
        ashen_warlord: { bone: '#C8BEA8', cape: '#7C2D23', iron: '#2E3138', gold: '#B87B3E', leather: '#3B2820', cavity: '#18161A', soul: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.cursed_gold;
    const soulHex = resolveHex(accentColor, pal.soul);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matBone = makeMat('mat_king_bone', 'organic_skin', { color: pal.bone, roughness: 0.54, metalness: 0.02, microKind: 'horn_bone' });
    const matCape = makeMat('mat_king_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_king_iron', 'primary_surface', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
    const matGold = makeMat('mat_king_gold', 'metal_hardware', { color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matLeather = makeMat('mat_king_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCavity = makeMat('mat_king_cavity', 'stone_mineral', { color: pal.cavity, roughness: 0.90, metalness: 0.02 });
    const matSoul = makeMat('mat_king_soul', 'emissive_core', {
        color: soulHex, roughness: 0.12, metalness: 0.10,
        emissive: soulHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: soulHex, dayEmissiveIntensity: 0.45,
        nightEmissive: soulHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSkullFaceDecal = makeCanvasDecal('decal_skull_face', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Inverted-heart nasal cavity
        ctx.fillStyle = '#181B22';
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.24);
        ctx.quadraticCurveTo(w * 0.41, h * 0.38, w * 0.43, h * 0.46);
        ctx.quadraticCurveTo(w * 0.48, h * 0.49, w * 0.50, h * 0.42);
        ctx.quadraticCurveTo(w * 0.52, h * 0.49, w * 0.57, h * 0.46);
        ctx.quadraticCurveTo(w * 0.59, h * 0.38, w * 0.50, h * 0.24);
        ctx.closePath();
        ctx.fill();
        // Stylized skeletal grin and vertical tooth sutures
        ctx.strokeStyle = '#181B22';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.68);
        ctx.quadraticCurveTo(w * 0.50, h * 0.76, w * 0.78, h * 0.68);
        ctx.stroke();
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 5; i++) {
            const tx = w * (0.30 + i * 0.10);
            ctx.beginPath();
            ctx.moveTo(tx, h * 0.61);
            ctx.lineTo(tx, h * 0.80);
            ctx.stroke();
        }
    }, { size: 512, roughness: 0.72, metalness: 0.02 });

    const matTabardDecal = makeCanvasDecal('decal_royal_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.38);
        ctx.lineTo(w * 0.32, h * 0.20);
        ctx.lineTo(w * 0.44, h * 0.30);
        ctx.lineTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.56, h * 0.30);
        ctx.lineTo(w * 0.68, h * 0.20);
        ctx.lineTo(w * 0.74, h * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.60, w * 0.17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.cape;
        ctx.beginPath();
        ctx.arc(w * 0.43, h * 0.58, w * 0.042, 0, Math.PI * 2);
        ctx.arc(w * 0.57, h * 0.58, w * 0.042, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.42, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cursed_gold;
        const g = rHex(applied.accentColor, p.soul);
        if (matByName.mat_king_bone) matByName.mat_king_bone.color.set(p.bone);
        if (matByName.mat_king_cape) matByName.mat_king_cape.color.set(p.cape);
        if (matByName.mat_king_iron) matByName.mat_king_iron.color.set(p.iron);
        if (matByName.mat_king_gold) matByName.mat_king_gold.color.set(p.gold);
        if (matByName.mat_king_leather) matByName.mat_king_leather.color.set(p.leather);
        if (matByName.mat_king_cavity) matByName.mat_king_cavity.color.set(p.cavity);
        if (matByName.mat_king_soul) {
            matByName.mat_king_soul.color.set(g);
            setDayEmissive(matByName.mat_king_soul, g, 0.45);
            setNightEmissive(matByName.mat_king_soul, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis, tassets, and royal front tabard
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matIron));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const tabardGeo = makeBeveledExtrude([
        [-0.072 * S, 0], [0.072 * S, 0], [0.088 * S, -0.22 * S], [0, -0.27 * S], [-0.088 * S, -0.22 * S]
    ], 0.016 * S, 0.005 * S, { cornerRadius: 0.008 * S });
    const tabardMesh = markNamedPart(makeMesh('royal_front_tabard', tabardGeo, matCape));
    tabardMesh.position.set(0, 0.06 * S, pelvisD * 0.5 + 0.010 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('royal_crest_decal', tabardMesh, matTabardDecal, [0.115 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.16 * S, 0.016 * S, 3.2 / Math.max(0.05, 0.11 * S), 0.6, { oval: 0.45 }), 0.12);
        const tasset = makeMesh(`hip_tasset_${side}`, tassetGeo, matIron);
        tasset.rotation.set(0, sgn * Math.PI * 0.46, sgn * 0.16);
        tasset.position.set(sgn * (pelvisW * 0.50 + 0.008 * S), -0.02 * S, 0.01 * S);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    // Asymmetric hip relic pouch on right hip
    const pouchGeo = makeRoundedBox(0.078 * S, 0.095 * S, 0.058 * S, 0.018 * S, 2, 2.3, 0.92);
    const relicPouch = markNamedPart(makeMesh('hip_relic_pouch', pouchGeo, matLeather));
    relicPouch.position.set(-(pelvisW * 0.52 + 0.018 * S), 0.01 * S, 0.045 * S);
    relicPouch.rotation.set(0.08, -0.35, -0.12);
    trunk.hipsPivot.add(relicPouch);
    pouchGeo.dispose();
    const pouchClasp = makeMesh('hip_relic_clasp', makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGold, false);
    pouchClasp.position.set(0, 0.012 * S, 0.028 * S);
    relicPouch.add(pouchClasp);

    // Core dark torso cavity + armored breastplate + 3 sculpted bone rib bands
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matCavity));
    trunk.torsoPivot.add(torsoMesh);

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const chestPlate = markNamedPart(makeMesh('king_chest_cuirass', chestPlateGeo, matIron));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const ribHeights = [0.19 * S, 0.27 * S, 0.35 * S];
    for (let i = 0; i < ribHeights.length; i++) {
        const ry = ribHeights[i];
        const ribGeo = makeConformedGarmentShell(torsoSpec, ry - 0.018 * S, ry + 0.018 * S, { isTrimBand: true, thickness: 0.011 * S });
        const ribMesh = markNamedPart(makeMesh(`rib_band_${i + 1}`, ribGeo, matBone));
        trunk.torsoPivot.add(ribMesh);
        ribGeo.dispose();
    }

    // Chest soul-core medallion (standard energy_core pivot)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y']
    });
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.044 * S, -0.012 * S], [0.048 * S, 0.004 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const coreBezel = makeMesh('chest_core_bezel', bezelGeo, matGold);
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    bezelGeo.dispose();
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), 0.16);
    const coreCrystal = markNamedPart(makeMesh('chest_soul_core', coreCrystalGeo, matSoul, false));
    coreCrystal.scale.set(0.92, 1.28, 0.65);
    coreCrystal.position.set(0, 0, 0.014 * S);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    // Diagonal asymmetric royal bandolier
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.12 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('king_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    // Waist belt + skull-crest gold buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.005 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    const buckleGem = makeMesh('belt_buckle_gem', makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4), matSoul, false);
    buckleGem.position.set(0, 0, 0.010 * S);
    buckleMesh.add(buckleGem);

    // Back-view focal detail: thoracic bone spine ridge + hammered gold back crest
    for (let i = 0; i < 4; i++) {
        const vy = (0.17 + i * 0.068) * S;
        const backPt = torsoSpec.evalOuterSurfaceAt(vy, Math.PI, 0.006 * S);
        const rVert = (0.020 - i * 0.0015) * S;
        const vertGeo = makeRoundedBox(rVert * 1.9, 0.034 * S, rVert * 1.8, 0.008 * S, 2, 2.3);
        const vertMesh = makeMesh(`spine_vert_${i + 1}`, vertGeo, matBone);
        vertMesh.position.set(0, trunk.toUpperTorsoY(vy), backPt[2]);
        trunk.upperTorsoHost.add(vertMesh);
        vertGeo.dispose();
    }
    const backCrestPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, Math.PI, 0.008 * S);
    const backCrestGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.024 * S, 0.009 * S, 2, 2.4, 1.15);
    const backCrest = makeMesh('back_crest_plate', backCrestGeo, matGold);
    backCrest.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.78), backCrestPt[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    // Sculpted skeletal neck bridge + cervical vertebra ring
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 10), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    const neckCollarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.076 * S, 0.016 * S], [0.068 * S, 0.030 * S], [0, 0.030 * S]
    ], 14);
    const neckCollar = makeMesh('neck_gorget_collar', neckCollarGeo, hasCape ? matGold : matIron);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    neckCollarGeo.dispose();

    // Vinyl skull head, dark orbital sockets, glowing soulfire eyes, and nasal/teeth decal
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const socketGeo = makeRoundedBox(rEye * 2.55, rEye * 2.35, rEye * 1.10, rEye * 0.65, 2, 2.3);
        const socketMesh = makeMesh(`eye_socket_${tag}`, socketGeo, matCavity);
        snapToSurface(socketMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.36 });
        socketGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye * 0.86, irisColor: soulHex, scleraColor: '#161A20',
            pupilShape: 'round', highlightStyle: 'single', showLash: false, showEyelid: false, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.14 });

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 42, -16, 0.004 * S);
        const cheekGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.042 * S, 0.014 * S, 2, 2.2);
        const cheekMesh = makeMesh(`cheekbone_${tag}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPt[0], cheekPt[1] + L.headH * 0.46, cheekPt[2]);
        cheekMesh.rotation.set(0, sgn * 0.48, -sgn * 0.14);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    mountSurfaceDecal('skull_face_decal', headMesh, matSkullFaceDecal, [L.headH * 0.44, L.headH * 0.34], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -L.headH * 0.16], conformToSurface: 'auto'
    });

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone, lip: matCavity }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    // Headgear structure variants
    const crownBaseY = L.headH * 0.82;
    if (headgearStyle === 'royal_crown') {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [0.168 * S, 0], [0.184 * S, 0.058 * S], [0.172 * S, 0.068 * S], [0, 0.068 * S]
        ], 18);
        const crownBand = markNamedPart(makeMesh('royal_crown_band', crownBandGeo, matGold));
        crownBand.position.set(0, crownBaseY, 0);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireCount = 7;
        for (let i = 0; i < spireCount; i++) {
            const ang = (i / spireCount) * Math.PI * 2;
            const isFront = i === 0;
            const spireH = (isFront ? 0.125 : 0.088) * S;
            const spireW = (isFront ? 0.042 : 0.032) * S;
            const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [-spireW, 0], [spireW, 0], [spireW * 0.45, spireH * 0.65], [0, spireH], [-spireW * 0.45, spireH * 0.65]
            ], 0.018 * S, 0.005 * S), 0.12);
            const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, matGold);
            const rCrown = 0.168 * S;
            spire.position.set(Math.sin(ang) * rCrown, crownBaseY + 0.052 * S, Math.cos(ang) * rCrown);
            spire.rotation.set(-0.14, ang, 0);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }
        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.15);
        const crownGem = markNamedPart(makeMesh('crown_front_gem', crownGemGeo, matSoul, false));
        crownGem.scale.set(0.85, 1.30, 0.65);
        crownGem.position.set(0, crownBaseY + 0.055 * S, 0.186 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'horned_diadem') {
        const diademGeo = makeLatheProfile([
            [0, 0], [0.172 * S, 0], [0.180 * S, 0.044 * S], [0.170 * S, 0.052 * S], [0, 0.052 * S]
        ], 18);
        const diadem = markNamedPart(makeMesh('horned_diadem_band', diademGeo, matIron));
        diadem.position.set(0, crownBaseY - 0.01 * S, 0);
        trunk.headPivot.add(diadem);
        diademGeo.dispose();

        const browChevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.052 * S, 0], [0, -0.044 * S], [0.052 * S, 0], [0.032 * S, 0.088 * S], [0, 0.112 * S], [-0.032 * S, 0.088 * S]
        ], 0.020 * S, 0.005 * S), 0.12);
        const browChevron = makeMesh('diadem_brow_crest', browChevronGeo, matGold);
        browChevron.position.set(0, crownBaseY + 0.012 * S, 0.175 * S);
        trunk.headPivot.add(browChevron);
        browChevronGeo.dispose();

        const diademGem = makeMesh('diadem_soul_gem', makeRoundedBox(0.028 * S, 0.040 * S, 0.020 * S, 0.008 * S, 2, 2.4), matSoul, false);
        diademGem.position.set(0, crownBaseY + 0.035 * S, 0.194 * S);
        trunk.headPivot.add(diademGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hornPts = [
                [sgn * 0.155 * S, crownBaseY + 0.022 * S, 0.035 * S],
                [sgn * 0.235 * S, crownBaseY + 0.068 * S, 0.042 * S],
                [sgn * 0.275 * S, crownBaseY + 0.155 * S, 0.015 * S],
                [sgn * 0.235 * S, crownBaseY + 0.235 * S, 0.045 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.032 * S, 0.024 * S, 0.015 * S, 0.004 * S], 12, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`diadem_horn_${side}`, hornGeo, matBone)));
            hornGeo.dispose();
        }
    } else {
        // Bare weathered skull with asymmetric royal gold temple repair staple
        const scarPt = evalVinylHeadPoint(L.headH, 38, 34, 0.005 * S);
        const stapleGeo = makeRoundedBox(0.046 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const staple = markNamedPart(makeMesh('skull_scar_staple', stapleGeo, matGold));
        staple.position.set(scarPt[0], scarPt[1] + L.headH * 0.46, scarPt[2]);
        staple.rotation.set(-0.35, 0.55, 0.42);
        trunk.headPivot.add(staple);
        stapleGeo.dispose();
    }

    // Skinned skeletal arms, armored vambraces, mitten hands, and tiered pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.052 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matIron)));
        bracerGeo.dispose();

        const elbowCopGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.062 * S, 0.020 * S, 2, 2.3);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matGold);
        elbowCop.position.set(sgn * 0.012 * S, -0.015 * S, -0.022 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.02, yEndFrac: 0.42, clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
            arm.upperAttachFrame.add(makeMesh(`shoulder_cap_${side}`, capGeo, matIron));
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.78, 0.022 * S, 0.125 * S, 0.008 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matGold);
            pRim.position.set(sgn * (pW * 0.36), 0.042 * S, 0);
            pRim.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.088 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.1, { oval: 0.6 }), 0.10);
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matGold);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                lame.position.set(sgn * (pW * 0.52), -0.024 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();

                const spikeGeo = makeLatheProfile([
                    [0, 0], [0.024 * S, 0], [0.016 * S, 0.048 * S], [0.004 * S, 0.095 * S], [0, 0.105 * S]
                ], 8);
                const spike = makeMesh(`pauldron_spike_${side}`, spikeGeo, matGold);
                spike.position.set(sgn * (pW * 0.36), 0.046 * S, 0);
                spike.rotation.set(0, 0, -sgn * 0.36);
                pPivot.add(spike);
                spikeGeo.dispose();
            }
        }
    }

    // Skinned skeletal legs, thigh cuisses, knee poleyns, and armored sabatons
    const legLimitScale = roleProfile.limitsScale ?? 0.75;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * legLimitScale), Math.round(upperSpec.limitsDeg.x[1] * legLimitScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.80, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matIron));
        cuisseGeo.dispose();

        const kneeGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.048 * S, 0.020 * S, 2, 2.3);
        const kneePad = makeMesh(`knee_poleyn_${side}`, kneeGeo, matGold);
        kneePad.position.set(0, -0.010 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matIron, sole: matLeather, hardware: matGold }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Royal full cape mounted after all outer torso shells
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', length: 0.72 * S, flareZ: -0.11 * S,
            pleatAmp: 0.018 * S, pleatCount: 4, claspMat: matGold
        });
    }

    // Mandatory + role-specific sockets & analytical collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, -0.02 * S], [0, 0, 0.22], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_skeleton_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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