// Asset: orc_king | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Orc King warlord with tusked jaw morphs, articulated ears & pauldrons,
// jagged iron crown / horned combat helm / war mohawk, asymmetric trophy bandolier, and skinned royal cape.

export const meta = {
    id: 'orc_king',
    name: 'Orc King',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'boss_enemy'],
    sceneTags: ['character', 'orc', 'king', 'warlord', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_warlord', options: ['iron_warlord', 'blood_chieftain', 'ash_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.06, max: 1.36, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'iron_crown', options: ['iron_crown', 'horned_helm', 'war_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Warlord',
            values: { colorway: 'iron_warlord', accentColor: '', buildWidth: 1.24, pauldronsTier: 2, headgearStyle: 'iron_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Warchief',
            values: { colorway: 'iron_warlord', accentColor: '', buildWidth: 1.06, pauldronsTier: 1, headgearStyle: 'war_mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dread Sovereign',
            values: { colorway: 'blood_chieftain', accentColor: '', buildWidth: 1.36, pauldronsTier: 3, headgearStyle: 'iron_crown', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Ash Night-King',
            values: { colorway: 'ash_sovereign', accentColor: '#FF3B6B', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'horned_helm', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Horned Berserker',
            values: { colorway: 'blood_chieftain', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 2, headgearStyle: 'horned_helm', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orc_warlord_greataxe', 'spiked_war_throne', 'iron_skull_banner', 'dire_wolf_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_warlord', 'blood_chieftain', 'ash_sovereign'], 'iron_warlord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.06, 1.36, 1.24);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['iron_crown', 'horned_helm', 'war_mohawk'], 'iron_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_warlord: {
            skin: '#5E8C4A', armor: '#3A414A', brass: '#D4A24C', cloth: '#8F2432',
            leather: '#4F3320', fur: '#5C544B', bone: '#E8DEC8', hair: '#262A34', gem: '#FF9E2C'
        },
        blood_chieftain: {
            skin: '#4E7A40', armor: '#2F343D', brass: '#E0A948', cloth: '#A82834',
            leather: '#3E2618', fur: '#3E3630', bone: '#EDE2CC', hair: '#20242D', gem: '#FF3B6B'
        },
        ash_sovereign: {
            skin: '#6B7E68', armor: '#2B303A', brass: '#B8C4D0', cloth: '#3E2B54',
            leather: '#352D30', fur: '#7A7E86', bone: '#E2DFD6', hair: '#232732', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_warlord;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.23 * S,
        lowerArmLen: 0.22 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matArmor = makeMat('mat_orc_armor', 'primary_surface', { color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_orc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.38 });
    const matCloth = makeMat('mat_orc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matFur = makeMat('mat_orc_fur', 'secondary_trim', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'hide_wrinkle' });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: pal.bone, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_orc_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_orc_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2B221D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        // Warlord jagged crown emblem
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.52, cy + r * 0.18);
        ctx.lineTo(cx - r * 0.60, cy - r * 0.30);
        ctx.lineTo(cx - r * 0.26, cy - r * 0.05);
        ctx.lineTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.26, cy - r * 0.05);
        ctx.lineTo(cx + r * 0.60, cy - r * 0.30);
        ctx.lineTo(cx + r * 0.52, cy + r * 0.18);
        ctx.closePath();
        ctx.fill();
        // Twin crossed tusks below crown
        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.06;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx - r * 0.16, cy + r * 0.22, r * 0.28, 0.25 * Math.PI, 0.95 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + r * 0.16, cy + r * 0.22, r * 0.28, 0.05 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();
        // Central ember diamond
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.12, cy - r * 0.02);
        ctx.lineTo(cx, cy + r * 0.14);
        ctx.lineTo(cx - r * 0.12, cy - r * 0.02);
        ctx.closePath();
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_warlord;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_armor) matByName.mat_orc_armor.color.set(p.armor);
        if (matByName.mat_orc_brass) matByName.mat_orc_brass.color.set(p.brass);
        if (matByName.mat_orc_cloth) matByName.mat_orc_cloth.color.set(p.cloth);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.leather);
        if (matByName.mat_orc_fur) matByName.mat_orc_fur.color.set(p.fur);
        if (matByName.mat_orc_bone) matByName.mat_orc_bone.color.set(p.bone);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_gem) {
            matByName.mat_orc_gem.color.set(g);
            setDayEmissive(matByName.mat_orc_gem, g, 0.28);
            setNightEmissive(matByName.mat_orc_gem, g, 1.45);
        }
    });

    // ---- Rig Trunk ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis, Torso & Layered Warlord Armor ----
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.076 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('orc_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.88, {
        clearance: 0.012 * S,
        thickness: 0.015 * S,
        openFrontDeg: 38,
        lapelFlare: 0.012 * S,
        hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_tunic', tunicGeo, matLeather)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.93, {
        isArmorPlate: true,
        clearance: 0.008 * S,
        thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('orc_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Chest Boss + Warlord Clan Crest Decal
    const rBoss = 0.058 * S;
    const bossPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.002 * S);
    const bossGeo = makeLatheProfile([
        [0, 0], [rBoss * 1.06, 0], [rBoss, 0.016 * S], [rBoss * 0.88, 0.022 * S], [0, 0.022 * S]
    ], 20);
    const bossMesh = makeMesh('orc_chest_boss', bossGeo, matBrass);
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(bossPos[0], trunk.toUpperTorsoY(bossPos[1]), bossPos[2]);
    trunk.upperTorsoHost.add(bossMesh);
    bossGeo.dispose();
    mountSurfaceDecal('orc_crest_decal', bossMesh, decalCrest, [rBoss * 1.62, rBoss * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Back Armor Crest Plate (back-3/4 visual anchor under cape)
    const backCrestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI, 0.004 * S);
    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.024 * S, 0.010 * S, 2, 2.4, 0.86), 0.12);
    const backCrest = makeMesh('orc_back_crest', backCrestGeo, matBrass);
    backCrest.position.set(backCrestPos[0], trunk.toUpperTorsoY(backCrestPos[1]), backCrestPos[2]);
    trunk.upperTorsoHost.add(backCrest);
    backCrestGeo.dispose();

    // Heavy Warlord Belt, Buckle & Studs
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('orc_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.028 * S, 0.012 * S, 2, 2.5, 0.90), 0.14);
    const buckleMesh = makeMesh('orc_belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeLatheProfile([[0, -0.014 * S], [0.018 * S, 0], [0, 0.014 * S]], 8);
    const buckleGem = makeMesh('orc_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.rotation.x = Math.PI * 0.5;
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const rStud = 0.011 * S;
    const studGeo = new THREE.CylinderGeometry(rStud * 0.72, rStud, 0.014 * S, 8);
    for (const [idx, ang] of [-2.4, -1.65, -0.85, 0.85, 1.65, 2.4].entries()) {
        const sp = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.002 * S);
        const stud = makeMesh(`belt_stud_${idx + 1}`, studGeo, matBrass, false);
        stud.position.set(sp[0], sp[1], sp[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -ang);
        trunk.torsoPivot.add(stud);
    }
    studGeo.dispose();

    // Front Warlord Tabard Flap & Back Tasset
    const frontTabardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.21 * S, 0.020 * S, 0.008 * S, 2, 2.3, 1.18), 0.10);
    const frontTabard = makeMesh('orc_front_tabard', frontTabardGeo, matCloth);
    frontTabard.position.set(0, -0.06 * S, hipSlice.rz + 0.028 * S);
    frontTabard.rotation.x = -0.10;
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.146 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4);
    const tabardTrim = makeMesh('orc_tabard_trim', tabardTrimGeo, matBrass, false);
    tabardTrim.position.set(0, -0.15 * S, hipSlice.rz + 0.036 * S);
    tabardTrim.rotation.x = -0.10;
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    // Macro Hero Asymmetry: Diagonal Bandolier + Left Hip Trophy Pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.55, 0.016 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -1.35, 0.016 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        inBackMountSpace: false,
        clearance: 0.024 * S,
        strapWidth: 0.044 * S,
        strapThick: 0.014 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('orc_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.48, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.082 * S, 0.018 * S, 2, 2.4);
    const pouchMesh = makeMesh('orc_hip_pouch_l', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.5);
    const pouchClasp = makeMesh('orc_pouch_clasp_l', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.028 * S, pouchPos[1] - 0.01 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Sculpted Wolf-Fur Mantle Collar around Upper Shoulders
    const collarPts = [];
    const collarCount = 12;
    for (let i = 0; i < collarCount; i++) {
        const a = (i / collarCount) * Math.PI * 2;
        const p = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.91, a, 0.016 * S);
        collarPts.push([p[0] * 0.88, trunk.toUpperTorsoY(L.torsoH * 0.95 + Math.cos(a) * -0.014 * S), p[2] * 0.90]);
    }
    const furCollarGeo = makeTaperedTube(collarPts, 0.044 * S, 28, 10, { closed: true, profile: 'round' });
    const furCollarMesh = markNamedPart(makeMesh('orc_fur_mantle', furCollarGeo, matFur));
    trunk.upperTorsoHost.add(furCollarMesh);
    furCollarGeo.dispose();

    // ---- Neck, Head, Stylized Eyes, Tusked Jaw & Articulated Ears ----
    const rNeckTop = 0.062 * S;
    const rNeckBot = 0.072 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeckTop, rNeckBot, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('orc_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: gemHex,
            pupilShape: roleProfile.pupilShape || 'slit',
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -3,
            normalOffset: -rEye * 0.22
        });

        // Heavy Furrowed Orc Brow Ridge
        const browPt = evalVinylHeadPoint(L.headH, sgn * 22, 13, -0.005 * S);
        const browGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.036 * S, 0.010 * S, 2, 2.3);
        const browMesh = makeMesh(`orc_brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matSkin);
        browMesh.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        browMesh.rotation.set(0.14, sgn * 0.26, -sgn * 0.22);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin, teeth: matBone }, {
        headH: L.headH,
        noseStyle: 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    // Articulated Pointed Orc Ears (Pure Bone->Bone under headPivot)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, 2, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], headCenterY + earBase[1], earBase[2]], {
            role: 'ear_flap',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: [-18, 18] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.06, -sgn * 0.28, sgn * 0.14] });
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.048 * S, 0.014 * S, -0.014 * S], [sgn * 0.105 * S, 0.036 * S, -0.032 * S]],
            [0.030 * S, 0.022 * S, 0.006 * S],
            12, 8, { profile: 'blade_lock', aspect: 0.55, widthHint: [0, 1, 0] }
        );
        earOffset.add(makeMesh(`orc_ear_${side}`, earGeo, matSkin));
        earGeo.dispose();

        // Asymmetric Brass Ear Ring on Left Ear Only
        if (side === 'l') {
            const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
            const ringMesh = makeMesh('orc_ear_ring_l', ringGeo, matBrass, false);
            ringMesh.position.set(0.056 * S, -0.006 * S, -0.012 * S);
            ringMesh.rotation.set(0.15, 0.4, 0.2);
            earOffset.add(ringMesh);
            ringGeo.dispose();
        }
    }

    // ---- Headgear & Hair Variants ----
    if (headgearStyle === 'iron_crown') {
        const topknot = buildStylizedHairstyle(L.headH, 'topknot', matHair, { claspMat: matBrass });
        topknot.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(topknot.group);

        const rCrownIn = L.headRx * 0.78;
        const rCrownOut = L.headRx * 0.90;
        const crownBandGeo = makeLatheProfile([
            [rCrownIn, 0], [rCrownOut, 0], [rCrownOut * 1.03, 0.024 * S], [rCrownOut, 0.054 * S],
            [rCrownIn, 0.054 * S], [rCrownIn, 0]
        ], 24);
        const crownBand = markNamedPart(makeMesh('orc_iron_crown', crownBandGeo, matArmor));
        crownBand.position.set(0, headCenterY + L.headH * 0.30, -0.006 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const crownTrimGeo = makeLatheProfile([
            [rCrownOut - 0.004 * S, 0.006 * S], [rCrownOut + 0.008 * S, 0.006 * S],
            [rCrownOut + 0.008 * S, 0.020 * S], [rCrownOut - 0.004 * S, 0.020 * S], [rCrownOut - 0.004 * S, 0.006 * S]
        ], 24);
        const crownTrim = makeMesh('orc_crown_trim', crownTrimGeo, matBrass, false);
        crownTrim.position.copy(crownBand.position);
        trunk.headPivot.add(crownTrim);
        crownTrimGeo.dispose();

        const spikeCount = 7;
        for (let i = 0; i < spikeCount; i++) {
            const ang = (i / spikeCount) * Math.PI * 2;
            const isFront = i === 0;
            const spireH = (isFront ? 0.115 : (i === 1 || i === spikeCount - 1 ? 0.082 : 0.068)) * S;
            const spireW = (isFront ? 0.036 : 0.024) * S;
            const spirePts = [[-spireW, 0], [spireW, 0], [spireW * 0.52, spireH * 0.55], [0, spireH], [-spireW * 0.52, spireH * 0.55]];
            const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.016 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
            const spire = makeMesh(`crown_spire_${i + 1}`, spireGeo, isFront ? matBrass : matArmor);
            const rSpire = (rCrownIn + rCrownOut) * 0.5;
            spire.position.set(
                Math.sin(ang) * rSpire,
                crownBand.position.y + 0.044 * S,
                crownBand.position.z + Math.cos(ang) * rSpire
            );
            spire.rotation.set(-0.14, ang, 0);
            trunk.headPivot.add(spire);
            spireGeo.dispose();
        }

        const crownGemGeo = makeLatheProfile([[0, -0.020 * S], [0.015 * S, 0], [0, 0.022 * S]], 8);
        const crownGem = makeMesh('orc_crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, crownBand.position.y + 0.078 * S, crownBand.position.z + rCrownOut + 0.008 * S);
        trunk.headPivot.add(crownGem);
        crownGemGeo.dispose();
    } else if (headgearStyle === 'horned_helm') {
        const crop = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        crop.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(crop.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.07,
            crownExpand: 1.10,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            browOverhang: 0.022 * S,
            crownRidge: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('orc_war_helm', helmGeo, matArmor));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Asymmetric War-Horns (Left full curved horn, Right battle-chipped horn)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const hBase = evalVinylHeadPoint(L.headH, sgn * 64, 34, 0.010 * S);
            const hornPts = side === 'l'
                ? [
                    [hBase[0], headCenterY + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.075 * S, headCenterY + hBase[1] + 0.030 * S, hBase[2] + 0.022 * S],
                    [hBase[0] + sgn * 0.125 * S, headCenterY + hBase[1] + 0.105 * S, hBase[2] + 0.052 * S],
                    [hBase[0] + sgn * 0.095 * S, headCenterY + hBase[1] + 0.185 * S, hBase[2] + 0.075 * S]
                ]
                : [
                    [hBase[0], headCenterY + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.068 * S, headCenterY + hBase[1] + 0.028 * S, hBase[2] + 0.020 * S],
                    [hBase[0] + sgn * 0.102 * S, headCenterY + hBase[1] + 0.078 * S, hBase[2] + 0.036 * S]
                ];
            const hornRadii = side === 'l'
                ? [0.034 * S, 0.026 * S, 0.017 * S, 0.005 * S]
                : [0.034 * S, 0.025 * S, 0.015 * S];
            const hornGeo = makeTaperedTube(hornPts, hornRadii, 16, 10, { capEnds: true });
            trunk.headPivot.add(makeMesh(`orc_helm_horn_${side}`, hornGeo, matBone));
            hornGeo.dispose();

            const collarGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.028 * S, 10);
            const collarMesh = makeMesh(`orc_horn_collar_${side}`, collarGeo, matBrass, false);
            collarMesh.position.set(hBase[0] + sgn * 0.014 * S, headCenterY + hBase[1] + 0.006 * S, hBase[2] + 0.004 * S);
            collarMesh.rotation.z = -sgn * 1.18;
            trunk.headPivot.add(collarMesh);
            collarGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(mohawk.group);

        const browBandPt = evalVinylHeadPoint(L.headH, 0, 28, 0.008 * S);
        const warStudGeo = makeRoundedBox(0.042 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const warStud = makeMesh('orc_brow_emblem', warStudGeo, matBrass, false);
        warStud.position.set(browBandPt[0], headCenterY + browBandPt[1], browBandPt[2]);
        trunk.headPivot.add(warStud);
        warStudGeo.dispose();
    }

    // ---- Arms, Bracers, Pauldrons & Mitten Hands ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Upper Arm Brass Armband
        const armBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.40, yEndFrac: 0.60,
            clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`armband_${side}`, armBandGeo, matBrass));
        armBandGeo.dispose();

        // Forged Iron Forearm Bracer + Localized Rune Stud
        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const runeStudGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const runeStud = makeMesh(`bracer_rune_${side}`, runeStudGeo, matGem, false);
        runeStud.position.set(sgn * 0.062 * S, -L.lowerArmLen * 0.48, 0);
        arm.lowerAttachFrame.add(runeStud);
        runeStudGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Articulated Warlord Pauldrons (Tier 2 & Tier 3)
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.145 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.155 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            // Forged Pauldron Spikes
            const rSpike = 0.015 * S;
            const spikeGeo = makeLatheProfile([[0, 0], [rSpike, 0], [rSpike * 0.55, 0.036 * S], [0, 0.068 * S]], 8);
            for (const [spIdx, zOff] of [-0.032 * S, 0.032 * S].entries()) {
                const sp = makeMesh(`pauldron_spike_${side}_${spIdx + 1}`, spikeGeo, matBrass);
                sp.position.set(sgn * (pW * 0.42), 0.046 * S, zOff);
                sp.rotation.set(zOff > 0 ? 0.25 : -0.25, 0, -sgn * 0.55);
                pPivot.add(sp);
            }
            spikeGeo.dispose();

            // Tier 3 Grand Warlord: Layered Upper Guard + Asymmetric Left Trophy Horn
            if (pauldronsTier >= 3) {
                const upperGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.72, pH * 0.68, 0.020 * S, 2.5 / Math.max(0.05, pW * 0.72), 1.3 / Math.max(0.05, pH * 0.68), { oval: 0.78 }),
                    0.14
                );
                const upperMesh = makeMesh(`pauldron_tier3_${side}`, upperGeo, matBrass);
                upperMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.32);
                upperMesh.position.set(sgn * (pW * 0.22), 0.054 * S, 0);
                pPivot.add(upperMesh);
                upperGeo.dispose();

                if (side === 'l') {
                    const trophyGeo = makeTaperedTube(
                        [[0.055 * S, 0.045 * S, 0.010 * S], [0.115 * S, 0.095 * S, 0.028 * S], [0.135 * S, 0.165 * S, 0.052 * S]],
                        [0.024 * S, 0.016 * S, 0.005 * S],
                        12, 8, { capEnds: true }
                    );
                    pPivot.add(makeMesh('pauldron_trophy_horn_l', trophyGeo, matBone));
                    trophyGeo.dispose();
                }
            }
        }
    }

    // ---- Legs, Knee Guards, Fur Boot Cuffs & Warlord Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.076 * S,
            rJoint: 0.062 * S,
            rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Curved Iron Knee Guard
        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.076 * S, 0.018 * S, 5.2, 2.2, { oval: 0.72 }), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.018 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        // Fur Boot Cuff
        const bootCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.22, yEndFrac: 0.42,
            clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_fur_cuff_${side}`, bootCuffGeo, matFur));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matArmor,
            hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Skinned Royal Warlord Cape (Call AFTER all outer garment shells) ----
    buildHumanoidCape(torsoSpec, trunk, matCloth, {
        scale: S,
        style: 'full_cape',
        length: 0.70 * S,
        flareZ: -0.11 * S,
        pleatAmp: 0.018 * S,
        pleatCount: 5,
        claspMat: matBrass
    });

    // ---- Mandatory & Autonomous Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, 0, 0.14 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.11 * S, 0.02 * S, -0.02 * S], [0.22, 0, 0.12], {
        accepts: ['weapon_melee']
    });

    // ---- Analytical Physics Collider ----
    addAutoCollider(animGroup, { name: 'col_orc_king_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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