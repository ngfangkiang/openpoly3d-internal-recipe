// Asset: shadow_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Rogue/Assassin with articulated hood/mask variants, diagonal throwing-knife bandolier,
// skinned scarf, rear utility satchel with circular guild decal, and full biped_humanoid hybrid rig.

export const meta = {
    id: 'shadow_rogue',
    name: 'Shadow Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_guild', options: ['midnight_guild', 'crimson_cutthroat', 'emerald_shadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_mask', options: ['hood_mask', 'hood_open', 'unhooded'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild Rogue', values: { colorway: 'midnight_guild', accentColor: '', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'hood_mask', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Cutpurse', values: { colorway: 'emerald_shadow', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'unhooded', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Shadow Captain', values: { colorway: 'crimson_cutthroat', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'hood_open', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Nightblade', values: { colorway: 'midnight_guild', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'hood_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Street Duelist', values: { colorway: 'crimson_cutthroat', accentColor: '#FF9E2C', buildWidth: 0.92, pauldronsTier: 2, headgearStyle: 'unhooded', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['twin_shadow_daggers', 'poison_vial_belt_kit', 'rogue_grappling_hook', 'thieves_guild_stash'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_guild', 'crimson_cutthroat', 'emerald_shadow'], 'midnight_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.16, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['hood_mask', 'hood_open', 'unhooded'], 'hood_mask');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        midnight_guild: { cloth: '#2B3242', leather: '#4A3628', trim: '#232833', metal: '#8E9AA8', brass: '#D4A24C', skin: '#F4C6A8', hair: '#262A34', vial: '#3EE6A8' },
        crimson_cutthroat: { cloth: '#8E2A36', leather: '#3F2B24', trim: '#28242B', metal: '#9BA5B2', brass: '#DFAA4E', skin: '#F2C1A0', hair: '#3B2820', vial: '#FF3B6B' },
        emerald_shadow: { cloth: '#295C47', leather: '#523927', trim: '#252B2A', metal: '#A3B0BC', brass: '#D6A448', skin: '#F4C6A8', hair: '#2D2A26', vial: '#56E37A' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.midnight_guild;
    const vialHex = resolveHex(accentColor, pal.vial);
    const hasHood = headgearStyle === 'hood_mask' || headgearStyle === 'hood_open';
    const hasMask = headgearStyle === 'hood_mask';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.235 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.194 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        beltBotY: 0.055 * S,
        beltTopY: 0.145 * S,
        beltMidY: 0.10 * S
    });

    const matSkin = makeMat('mat_rogue_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_rogue_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.02 });
    const matCloth = makeMat('mat_rogue_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rogue_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matTrim = makeMat('mat_rogue_trim', 'primary_surface', { color: pal.trim, roughness: 0.54, metalness: 0.04, aoBottom: 0.72 });
    const matHair = makeMat('mat_rogue_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matMetal = makeMat('mat_rogue_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matBrass = makeMat('mat_rogue_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matGlass = makeMat('mat_rogue_glass', 'glass_clear', { color: '#C8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matVial = makeMat('mat_rogue_vial', 'emissive_core', {
        color: vialHex, roughness: 0.12, metalness: 0.10,
        emissive: vialHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: vialHex, dayEmissiveIntensity: 0.25,
        nightEmissive: vialHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGuildEmblem = makeCanvasDecal('mat_rogue_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#20242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = vialHex;
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.42, cy + rOuter * 0.38);
        ctx.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.38);
        ctx.moveTo(cx + rOuter * 0.42, cy + rOuter * 0.38);
        ctx.lineTo(cx - rOuter * 0.42, cy - rOuter * 0.38);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_guild;
        const v = rHex(applied.accentColor, p.vial);
        if (matByName.mat_rogue_cloth) matByName.mat_rogue_cloth.color.set(p.cloth);
        if (matByName.mat_rogue_leather) matByName.mat_rogue_leather.color.set(p.leather);
        if (matByName.mat_rogue_trim) matByName.mat_rogue_trim.color.set(p.trim);
        if (matByName.mat_rogue_metal) matByName.mat_rogue_metal.color.set(p.metal);
        if (matByName.mat_rogue_brass) matByName.mat_rogue_brass.color.set(p.brass);
        if (matByName.mat_rogue_vial) {
            matByName.mat_rogue_vial.color.set(v);
            setDayEmissive(matByName.mat_rogue_vial, v, 0.25);
            setNightEmissive(matByName.mat_rogue_vial, v, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('rogue_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.014 * S
    });
    const chestGuard = markNamedPart(makeMesh('rogue_chest_guard', chestGuardGeo, matCloth));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, L.beltBotY, L.beltTopY, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(L.beltMidY, 0, 0.003 * S);
    const buckleFrameGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matVial, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.44, L.beltMidY + 0.01 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('rogue_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const knifeFracs = [0.28, 0.50, 0.72];
    for (const [idx, f] of knifeFracs.entries()) {
        const ky = L.torsoH * (0.36 + f * 0.38);
        const kAng = (0.48 - f * 0.86);
        const kPos = torsoSpec.evalOuterSurfaceAt(ky, kAng, 0.028 * S);
        const knifeSheath = makeMesh(`bandolier_knife_${idx + 1}`, makeRoundedBox(0.016 * S, 0.062 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
        knifeSheath.position.set(kPos[0], kPos[1], kPos[2]);
        knifeSheath.rotation.set(0.08, kAng, -0.58);
        trunk.torsoPivot.add(knifeSheath);
        const hiltMesh = makeMesh(`bandolier_hilt_${idx + 1}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.024 * S, 8), matBrass);
        hiltMesh.position.set(0, 0.036 * S, 0);
        knifeSheath.add(hiltMesh);
    }

    const leftHipPos = torsoSpec.evalOuterSurfaceAt(L.beltMidY - 0.015 * S, Math.PI * 0.44, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.088 * S, 0.082 * S, 0.018 * S, 2, 2.4);
    const beltPouch = markNamedPart(makeMesh('rogue_belt_pouch_l', pouchGeo, matLeather));
    beltPouch.position.set(leftHipPos[0], leftHipPos[1], leftHipPos[2]);
    beltPouch.rotation.set(0.06, 0.14, 0.12);
    trunk.torsoPivot.add(beltPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.086 * S, 0.010 * S, 2, 2.3);
    const pouchFlap = makeMesh('belt_pouch_flap', pouchFlapGeo, matCloth);
    pouchFlap.position.set(0, 0.034 * S, 0);
    beltPouch.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClasp = makeMesh('belt_pouch_clasp', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8), matBrass);
    pouchClasp.rotation.z = Math.PI * 0.5;
    pouchClasp.position.set(0.034 * S, 0.016 * S, 0);
    beltPouch.add(pouchClasp);

    for (const [vIdx, vAng] of [-Math.PI * 0.36, -Math.PI * 0.50].entries()) {
        const vPos = torsoSpec.evalOuterSurfaceAt(L.beltMidY - 0.012 * S, vAng, 0.020 * S);
        const rVial = 0.015 * S;
        const vialHolder = makeMesh(`vial_strap_${vIdx + 1}`, new THREE.CylinderGeometry(rVial * 1.18, rVial * 1.18, 0.018 * S, 10), matLeather);
        vialHolder.position.set(vPos[0], vPos[1], vPos[2]);
        vialHolder.rotation.set(0.05, 0, -0.14);
        trunk.torsoPivot.add(vialHolder);

        const vialCore = makeMesh(`vial_liquid_${vIdx + 1}`, new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, 0.044 * S, 10), matVial, false);
        vialCore.position.set(0, -0.008 * S, 0);
        vialHolder.add(vialCore);

        const vialGlass = makeMesh(`vial_glass_${vIdx + 1}`, new THREE.CylinderGeometry(rVial, rVial, 0.062 * S, 10), matGlass, false);
        vialGlass.position.set(0, 0, 0);
        vialHolder.add(vialGlass);

        const vialCork = makeMesh(`vial_cork_${vIdx + 1}`, new THREE.CylinderGeometry(rVial * 0.78, rVial * 0.65, 0.016 * S, 8), matBrass);
        vialCork.position.set(0, 0.036 * S, 0);
        vialHolder.add(vialCork);
    }

    const backSlice = torsoSpec.evalOuterAtY(L.beltMidY + 0.01 * S, 0.012 * S);
    const satchelGeo = makeRoundedBox(0.165 * S, 0.095 * S, 0.072 * S, 0.020 * S, 2, 2.4);
    const backSatchel = markNamedPart(makeMesh('rogue_back_satchel', satchelGeo, matLeather));
    backSatchel.position.set(0, L.beltMidY + 0.012 * S, -(backSlice.rz + 0.026 * S));
    trunk.torsoPivot.add(backSatchel);
    satchelGeo.dispose();

    const satchelRollGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.175 * S, 12);
    satchelRollGeo.rotateZ(Math.PI * 0.5);
    const satchelRoll = makeMesh('back_satchel_roll', satchelRollGeo, matCloth);
    satchelRoll.position.set(0, 0.058 * S, -0.004 * S);
    backSatchel.add(satchelRoll);

    for (const sgn of [-1, 1]) {
        const sStrap = makeMesh(`back_satchel_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.020 * S, 0.104 * S, 0.080 * S, 0.004 * S, 2, 2.4), matBrass);
        sStrap.position.set(sgn * 0.048 * S, 0.004 * S, 0);
        backSatchel.add(sStrap);
    }

    mountSurfaceDecal('rogue_guild_emblem_decal', backSatchel, matGuildEmblem, [0.056 * S, 0.056 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: backSatchel
    });

    for (const sgn of [-1, 1]) {
        const tassetGeo = makeCurvedPatch(0.105 * S, 0.135 * S, 0.014 * S, 2.2 / Math.max(0.06, 0.105 * S), 0.6 / Math.max(0.06, 0.135 * S), { oval: 0.55 });
        const tasset = makeMesh(`hip_tasset_${sgn > 0 ? 'l' : 'r'}`, tassetGeo, matCloth);
        tasset.position.set(sgn * (hipSlice.rx + 0.026 * S), 0.015 * S, -0.015 * S);
        tasset.rotation.set(0.06, sgn * Math.PI * 0.48, sgn * 0.18);
        trunk.hipsPivot.add(tasset);
        tassetGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0.0],
        [0.078 * S, 0.008 * S],
        [0.084 * S, 0.030 * S],
        [0.074 * S, 0.052 * S],
        [0.062 * S, 0.050 * S],
        [0.060 * S, 0.0]
    ], 16);
    const neckCollar = makeMesh('rogue_neck_collar', collarGeo, matCloth);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('rogue_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: vialHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        if (!hasMask) {
            const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.022 * L.headH, 8, 6), matBlush, false);
            blushMesh.scale.set(1.4, 0.72, 0.32);
            snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        }
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: hasMask ? 'none' : roleProfile.noseStyle,
        mouthStyle: hasMask ? 'none' : roleProfile.mouthStyle
    });

    if (hasHood) {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 52, faceTopElevDeg: 34, faceBotElevDeg: -48,
            browPeak: 0.045, browOverhang: 0.032, tailLength: 0.24, tailDroop: 0.14, shoulderFlare: 0.05
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const pinPt = evalVinylHeadPoint(L.headH, 48, 22, 0.026 * S);
        const hoodPin = makeMesh('hood_temple_pin', new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 8), matBrass);
        hoodPin.position.set(pinPt[0], L.headH * 0.46 + pinPt[1], pinPt[2]);
        hoodPin.rotation.set(0.3, 0.6, Math.PI * 0.45);
        trunk.headPivot.add(hoodPin);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.022 * S));
        }
        const headbandGeo = makeTaperedTube(bandPts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 2.1, closed: true });
        const headband = markNamedPart(makeMesh('rogue_headband', headbandGeo, matLeather));
        headband.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(headband);
        headbandGeo.dispose();

        const platePt = evalVinylHeadPoint(L.headH, 0, 26, 0.028 * S);
        const browPlate = makeMesh('headband_guild_plate', makeRoundedBox(0.072 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
        browPlate.position.set(platePt[0], L.headH * 0.46 + platePt[1], platePt[2]);
        trunk.headPivot.add(browPlate);
    }

    if (hasMask) {
        const maskPts = [
            evalVinylHeadPoint(L.headH, -78, -22, 0.014 * S),
            evalVinylHeadPoint(L.headH, -40, -18, 0.016 * S),
            evalVinylHeadPoint(L.headH, 0, -14, 0.018 * S),
            evalVinylHeadPoint(L.headH, 40, -18, 0.016 * S),
            evalVinylHeadPoint(L.headH, 78, -22, 0.014 * S)
        ];
        const maskUpperGeo = makeTaperedTube(maskPts, [0.022 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.022 * S], 18, 8, {
            profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
        });
        const maskUpper = markNamedPart(makeMesh('rogue_face_mask', maskUpperGeo, matTrim));
        maskUpper.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(maskUpper);
        maskUpperGeo.dispose();

        const maskLowerPts = [
            evalVinylHeadPoint(L.headH, -64, -36, 0.013 * S),
            evalVinylHeadPoint(L.headH, 0, -34, 0.017 * S),
            evalVinylHeadPoint(L.headH, 64, -36, 0.013 * S)
        ];
        const maskLowerGeo = makeTaperedTube(maskLowerPts, [0.020 * S, 0.030 * S, 0.020 * S], 14, 8, {
            profile: 'strap', aspect: 1.9, normalHint: [0, 1, 0]
        });
        const maskLower = makeMesh('rogue_face_mask_chin', maskLowerGeo, matTrim);
        maskLower.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(maskLower);
        maskLowerGeo.dispose();
    }

    const limScale = roleProfile.limitsScale || 1.25;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armBandGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.40, yEndFrac: 0.60, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_strap_${side}`, armBandGeo, matLeather));
        armBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        const bracer = markNamedPart(makeMesh(`rogue_bracer_${side}`, bracerGeo, matLeather));
        arm.lowerAttachFrame.add(bracer);
        bracerGeo.dispose();

        for (const [bIdx, bY] of [-L.lowerArmLen * 0.25, -L.lowerArmLen * 0.62].entries()) {
            const stud = makeMesh(`bracer_stud_${side}_${bIdx + 1}`, new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 8), matBrass);
            stud.rotation.z = Math.PI * 0.5;
            stud.position.set(sgn * 0.058 * S, bY, 0.008 * S);
            arm.lowerAttachFrame.add(stud);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1 && side === 'l') {
            const padGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.11 * S, 0.12 * S, 0.018 * S, 2.6 / (0.11 * S), 1.2 / (0.12 * S), { oval: 0.72 }), 0.10);
            const padMesh = markNamedPart(makeMesh('scout_shoulder_pad_l', padGeo, matLeather));
            padMesh.rotation.set(-Math.PI * 0.5, 0, -0.45);
            padMesh.position.set(L.shoulderHalfW + 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.052 * S), 0);
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        } else if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 44] } : { z: [-44, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_rivet_${side}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 8), matBrass);
            pTrim.position.set(sgn * (pW * 0.42), 0.044 * S, 0.022 * S);
            pPivot.add(pTrim);

            if (pauldronsTier === 3) {
                const lameGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.88, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, pW * 0.88), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.70 }), 0.10);
                const lame = makeMesh(`pauldron_lame_${side}`, lameGeo, matLeather);
                lame.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lame.position.set(sgn * (pW * 0.52), -0.026 * S, 0);
                pPivot.add(lame);
                lameGeo.dispose();
            }
        }
    }

    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.055 * S, rEnd: 0.047 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * limScale), Math.round(38 * limScale)], y: [-24, 24], z: [-28, 28] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        if (side === 'r') rightLeg = leg;

        const kneeGeo = makeCurvedPatch(0.072 * S, 0.076 * S, 0.014 * S, 2.8 / (0.072 * S), 1.8 / (0.076 * S), { oval: 0.78 });
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matLeather);
        kneePad.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.54, clearance: 0.013 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', thighBandGeo, matLeather));
            thighBandGeo.dispose();

            const holsterGeo = makeRoundedBox(0.028 * S, 0.11 * S, 0.044 * S, 0.008 * S, 2, 2.4);
            const holster = markNamedPart(makeMesh('thigh_dagger_sheath_r', holsterGeo, matLeather));
            holster.position.set(-0.076 * S, -L.upperLegLen * 0.46, 0.006 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();

            const holsterTip = makeMesh('thigh_sheath_chape_r', new THREE.CylinderGeometry(0.010 * S, 0.005 * S, 0.024 * S, 8), matBrass);
            holsterTip.position.set(0, -0.062 * S, 0);
            holster.add(holsterTip);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matTrim, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', tasselMat: matBrass, tailLen: 0.44 * S, tailFlareZ: -0.07 * S
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [-L.torsoW * 0.24, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.50], [0, Math.PI, -0.28], {
        accepts: ['ammo_quiver']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperBone, [-0.088 * S, -L.upperLegLen * 0.44, 0.012 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.09 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_rogue_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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