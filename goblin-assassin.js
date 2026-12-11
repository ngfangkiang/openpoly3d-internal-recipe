// Asset: goblin_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | RigClass: biped_humanoid | Vinyl Chibi Spec
// Features: Hood/Mask/Mohawk, Articulated Goblin Ears, Diagonal Venom Bandolier, Skinned Scarf & Coattail

export const meta = {
    id: 'goblin_assassin',
    name: 'Goblin Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'assassin', 'rogue', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_moss', options: ['shadow_moss', 'nightshade_rogue', 'rust_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'masked_hood', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Moss', values: { colorway: 'shadow_moss', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Cutthroat', values: { colorway: 'rust_raider', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Armored Stalker', values: { colorway: 'rust_raider', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'masked_hood', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightshade Venom', values: { colorway: 'nightshade_rogue', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'masked_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mohawk Raider', values: { colorway: 'nightshade_rogue', accentColor: '#FF3B6B', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'bare_mohawk', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_venom_dagger', 'assassin_smoke_bomb', 'shadow_crossbow_quiver', 'goblin_camp_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHoodShell, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_moss', 'nightshade_rogue', 'rust_raider'], 'shadow_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'masked_hood', 'bare_mohawk'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_moss: {
            skin: '#6B9B4B', skinDark: '#4D7335', cloth: '#274338', leather: '#332C28',
            iron: '#56606E', brass: '#C89B46', hair: '#262A34', venom: '#39E65C'
        },
        nightshade_rogue: {
            skin: '#5E8C58', skinDark: '#436942', cloth: '#2B2E4A', leather: '#24212E',
            iron: '#768296', brass: '#B8C2CC', hair: '#232732', venom: '#00E5FF'
        },
        rust_raider: {
            skin: '#7A9446', skinDark: '#596E32', cloth: '#8C3338', leather: '#4A3222',
            iron: '#464B54', brass: '#D4A24C', hair: '#3B2820', venom: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_moss;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.43 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.66 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.175 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.36 * S,
        shoulderHalfW: 0.188 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.042 * S,
        earLen: 0.24 * S
    });

    const matSkin = makeMat('mat_goblin_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02, aoBottom: 0.78 });
    const matSkinDark = makeMat('mat_goblin_skin_inner', 'organic_skin', { color: pal.skinDark, roughness: 0.50, metalness: 0.02 });
    const matCloth = makeMat('mat_goblin_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_goblin_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matIron = makeMat('mat_goblin_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_goblin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_goblin_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_goblin_glass', 'glass_clear', { color: '#C8EEF8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false });
    const matVenom = makeMat('mat_goblin_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.28,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_assassin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = venomHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.63, h * 0.56);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.37, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_moss;
        const v = rHex(applied.accentColor, p.venom);
        if (matByName.mat_goblin_skin) matByName.mat_goblin_skin.color.set(p.skin);
        if (matByName.mat_goblin_skin_inner) matByName.mat_goblin_skin_inner.color.set(p.skinDark);
        if (matByName.mat_goblin_cloth) matByName.mat_goblin_cloth.color.set(p.cloth);
        if (matByName.mat_goblin_leather) matByName.mat_goblin_leather.color.set(p.leather);
        if (matByName.mat_goblin_iron) matByName.mat_goblin_iron.color.set(p.iron);
        if (matByName.mat_goblin_brass) matByName.mat_goblin_brass.color.set(p.brass);
        if (matByName.mat_goblin_hair) matByName.mat_goblin_hair.color.set(p.hair);
        if (matByName.mat_goblin_venom) {
            matByName.mat_goblin_venom.color.set(v);
            setDayEmissive(matByName.mat_goblin_venom, v, 0.28);
            setNightEmissive(matByName.mat_goblin_venom, v, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.195 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.135 * S, pelvisD, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.028 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('goblin_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.018 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 18, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_tunic', tunicGeo, matCloth)));
    tunicGeo.dispose();

    const vestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const vestMesh = markNamedPart(makeMesh('assassin_chest_harness', vestGeo, matLeather));
    vestMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.140 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.6);
    const buckleGem = makeMesh('belt_buckle_venom_gem', buckleGemGeo, matVenom, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric diagonal bandolier strap with venom vials & crest medallion
    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.01 * S],
        [-L.torsoW * 0.36, 0.13 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('assassin_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const crestPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.28, 0.024 * S);
    const crestDiscGeo = makeLatheProfile([
        [0, -0.008 * S], [0.028 * S, -0.008 * S], [0.030 * S, 0], [0.028 * S, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const crestDisc = makeMesh('bandolier_crest_disc', crestDiscGeo, matBrass);
    crestDisc.position.set(crestPos[0], crestPos[1], crestPos[2]);
    crestDisc.rotation.set(Math.PI * 0.5, 0, -0.25);
    trunk.torsoPivot.add(crestDisc);
    mountSurfaceDecal('decal_crest_badge', crestDisc, decalCrest, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    crestDiscGeo.dispose();

    for (let vi = 0; vi < 2; vi++) {
        const vialY = L.torsoH * (0.48 - vi * 0.14);
        const vialAng = -0.18 - vi * 0.30;
        const vPos = torsoSpec.evalOuterSurfaceAt(vialY, vialAng, 0.022 * S);
        const rVial = 0.013 * S;
        const vialCoreGeo = makeLatheProfile([
            [0, -0.026 * S], [rVial * 0.78, -0.022 * S], [rVial * 0.82, 0.012 * S], [0, 0.016 * S]
        ], 10);
        const vialCore = makeMesh(`bandolier_venom_core_${vi + 1}`, vialCoreGeo, matVenom, false);
        vialCore.position.set(vPos[0], vPos[1], vPos[2]);
        vialCore.rotation.set(0.08, vialAng, -0.35);
        trunk.torsoPivot.add(vialCore);
        vialCoreGeo.dispose();

        const vialGlassGeo = makeLatheProfile([
            [0, -0.030 * S], [rVial, -0.026 * S], [rVial, 0.018 * S], [rVial * 0.65, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const vialGlass = makeMesh(`bandolier_venom_glass_${vi + 1}`, vialGlassGeo, matGlass, false);
        vialGlass.position.copy(vialCore.position);
        vialGlass.rotation.copy(vialCore.rotation);
        trunk.torsoPivot.add(vialGlass);
        vialGlassGeo.dispose();

        const vialCapGeo = makeLatheProfile([
            [0, 0.022 * S], [rVial * 0.72, 0.022 * S], [rVial * 0.78, 0.036 * S], [0, 0.038 * S]
        ], 10);
        const vialCap = makeMesh(`bandolier_venom_cap_${vi + 1}`, vialCapGeo, matBrass);
        vialCap.position.copy(vialCore.position);
        vialCap.rotation.copy(vialCore.rotation);
        trunk.torsoPivot.add(vialCap);
        vialCapGeo.dispose();
    }

    // Asymmetric belt pouch (left hip) & smoke bomb (right hip)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.18, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('belt_pouch_mesh', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, 1.18, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('belt_pouch_clasp', pouchClaspGeo, matBrass);
    pouchClasp.position.set(pouchPos[0] + 0.022 * S, pouchPos[1] + 0.010 * S, pouchPos[2] + 0.008 * S);
    pouchClasp.rotation.set(0, 1.18, 0.08);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const bombPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.08, 0.018 * S);
    const rBomb = 0.032 * S;
    const bombGeo = makeLatheProfile([
        [0, -rBomb], [rBomb * 0.85, -rBomb * 0.65], [rBomb, 0], [rBomb * 0.82, rBomb * 0.72],
        [rBomb * 0.42, rBomb * 0.98], [rBomb * 0.48, rBomb * 1.24], [0, rBomb * 1.28]
    ], 14);
    const bombMesh = makeMesh('belt_smoke_bomb', bombGeo, matIron);
    bombMesh.position.set(bombPos[0], bombPos[1], bombPos[2]);
    bombMesh.rotation.set(0.10, 0, -0.18);
    trunk.torsoPivot.add(bombMesh);
    bombGeo.dispose();

    // Skinned rear assassin coattail on hipsPivot
    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.048 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.22 * S * buildWidth, 0.32 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.95, bottomWidthRatio: 1.22, curveZ: -0.055 * S, wrapCurvX: 1.1, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('assassin_coattail', coattailGeo, matCloth, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot
    });
    for (const b of coattailRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 38], z: [-16, 16] } });
    }
    coattailGeo.dispose();

    // Back-view focal anchor: angled dual dagger scabbards on upper back
    for (const [idx, sgn] of [-1, 1].entries()) {
        const scabbardGroup = makeOffsetGroup(trunk.upperTorsoHost, `back_scabbard_${idx === 0 ? 'r' : 'l'}_offset`, {
            pos: [sgn * 0.042 * S, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.032 * S)],
            rot: [0.06, 0, sgn * 0.52]
        });
        const sheathGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.2, 1.12), 0.08);
        scabbardGroup.add(makeMesh(`back_dagger_sheath_${idx + 1}`, sheathGeo, matLeather));
        sheathGeo.dispose();

        const chapeGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4, 0.85);
        const chape = makeMesh(`back_dagger_chape_${idx + 1}`, chapeGeo, matBrass);
        chape.position.set(0, -0.115 * S, 0);
        scabbardGroup.add(chape);
        chapeGeo.dispose();

        const hiltGeo = makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.014 * S, 0.055 * S], [0.022 * S, 0.068 * S], [0, 0.076 * S]
        ], 10);
        const hilt = makeMesh(`back_dagger_hilt_${idx + 1}`, hiltGeo, matIron);
        hilt.position.set(0, 0.115 * S, 0);
        scabbardGroup.add(hilt);
        hiltGeo.dispose();
    }

    // Neck bridge + sculpted collar ring around neck_column
    const neckGeo = new THREE.CylinderGeometry(0.054 * S, 0.060 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0.060 * S, 0], [0.084 * S, 0.006 * S], [0.092 * S, 0.032 * S], [0.078 * S, 0.052 * S], [0.062 * S, 0.048 * S]
    ], 18);
    const collarMesh = makeMesh('assassin_neck_collar', collarGeo, matCloth);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Facial Features, Articulated Goblin Ears & Headgear
    const headMesh = markNamedPart(makeMesh('goblin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: venomHex,
            pupilShape: 'slit',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, nose: matSkin, lip: matSkinDark
    }, {
        headH: L.headH,
        noseStyle: 'upturned_cute',
        mouthStyle: headgearStyle === 'masked_hood' ? 'none' : 'tusked_jaw'
    });

    // Articulated long pointed Goblin Ears with asymmetric left brass ear cuff
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-22, 22], z: [-18, 24] }
        });
        const earPts = [
            [0, 0, 0],
            [sgn * L.earLen * 0.36, 0.018 * S, -0.025 * S],
            [sgn * L.earLen * 0.74, 0.048 * S, -0.052 * S],
            [sgn * L.earLen, 0.072 * S, -0.078 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.036 * S, 0.032 * S, 0.020 * S, 0.005 * S], 12, 10, {
            profile: 'blade_lock', aspect: 1.55, normalHint: [0, 1, 0], widthHint: [0, 0, 1]
        });
        earPivot.add(markNamedPart(makeMesh(`goblin_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        const innerEarPts = [
            [sgn * 0.012 * S, -0.002 * S, 0.012 * S],
            [sgn * L.earLen * 0.42, 0.016 * S, -0.012 * S],
            [sgn * L.earLen * 0.72, 0.040 * S, -0.038 * S]
        ];
        const innerEarGeo = makeTaperedTube(innerEarPts, [0.018 * S, 0.014 * S, 0.005 * S], 8, 8, {
            profile: 'ribbon', aspect: 1.4, normalHint: [0, 1, 0]
        });
        earPivot.add(makeMesh(`goblin_ear_inner_${side}`, innerEarGeo, matSkinDark));
        innerEarGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
            const earCuff = makeMesh('goblin_ear_cuff_l', cuffGeo, matBrass);
            earCuff.position.set(L.earLen * 0.56, 0.034 * S, -0.038 * S);
            earCuff.rotation.set(0.25, Math.PI * 0.45, 0.15);
            earPivot.add(earCuff);
            cuffGeo.dispose();
        }
    }

    // Headgear variants: assassin_cowl, masked_hood, or bare_mohawk
    if (headgearStyle === 'assassin_cowl' || headgearStyle === 'masked_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl',
            faceOpenHalfWDeg: 56,
            browPeak: 0.034 * S,
            browOverhang: 0.030 * S,
            tailLength: 0.22 * S,
            tailDroop: 0.08 * S,
            foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPinPos = evalVinylHeadPoint(L.headH, 0, 44, 0.042 * S);
        const browPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4), 0.12);
        const browPin = makeMesh('hood_brow_clasp', browPinGeo, matBrass);
        browPin.position.set(browPinPos[0], browPinPos[1] + L.headH * 0.46, browPinPos[2]);
        browPin.rotation.set(-0.35, 0, 0);
        trunk.headPivot.add(browPin);
        browPinGeo.dispose();

        if (headgearStyle === 'masked_hood') {
            const maskGeo = makeCurvedPatch(0.24 * S, 0.115 * S, 0.016 * S, 4.4 / Math.max(0.1, S), 1.6 / Math.max(0.1, S), { oval: 0.55 });
            const maskMesh = markNamedPart(makeMesh('assassin_face_mask', maskGeo, matLeather));
            maskMesh.position.set(0, L.headH * 0.33, L.headRz + 0.006 * S);
            trunk.headPivot.add(maskMesh);
            maskGeo.dispose();

            const maskStudGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4);
            const maskStud = makeMesh('mask_nose_guard', maskStudGeo, matIron);
            maskStud.position.set(0, L.headH * 0.375, L.headRz + 0.016 * S);
            trunk.headPivot.add(maskStud);
            maskStudGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const headbandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (360 * i) / 16;
            const pt = evalVinylHeadPoint(L.headH, az, 32, 0.010 * S);
            headbandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const bandGeo = makeTaperedTube(headbandPts, 0.016 * S, 24, 8, { profile: 'strap', aspect: 1.9, closed: true, normalHint: [0, 1, 0] });
        trunk.headPivot.add(makeMesh('assassin_headband', bandGeo, matLeather));
        bandGeo.dispose();

        const platePos = evalVinylHeadPoint(L.headH, 14, 34, 0.018 * S);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), 0.12);
        const plateMesh = makeMesh('headband_iron_plate', plateGeo, matIron);
        plateMesh.position.set(platePos[0], platePos[1] + L.headH * 0.46, platePos[2]);
        plateMesh.rotation.set(-0.22, 0.24, -0.06);
        trunk.headPivot.add(plateMesh);
        plateGeo.dispose();
    }

    // Agile Arms, Bracers, Mitten Hands & Tiered Pauldrons
    const armLimitScale = Math.max(1.15, roleProfile.limitsScale || 1.25);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.054 * S, rJoint: 0.045 * S, rEnd: 0.039 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -13,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.042 * S, 0.006 * S, 2, 2.2), 0.12);
        const guardMesh = makeMesh(`bracer_guard_${side}`, guardGeo, matIron);
        guardMesh.position.set(sgn * 0.046 * S, -L.lowerArmLen * 0.48, 0.006 * S);
        arm.lowerAttachFrame.add(guardMesh);
        guardGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1 && side === 'l') {
            const capGeo = makeCurvedPatch(0.11 * S, 0.11 * S, 0.018 * S, 3.0 / Math.max(0.05, 0.11 * S), 1.5 / Math.max(0.05, 0.11 * S), { oval: 0.72 });
            const capMesh = makeMesh('shoulder_leather_cap_l', capGeo, matLeather);
            capMesh.position.set(L.shoulderHalfW + 0.012 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -0.45);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        } else if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const studGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.014 * S, 8);
            const stud = makeMesh(`pauldron_stud_${side}`, studGeo, matBrass);
            stud.position.set(sgn * (pW * 0.38), 0.044 * S, 0.024 * S);
            pPivot.add(stud);
            studGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.092 * S, 0.006 * S, 2, 2.2, 0.65), 0.12);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                finMesh.position.set(sgn * (pW * 0.32), 0.060 * S, -0.006 * S);
                finMesh.rotation.set(0, 0, -sgn * 0.35);
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    // Agile Legs, Knee Wraps, Right Thigh Holster Strap & Stylized Assassin Boots
    let rightLeg = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.064 * S, rJoint: 0.053 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') rightLeg = leg;
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-Math.round(38 * armLimitScale), Math.round(38 * armLimitScale)], z: [-28, 28] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeWrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.02, yEndFrac: 0.34, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`knee_wrap_${side}`, kneeWrapGeo, matCloth));
        kneeWrapGeo.dispose();

        if (side === 'r') {
            const holsterBandGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.38, yEndFrac: 0.62, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', holsterBandGeo, matBrass));
            holsterBandGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Flowing assassin scarf (called AFTER outer tunic/vest/belt shells)
    buildHumanoidScarf(torsoSpec, trunk, matCloth, { scale: S, side: 'l', tasselMat: matBrass });

    // Universal Mandatory Sockets + Role-Specific Assassin Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), -(L.torsoD * 0.55)], [0, Math.PI, -0.22], {
        accepts: ['ammo_quiver']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    if (rightLeg) {
        addSocket('thigh_holster_r', rightLeg.upperAttachFrame, [-0.072 * S, -L.upperLegLen * 0.50, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

    // Colliders (primary capsule + dynamic head sphere)
    addAutoCollider(animGroup, { name: 'col_goblin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_goblin_head', type: 'sphere', parentNode: trunk.headPivot,
        center: [0, L.headH * 0.46, 0], radius: L.headRx * 1.05, layer: 'character'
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