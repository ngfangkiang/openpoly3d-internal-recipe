// Asset: pit_fiend | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Infernal Pit Fiend boss (biped_humanoid, bat-dragon wings, barbed tail, magma core)
// Knobs: colorway, accentColor, buildWidth, pauldronsTier, wingStyle, nightMode, scale

export const meta = {
    id: 'pit_fiend',
    name: 'Infernal Pit Fiend',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_character', 'equippable_sockets', 'facial_morphs', 'winged_humanoid'],
    sceneTags: ['character', 'demon', 'pit_fiend', 'boss', 'infernal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hellfire_crimson', options: ['hellfire_crimson', 'obsidian_ash', 'brimstone_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.28, step: 0.08 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        wingStyle: { type: 'select', group: 'structure', default: 'full_bat', options: ['full_bat', 'tattered_span', 'folded_mantle'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Infernal Overlord', values: { colorway: 'hellfire_crimson', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, wingStyle: 'full_bat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lesser Pit Fiend', values: { colorway: 'hellfire_crimson', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, wingStyle: 'folded_mantle', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archdevil Tyrant', values: { colorway: 'brimstone_gold', accentColor: '', buildWidth: 1.28, pauldronsTier: 3, wingStyle: 'full_bat', nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Brimstone Awakened', values: { colorway: 'obsidian_ash', accentColor: '#FF5E1A', buildWidth: 1.12, pauldronsTier: 2, wingStyle: 'tattered_span', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ash Warlord', values: { colorway: 'obsidian_ash', accentColor: '#FF3B6B', buildWidth: 1.20, pauldronsTier: 3, wingStyle: 'folded_mantle', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hellfire_war_mace', 'infernal_iron_brazier', 'obsidian_summoning_altar', 'brimstone_flame_slash_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeStrutBetween, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeSkinnedTube, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hellfire_crimson', 'obsidian_ash', 'brimstone_gold'], 'hellfire_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.28, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const wingStyle = pick(options.wingStyle, ['full_bat', 'tattered_span', 'folded_mantle'], 'full_bat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, wingStyle, nightMode, scale: S });

    const PALETTES = {
        hellfire_crimson: {
            skin: '#B8322E', armor: '#333740', trim: '#D4A24C', leather: '#4A2B20',
            horn: '#D8CCB8', cloth: '#6E1F2A', membrane: '#5E1D24', magma: '#FF6A1A'
        },
        obsidian_ash: {
            skin: '#4A3F4F', armor: '#262A32', trim: '#C97A42', leather: '#3A2824',
            horn: '#B8AFA4', cloth: '#451F2B', membrane: '#38202C', magma: '#FF4522'
        },
        brimstone_gold: {
            skin: '#9E3E24', armor: '#3B312B', trim: '#E5B852', leather: '#4D3220',
            horn: '#E4D8C0', cloth: '#7A2B1D', membrane: '#66281A', magma: '#FFB02E'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.hellfire_crimson;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const wingFoldAmount = wingStyle === 'folded_mantle' ? 0.62 : (wingStyle === 'tattered_span' ? 0.05 : 0.14);
    const wingHumerusLen = (wingStyle === 'tattered_span' ? 0.28 : 0.25) * S;
    const wingRadiusLen = (wingStyle === 'tattered_span' ? 0.34 : 0.30) * S;
    const wingManusLen = (wingStyle === 'tattered_span' ? 0.36 : 0.32) * S;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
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
        soleH: 0.044 * S,
        wingFoldAmount,
        wingHumerusLen,
        wingRadiusLen,
        wingManusLen,
        wingSpan: Number(((wingHumerusLen + wingRadiusLen + wingManusLen) * 2 * (1 - wingFoldAmount * 0.45)).toFixed(4)),
        tailLength: Number((0.68 * S).toFixed(4))
    });

    const matSkin = makeMat('mat_fiend_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.46, metalness: 0.04, microKind: 'scales', aoBottom: 0.68
    });
    const matArmor = makeMat('mat_fiend_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_fiend_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.32
    });
    const matLeather = makeMat('mat_fiend_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matHorn = makeMat('mat_fiend_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72
    });
    const matCloth = makeMat('mat_fiend_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMembrane = makeMat('mat_fiend_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.74, metalness: 0.02, microKind: 'hide_wrinkle', side: THREE.DoubleSide
    });
    const matMagma = makeMat('mat_fiend_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.10,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.32,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.40,
        nightUseAccent: true
    });

    const decalSigilMat = makeCanvasDecal('decal_fiend_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.38;
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - r);
        ctx2d.lineTo(cx + r * 0.65, cy + r * 0.25);
        ctx2d.lineTo(cx, cy + r * 0.92);
        ctx2d.lineTo(cx - r * 0.65, cy + r * 0.25);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - r * 0.82, cy - r * 0.22);
        ctx2d.lineTo(cx + r * 0.82, cy - r * 0.22);
        ctx2d.moveTo(cx, cy - r * 0.62);
        ctx2d.lineTo(cx, cy + r * 0.58);
        ctx2d.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.30,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hellfire_crimson;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_fiend_skin) matByName.mat_fiend_skin.color.set(p.skin);
        if (matByName.mat_fiend_armor) matByName.mat_fiend_armor.color.set(p.armor);
        if (matByName.mat_fiend_trim) matByName.mat_fiend_trim.color.set(p.trim);
        if (matByName.mat_fiend_leather) matByName.mat_fiend_leather.color.set(p.leather);
        if (matByName.mat_fiend_horn) matByName.mat_fiend_horn.color.set(p.horn);
        if (matByName.mat_fiend_cloth) matByName.mat_fiend_cloth.color.set(p.cloth);
        if (matByName.mat_fiend_membrane) matByName.mat_fiend_membrane.color.set(p.membrane);
        if (matByName.mat_fiend_magma) {
            matByName.mat_fiend_magma.color.set(mHex);
            setDayEmissive(matByName.mat_fiend_magma, mHex, 0.32);
            setNightEmissive(matByName.mat_fiend_magma, mHex, 1.40);
        }
        if (matByName.decal_fiend_sigil) {
            setDayEmissive(matByName.decal_fiend_sigil, mHex, 0.30);
            setNightEmissive(matByName.decal_fiend_sigil, mHex, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('fiend_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const chestHarnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.94, {
        isArmorPlate: true, openFrontDeg: 32, clearance: 0.009 * S, thickness: 0.018 * S, lapelFlare: 0.008 * S
    });
    const chestHarness = markNamedPart(makeMesh('fiend_chest_harness', chestHarnessGeo, matArmor));
    chestHarness.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestHarness);
    chestHarnessGeo.dispose();

    const coreSurfacePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurfacePos[0], trunk.toUpperTorsoY(coreSurfacePos[1]), coreSurfacePos[2]], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const coreBezelGeo = makeRoundedBox(0.088 * S, 0.094 * S, 0.024 * S, 0.016 * S, 2, 2.5);
    corePivot.add(makeMesh('chest_core_bezel', coreBezelGeo, matTrim));
    coreBezelGeo.dispose();
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14);
    const coreCrystal = markNamedPart(makeMesh('chest_core_crystal', coreCrystalGeo, matMagma, false));
    coreCrystal.position.set(0, 0, 0.014 * S);
    coreCrystal.scale.set(0.85, 1.15, 0.55);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.62, 0.010 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fiend_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.25;
        const studY = L.torsoH * (0.86 - t * 0.68);
        const studAng = 0.52 - t * 1.18;
        const sPos = torsoSpec.evalOuterSurfaceAt(studY, studAng, 0.020 * S);
        const stud = makeMesh(`bandolier_stud_${i + 1}`, new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 8), matTrim);
        stud.position.set(sPos[0], sPos[1], sPos[2]);
        stud.rotation.set(Math.PI * 0.5, 0, -studAng);
        trunk.torsoPivot.add(stud);
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('fiend_war_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.072 * S, 0.062 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('fiend_belt_buckle', buckleGeo, matTrim);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGem = makeMesh('fiend_belt_gem', new THREE.OctahedronGeometry(0.018 * S, 0), matMagma, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.45, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.082 * S, 0.048 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = makeMesh('fiend_hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, -Math.PI * 0.5, 0.12);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const frontTabardGeo = makeSubdividedSheet(0.145 * S, 0.26 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.92, bottomWidthRatio: 0.62, curveZ: 0.032 * S, wrapCurvX: -0.6, centered: false
    });
    const frontTabard = makeMesh('fiend_loincloth_front', frontTabardGeo, matCloth);
    frontTabard.position.set(0, 0.06 * S, hipSlice.rz + 0.018 * S);
    trunk.hipsPivot.add(frontTabard);
    frontTabardGeo.dispose();

    const rearTabardGeo = makeSubdividedSheet(0.16 * S, 0.24 * S, 0.014 * S, {
        segX: 4, segY: 6, topWidthRatio: 0.95, bottomWidthRatio: 0.72, curveZ: -0.042 * S, wrapCurvX: 0.7, centered: false
    });
    const rearTabard = makeMesh('fiend_loincloth_rear', rearTabardGeo, matCloth);
    rearTabard.position.set(0, 0.06 * S, -(hipSlice.rz + 0.018 * S));
    trunk.hipsPivot.add(rearTabard);
    rearTabardGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const sy = L.torsoH * (0.28 + i * 0.18);
        const sBack = torsoSpec.evalOuterSurfaceAt(sy, Math.PI, -0.008 * S);
        const ridgeLen = (0.042 + i * 0.006) * S;
        const spineGeo = makeTaperedTube(
            [[sBack[0], sy, sBack[2]], [sBack[0], sy + ridgeLen * 0.35, sBack[2] - ridgeLen]],
            [0.016 * S, 0.003 * S], 6, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] }
        );
        trunk.torsoPivot.add(makeMesh(`dorsal_spine_${i + 1}`, spineGeo, matHorn));
        spineGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(0.062 * S, 0.070 * S, 0.12 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeTaperedTube(
        [
            [0.085 * S, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), 0.02 * S],
            [0.068 * S, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), -0.068 * S],
            [0, trunk.toUpperTorsoY(L.torsoH + 0.022 * S), -0.088 * S],
            [-0.068 * S, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), -0.068 * S],
            [-0.085 * S, trunk.toUpperTorsoY(L.torsoH - 0.01 * S), 0.02 * S]
        ],
        [0.020 * S, 0.024 * S, 0.028 * S, 0.024 * S, 0.020 * S], 12, 8
    );
    trunk.upperTorsoHost.add(makeMesh('infernal_neck_gorget', collarGeo, matArmor));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('fiend_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: magmaHex, scleraColor: '#2B1412',
            pupilShape: 'slit', highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 8, 8, 0.002 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 24, 15, 0.008 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 42, 18, 0.004 * S);
        const browGeo = makeTaperedTube([browP0, browP1, browP2], [0.013 * S, 0.018 * S, 0.010 * S], 8, 8);
        const browMesh = makeMesh(`fiend_brow_${side}`, browGeo, matSkin);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    mountSurfaceDecal('decal_forehead_sigil', headMesh, decalSigilMat, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.062 * S]
    });

    const faceRes = buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, lip: matLeather, oralCavity: matCloth, teeth: matHorn },
        { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw', accentColor: magmaHex }
    );

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hRoot = evalVinylHeadPoint(L.headH, sgn * 40, 44, -0.018 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.075 * S, hRoot[1] + 0.068 * S, hRoot[2] - 0.032 * S],
            [hRoot[0] + sgn * 0.145 * S, hRoot[1] + 0.115 * S, hRoot[2] - 0.105 * S],
            [hRoot[0] + sgn * 0.165 * S, hRoot[1] + 0.215 * S, hRoot[2] - 0.072 * S],
            [hRoot[0] + sgn * 0.125 * S, hRoot[1] + 0.285 * S, hRoot[2] - 0.015 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.042 * S, 0.034 * S, 0.025 * S, 0.014 * S, 0.004 * S], 14, 10);
        const hornMesh = markNamedPart(makeMesh(`fiend_horn_${side}`, hornGeo, matHorn));
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        if (side === 'r') {
            const bandGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
            const bandMesh = makeMesh('fiend_horn_band_r', bandGeo, matTrim);
            bandMesh.position.set(hornPts[2][0], hornPts[2][1] + L.headH * 0.46, hornPts[2][2]);
            bandMesh.rotation.set(0.65, -0.45, 0.25);
            trunk.headPivot.add(bandMesh);
            bandGeo.dispose();
        }

        const cRoot = evalVinylHeadPoint(L.headH, sgn * 112, 48, -0.012 * S);
        const cGeo = makeTaperedTube(
            [cRoot, [cRoot[0] + sgn * 0.032 * S, cRoot[1] + 0.045 * S, cRoot[2] - 0.065 * S]],
            [0.020 * S, 0.004 * S], 8, 8
        );
        const cMesh = makeMesh(`fiend_crown_spine_${side}`, cGeo, matHorn);
        cMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(cMesh);
        cGeo.dispose();

        const earRoot = evalVinylHeadPoint(L.headH, sgn * 88, -2, -0.012 * S);
        const earGeo = makeTaperedTube(
            [
                earRoot,
                [earRoot[0] + sgn * 0.055 * S, earRoot[1] + 0.012 * S, earRoot[2] - 0.032 * S],
                [earRoot[0] + sgn * 0.105 * S, earRoot[1] + 0.042 * S, earRoot[2] - 0.072 * S]
            ],
            [0.024 * S, 0.018 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', widthHint: [0, 1, 0] }
        );
        const earMesh = makeMesh(`fiend_ear_${side}`, earGeo, matSkin);
        earMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(earMesh);
        earGeo.dispose();

        if (side === 'l') {
            const earRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 12);
            const earRing = makeMesh('fiend_ear_ring_l', earRingGeo, matTrim);
            earRing.position.set(earRoot[0] + 0.048 * S, earRoot[1] + L.headH * 0.46 - 0.008 * S, earRoot[2] - 0.026 * S);
            earRing.rotation.set(0, Math.PI * 0.35, 0);
            trunk.headPivot.add(earRing);
            earRingGeo.dispose();
        }
    }

    for (let i = 0; i < 2; i++) {
        const nRoot = evalVinylHeadPoint(L.headH, 180, 32 - i * 24, -0.010 * S);
        const nGeo = makeTaperedTube(
            [nRoot, [nRoot[0], nRoot[1] + 0.018 * S, nRoot[2] - 0.052 * S]],
            [0.016 * S, 0.003 * S], 6, 8, { profile: 'blade_lock', widthHint: [1, 0, 0] }
        );
        const nMesh = makeMesh(`fiend_nape_spine_${i + 1}`, nGeo, matHorn);
        nMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(nMesh);
        nGeo.dispose();
    }

    const wingHubBone = makeBonePivot(
        'wing_hub_bone',
        trunk.upperTorsoHost,
        [0, trunk.toUpperTorsoY(L.torsoH * 0.72), -L.torsoD * 0.46],
        { role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-12, 12], y: [-15, 15] } }
    );
    const wingPlateGeo = makeRoundedBox(0.14 * S, 0.13 * S, 0.042 * S, 0.016 * S, 2, 2.4);
    wingHubBone.add(makeMesh('wing_scapula_harness', wingPlateGeo, matArmor));
    wingPlateGeo.dispose();

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, wingHubBone, {
            space: 'humanoid_back',
            wingType: 'bat_dragon',
            scale: S,
            scapulaHalfW: 0.072 * S,
            humerusLength: L.wingHumerusLen,
            radiusLength: L.wingRadiusLen,
            manusLength: L.wingManusLen,
            foldAmount: L.wingFoldAmount
        });
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.026 * S, 0.020 * S], matSkin, {
            embed: 0.014 * S, radialSeg: 10, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.021 * S, 0.015 * S], matSkin, {
            embed: 0.014 * S, radialSeg: 10, parent: chain.elbowHost
        });

        const thumbClawGeo = makeTaperedTube(
            [[0, 0, 0], [chain.sgn * 0.018 * S, 0.068 * S, 0.032 * S]],
            [0.015 * S, 0.003 * S], 8, 8
        );
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, matHorn));
        thumbClawGeo.dispose();

        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            const rBase = spar.isLeadingEdge ? 0.014 * S : 0.010 * S;
            const rTip = spar.isLeadingEdge ? 0.005 * S : 0.003 * S;
            makeStrutBetween(`wing_finger_${side}_${fi + 1}`, spar.start, spar.end, [rBase, rTip], spar.isLeadingEdge ? matSkin : matLeather, {
                embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 8, parent: chain.wristHost
            });
            if (wingStyle === 'tattered_span' && fi < 2) {
                const spurDir = [spar.end[0] - spar.start[0], spar.end[1] - spar.start[1], spar.end[2] - spar.start[2]];
                const dLen = Math.hypot(spurDir[0], spurDir[1], spurDir[2]) || 1;
                const tipExt = [
                    spar.end[0] + (spurDir[0] / dLen) * 0.055 * S,
                    spar.end[1] + (spurDir[1] / dLen) * 0.055 * S,
                    spar.end[2] + (spurDir[2] / dLen) * 0.055 * S
                ];
                makeStrutBetween(`wing_tip_claw_${side}_${fi + 1}`, spar.end, tipExt, [0.008 * S, 0.002 * S], matHorn, {
                    embedA: 0.008 * S, embedB: 0, radialSeg: 6, parent: chain.wristHost
                });
            }
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: wingHubBone,
            scallopDepth: wingStyle === 'tattered_span' ? 0.072 * S : 0.042 * S,
            camber: 0.028 * S,
            expectedNormal: chain.wingPlaneNormal,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });
        if (memRes && memRes.mesh) markNamedPart(memRes.mesh);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -(hipSlice.rz + 0.008 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-45, 45] }
    });
    const tailPts = [
        [0, 0, 0.02 * S],
        [0, -0.05 * S, -0.18 * S],
        [0.03 * S, -0.08 * S, -0.38 * S],
        [0.06 * S, 0.01 * S, -0.56 * S],
        [0.04 * S, 0.12 * S, -0.66 * S]
    ];
    const tailRig = makeSkinnedTube('fiend_tail', tailPts, [0.042 * S, 0.032 * S, 0.023 * S, 0.016 * S, 0.010 * S], matSkin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 18, radialSeg: 10
    });
    markNamedPart(tailRig.mesh);
    for (let bi = 0; bi < tailRig.bones.length; bi++) {
        registerJoint(tailRig.bones[bi], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 20], y: [-32, 32] }
        });
    }
    const spadeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.115 * S, 0.016 * S, 0.056 * S, 0.020 * S, 0.35), 0.14);
    const spadeMesh = makeMesh('fiend_tail_spade', spadeGeo, matHorn);
    spadeMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    spadeMesh.rotation.set(-Math.PI * 0.35, 0, 0);
    tailRig.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    const limScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`fiend_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        for (let si = 0; si < 2; si++) {
            const spikeY = -L.lowerArmLen * (0.28 + si * 0.28);
            const spikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.036 * S, 0.010 * S, -0.012 * S]], [0.010 * S, 0.002 * S], 6, 8);
            const spikeMesh = makeMesh(`bracer_spike_${side}_${si + 1}`, spikeGeo, matTrim);
            spikeMesh.position.set(sgn * 0.054 * S, spikeY, -0.010 * S);
            arm.lowerAttachFrame.add(spikeMesh);
            spikeGeo.dispose();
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
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`fiend_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pSpikeGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.055 * S, 0.068 * S, -0.010 * S]], [0.018 * S, 0.003 * S], 8, 8);
            const pSpike = makeMesh(`pauldron_horn_${side}`, pSpikeGeo, matHorn);
            pSpike.position.set(sgn * (pW * 0.46), 0.042 * S, 0);
            pPivot.add(pSpike);
            pSpikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const pLowerGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.92, 0.11 * S, 0.020 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.11 * S), { oval: 0.72 }), 0.12);
                const pLower = makeMesh(`fiend_pauldron_lame_${side}`, pLowerGeo, matTrim);
                pLower.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                pLower.position.set(sgn * (pW * 0.46), -0.026 * S, 0);
                pPivot.add(pLower);
                pLowerGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-40 * limScale, 40 * limScale], z: [-22, 22] } };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.076 * S, 0.036 * S, 0.016 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`fiend_knee_guard_${side}`, kneeGeo, matArmor);
        kneeMesh.position.set(0, -0.018 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matHorn, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : trunk.headPivot, [0, -0.01 * S, L.headRz * 0.92], [0, 0, 0], {
        accepts: ['vfx_breath']
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.038 * S, 0.02 * S, -0.02 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_pit_fiend_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            wingSpan: L.wingSpan,
            tailLength: L.tailLength
        }
    });
}