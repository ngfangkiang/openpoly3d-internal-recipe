// Asset: minotaur_berserker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Minotaur Berserker with articulated horns, ears, tusked jaw, skinned bull tail, and modular war gear.

export const meta = {
    id: 'minotaur_berserker',
    name: 'Minotaur Berserker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'berserker_rage_state'],
    sceneTags: ['character', 'minotaur', 'berserker', 'beastkin', 'orc_monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_hide', options: ['crimson_hide', 'obsidian_bull', 'bronze_warlord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.04, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'war_horns', options: ['war_horns', 'iron_browguard', 'battle_scarred'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Berserker', values: { colorway: 'crimson_hide', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'war_horns', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scarred Brawler', values: { colorway: 'bronze_warlord', accentColor: '', buildWidth: 1.04, pauldronsTier: 1, headgearStyle: 'battle_scarred', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Juggernaut', values: { colorway: 'obsidian_bull', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'iron_browguard', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blood Rage', values: { colorway: 'obsidian_bull', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'war_horns', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bronze Champion', values: { colorway: 'bronze_warlord', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 1, headgearStyle: 'iron_browguard', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['minotaur_greataxe', 'labyrinth_war_banner', 'spiked_iron_buckler', 'ancient_labyrinth_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_hide', 'obsidian_bull', 'bronze_warlord'], 'crimson_hide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['war_horns', 'iron_browguard', 'battle_scarred'], 'war_horns');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_hide: { hide: '#7A4632', muzzle: '#9C6852', mane: '#2B221E', leather: '#4D301E', cloth: '#B5333A', horn: '#DFD0B5', iron: '#3E4550', brass: '#D4A24C', ember: '#FF6A2B' },
        obsidian_bull: { hide: '#3A3A44', muzzle: '#575664', mane: '#1F222A', leather: '#2C2626', cloth: '#8C2332', horn: '#D1CAC0', iron: '#343A44', brass: '#C48B3B', ember: '#FF3B6B' },
        bronze_warlord: { hide: '#8B6240', muzzle: '#AD825E', mane: '#3B2820', leather: '#5A3A22', cloth: '#C45A2C', horn: '#E4D5B7', iron: '#484D56', brass: '#E0B45A', ember: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_hide;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matHide = makeMat('mat_mino_hide', 'organic_skin', { color: pal.hide, roughness: 0.48, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMuzzle = makeMat('mat_mino_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.44, metalness: 0.02 });
    const matMane = makeMat('mat_mino_mane', 'primary_surface', { color: pal.mane, roughness: 0.78, metalness: 0.02, aoBottom: 0.72 });
    const matLeather = makeMat('mat_mino_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_mino_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matHorn = makeMat('mat_mino_horn', 'stone_mineral', { color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone' });
    const matIron = makeMat('mat_mino_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25 });
    const matBrass = makeMat('mat_mino_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matEmber = makeMat('mat_mino_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_mino_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#261D1A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = w * 0.06;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.48, cy - r * 0.38);
        ctx.quadraticCurveTo(cx - r * 0.42, cy + r * 0.12, cx, cy + r * 0.10);
        ctx.quadraticCurveTo(cx + r * 0.42, cy + r * 0.12, cx + r * 0.48, cy - r * 0.38);
        ctx.moveTo(cx, cy - r * 0.06);
        ctx.lineTo(cx, cy + r * 0.46);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_hide;
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_mino_hide) matByName.mat_mino_hide.color.set(p.hide);
        if (matByName.mat_mino_muzzle) matByName.mat_mino_muzzle.color.set(p.muzzle);
        if (matByName.mat_mino_mane) matByName.mat_mino_mane.color.set(p.mane);
        if (matByName.mat_mino_leather) matByName.mat_mino_leather.color.set(p.leather);
        if (matByName.mat_mino_cloth) matByName.mat_mino_cloth.color.set(p.cloth);
        if (matByName.mat_mino_horn) matByName.mat_mino_horn.color.set(p.horn);
        if (matByName.mat_mino_iron) matByName.mat_mino_iron.color.set(p.iron);
        if (matByName.mat_mino_brass) matByName.mat_mino_brass.color.set(p.brass);
        if (matByName.mat_mino_ember) {
            matByName.mat_mino_ember.color.set(e);
            setDayEmissive(matByName.mat_mino_ember, e, 0.25);
            setNightEmissive(matByName.mat_mino_ember, e, 1.45);
        }
        if (matByName.mat_mino_rune_decal) {
            setDayEmissive(matByName.mat_mino_rune_decal, e, 0.18);
            setNightEmissive(matByName.mat_mino_rune_decal, e, 1.15);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5,
        waistTuck: 0.16, hipFlare: 0.08
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.078 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('minotaur_torso', torsoSpec.makeTorsoGeo(), matHide));
    trunk.torsoPivot.add(torsoMesh);

    const harnessGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.92, {
        clearance: 0.012 * S, thickness: 0.016 * S, openFrontDeg: 118, lapelFlare: 0.014 * S, hemFlare: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('berserker_harness', harnessGeo, matLeather)));
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.078 * S, 0.026 * S, 0.012 * S, 2, 2.5), 0.12);
    const buckleMesh = markNamedPart(makeMesh('belt_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('belt_rune_decal', buckleMesh, matRuneDecal, [0.058 * S, 0.058 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, Math.PI * 0.28, 0.010 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.34, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.044 * S, strapThick: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI * 0.14, 0.024 * S);
    const claspFrame = makeMesh('bandolier_clasp', makeRoundedBox(0.054 * S, 0.054 * S, 0.022 * S, 0.010 * S, 2, 2.4), matIron);
    claspFrame.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspFrame.rotation.set(0, 0.35, -0.45);
    trunk.torsoPivot.add(claspFrame);
    const chestGem = makeMesh('bandolier_ember_gem', makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.72 }), matEmber, false);
    chestGem.position.set(0, 0, 0.012 * S);
    claspFrame.add(chestGem);

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.006 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.032 * S, 0.014 * S, 2, 2.4, 0.88), 0.12);
    const backPlate = markNamedPart(makeMesh('back_spine_plate', backPlateGeo, matIron));
    backPlate.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();
    mountSurfaceDecal('back_rune_decal', backPlate, matRuneDecal, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const frontLoinGeo = makeRoundedBox(0.145 * S, 0.24 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.82);
    const frontLoin = markNamedPart(makeMesh('front_loincloth', frontLoinGeo, matCloth));
    frontLoin.position.set(0, -0.075 * S, pelvisD * 0.5 + 0.014 * S);
    frontLoin.rotation.x = -0.10;
    trunk.hipsPivot.add(frontLoin);
    frontLoinGeo.dispose();

    const rearKiltGeo = makeRoundedBox(0.18 * S, 0.22 * S, 0.024 * S, 0.009 * S, 2, 2.4, 0.86);
    const rearKilt = makeMesh('rear_battle_kilt', rearKiltGeo, matCloth);
    rearKilt.position.set(0, -0.068 * S, -(pelvisD * 0.5 + 0.014 * S));
    rearKilt.rotation.x = 0.12;
    trunk.hipsPivot.add(rearKilt);
    rearKiltGeo.dispose();

    const hipPouchGeo = makeRoundedBox(0.068 * S, 0.092 * S, 0.088 * S, 0.016 * S, 2, 2.5);
    const hipPouch = markNamedPart(makeMesh('hip_trophy_pouch', hipPouchGeo, matLeather));
    hipPouch.position.set(-(pelvisW * 0.5 + 0.024 * S), 0.01 * S, 0.025 * S);
    hipPouch.rotation.z = -0.14;
    trunk.hipsPivot.add(hipPouch);
    hipPouchGeo.dispose();
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, 2, 2.4), matBrass, false);
    pouchClasp.position.set(-0.032 * S, 0.012 * S, 0);
    hipPouch.add(pouchClasp);

    for (let i = 0; i < 3; i++) {
        const chainLink = makeMesh(`hip_chain_link_${i + 1}`, new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12), matIron, false);
        chainLink.position.set(pelvisW * 0.5 + 0.012 * S, 0.02 * S - i * 0.026 * S, 0.015 * S - i * 0.008 * S);
        chainLink.rotation.set(0, i % 2 === 0 ? Math.PI * 0.5 : 0.2, 0.18);
        trunk.hipsPivot.add(chainLink);
    }

    const neckGeo = new THREE.CylinderGeometry(0.072 * S, 0.088 * S, 0.14 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matHide);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const maneCollarGeo = makeSmoothBlob(0.115 * S, { scaleX: 1.38, scaleY: 0.62, scaleZ: 1.18, amp: 0.09, freq: 3.2, seed: 17 });
    const maneCollar = makeMesh('neck_mane_collar', maneCollarGeo, matMane);
    maneCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), -0.035 * S);
    trunk.upperTorsoHost.add(maneCollar);
    maneCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('minotaur_head', makeVinylHead(L.headH, 20), matHide));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: emberHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.hide, skinMat: matHide
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -2, normalOffset: -rEye * 0.22
        });
    }

    const faceRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matHide, nose: matMuzzle, lip: matMuzzle
    }, {
        headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: emberHex
    });

    const snoutPt = evalVinylHeadPoint(L.headH, 0, -14, 0.012 * S);
    const muzzlePadGeo = makeRoundedBox(0.145 * S, 0.078 * S, 0.072 * S, 0.026 * S, 2, 2.5);
    const muzzlePad = markNamedPart(makeMesh('bovine_muzzle_pad', muzzlePadGeo, matMuzzle));
    muzzlePad.position.set(snoutPt[0], L.headH * 0.46 + snoutPt[1], snoutPt[2]);
    trunk.headPivot.add(muzzlePad);
    muzzlePadGeo.dispose();

    const rNoseRing = 0.026 * S;
    const noseRing = markNamedPart(makeMesh('bull_nose_ring', new THREE.TorusGeometry(rNoseRing, 0.0068 * S, 8, 16), matBrass));
    noseRing.position.set(0, -0.036 * S, 0.028 * S);
    noseRing.rotation.x = 0.22;
    muzzlePad.add(noseRing);

    const browPt = evalVinylHeadPoint(L.headH, 0, 12, 0.008 * S);
    const browGeo = makeRoundedBox(0.19 * S, 0.042 * S, 0.056 * S, 0.014 * S, 2, 2.4);
    const browRidge = makeMesh('furrowed_brow_ridge', browGeo, matHide);
    browRidge.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
    browRidge.rotation.x = 0.14;
    trunk.headPivot.add(browRidge);
    browGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 84, 6, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, trunk.headPivot, [
            earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]
        ], {
            role: 'ear_twitch', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-18, 18], z: [-20, 20] }
        });
        const earGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.055 * S, -0.008 * S, 0.006 * S],
            [sgn * 0.105 * S, -0.024 * S, 0.012 * S]
        ], [0.024 * S, 0.032 * S, 0.010 * S], 8, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1] });
        earPivot.add(makeMesh(`bull_ear_${side}`, earGeo, matHide));
        earGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isBroken = headgearStyle === 'battle_scarred' && side === 'r';
        const hornBase = evalVinylHeadPoint(L.headH, sgn * 58, 36, -0.024 * S);
        const hornPts = isBroken ? [
            [hornBase[0], L.headH * 0.46 + hornBase[1], hornBase[2]],
            [hornBase[0] + sgn * 0.095 * S, L.headH * 0.46 + hornBase[1] + 0.032 * S, hornBase[2] + 0.024 * S],
            [hornBase[0] + sgn * 0.145 * S, L.headH * 0.46 + hornBase[1] + 0.088 * S, hornBase[2] + 0.052 * S]
        ] : [
            [hornBase[0], L.headH * 0.46 + hornBase[1], hornBase[2]],
            [hornBase[0] + sgn * 0.105 * S, L.headH * 0.46 + hornBase[1] + 0.028 * S, hornBase[2] + 0.026 * S],
            [hornBase[0] + sgn * 0.185 * S, L.headH * 0.46 + hornBase[1] + 0.115 * S, hornBase[2] + 0.078 * S],
            [hornBase[0] + sgn * 0.165 * S, L.headH * 0.46 + hornBase[1] + 0.235 * S, hornBase[2] + 0.118 * S]
        ];
        const hornRadii = isBroken
            ? [0.044 * S, 0.034 * S, 0.024 * S]
            : [0.044 * S, 0.035 * S, 0.024 * S, 0.008 * S];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, hornRadii, 12, 10, { capEnds: true }), 0.08);
        trunk.headPivot.add(markNamedPart(makeMesh(`bull_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const bandRing = makeMesh(`horn_band_${side}`, new THREE.TorusGeometry(0.038 * S, 0.0085 * S, 8, 14), isBroken ? matIron : matBrass);
        bandRing.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
        bandRing.rotation.set(0.3, sgn * 0.55, sgn * 1.18);
        trunk.headPivot.add(bandRing);
    }

    const maneHair = buildStylizedHairstyle(L.headH, 'mohawk', matMane, {
        name: 'minotaur_mane', hasTail: true, claspMat: matBrass, underHelmet: headgearStyle === 'iron_browguard'
    });
    maneHair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(maneHair.group);

    if (headgearStyle === 'iron_browguard') {
        const helmGeo = makeHelmetShell(L.headH, {
            style: 'open_face', faceOpenHalfWDeg: 64, faceTopElevDeg: 24,
            crownExpand: 1.09, sideExpand: 1.07, backExpand: 1.07,
            wallThick: 0.016 * S, browPeak: 0.024 * S, browOverhang: 0.022 * S
        });
        const browHelm = markNamedPart(makeMesh('iron_browguard_helm', helmGeo, matIron));
        browHelm.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browHelm);
        helmGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 0, 32, 0.032 * S);
        const crownGem = makeMesh('browguard_ember_stud', makeSmoothBlob(0.016 * S, { scaleX: 1.0, scaleY: 1.2, scaleZ: 0.65 }), matEmber, false);
        crownGem.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        trunk.headPivot.add(crownGem);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matHide, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepBandGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.66, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepBandGeo, matLeather));
        bicepBandGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`war_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const wristRing = makeMesh(`wrist_iron_ring_${side}`, new THREE.TorusGeometry(0.056 * S, 0.008 * S, 8, 14), matBrass);
        wristRing.rotation.x = Math.PI * 0.5;
        wristRing.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(wristRing);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matHide, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, -sgn * 0.36], pos: [sgn * 0.048 * S, 0.022 * S, 0] });
            const pW = 0.14 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.15 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.15 * S), { oval: 0.72 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.x = -Math.PI * 0.5;
            pOffset.add(pMesh);
            pGeo.dispose();

            const spikeCount = pauldronsTier >= 3 ? 3 : 2;
            const spikeGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.011 * S, 0.022 * S], [0, 0.058 * S]], 8);
            for (let k = 0; k < spikeCount; k++) {
                const t = spikeCount === 2 ? (k === 0 ? -0.35 : 0.35) : (k - 1) * 0.55;
                const sp = makeMesh(`pauldron_spike_${side}_${k + 1}`, spikeGeo, matBrass);
                sp.position.set(sgn * (0.012 * S), 0.018 * S, t * 0.058 * S);
                sp.rotation.set(t * 0.32, 0, -sgn * 0.22);
                pOffset.add(sp);
            }
            spikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = makeCurvedPatch(pW * 0.88, 0.085 * S, 0.018 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.085 * S), { oval: 0.65 });
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matBrass);
                lameMesh.rotation.x = -Math.PI * 0.5;
                lameMesh.position.set(sgn * 0.032 * S, -0.052 * S, 0);
                pOffset.add(lameMesh);
                lameGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matHide, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.078 * S, rJoint: 0.062 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.074 * S, 0.036 * S, 0.014 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -0.02 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHorn, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.02 * S, -(pelvisD * 0.44)], {
        role: 'tail_base', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.03 * S],
        [0, -0.05 * S, -0.10 * S],
        [0, -0.16 * S, -0.22 * S],
        [0, -0.24 * S, -0.34 * S]
    ];
    const tailRig = makeSkinnedTube('minotaur_tail', tailPts, [0.030 * S, 0.022 * S, 0.016 * S, 0.012 * S], matHide, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: false, radialSeg: 8, tubularSeg: 14
    });
    for (const tb of tailRig.bones) {
        registerJoint(tb, {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 30], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tuftGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.025 * S], [0.036 * S, 0.068 * S], [0.018 * S, 0.115 * S], [0, 0.14 * S]], 10);
    const tailTuft = markNamedPart(makeMesh('tail_hair_tuft', tuftGeo, matMane));
    tailTuft.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTuft.rotation.x = -Math.PI * 0.62;
    tailRig.tipBone.add(tailTuft);
    tuftGeo.dispose();

    const tailRing = makeMesh('tail_brass_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12), matBrass, false);
    tailRing.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailRig.tipBone.add(tailRing);

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', faceRes?.jawPivot ?? trunk.headPivot, [0, -0.02 * S, 0.16 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.03 * S, 0.01 * S, -0.02 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });
    addAutoCollider(animGroup, { name: 'col_minotaur_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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