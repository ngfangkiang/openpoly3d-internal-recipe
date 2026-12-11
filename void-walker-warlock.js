// Asset: void_walker_warlock | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Vinyl Chibi Dark-Fantasy Warlock

export const meta = {
    id: 'void_walker_warlock',
    name: 'Void-Walker Warlock with Tattered Rune Tabard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'warlock', 'mage', 'void', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_amethyst', options: ['void_amethyst', 'abyssal_crimson', 'astral_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.02, min: 0.90, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'deep_hood', options: ['deep_hood', 'horned_cowl', 'void_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Amethyst', values: { colorway: 'void_amethyst', accentColor: '', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'deep_hood', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Astral Acolyte', values: { colorway: 'astral_obsidian', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'void_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Abyssal Archlock', values: { colorway: 'abyssal_crimson', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'horned_cowl', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Rift Awakened', values: { colorway: 'void_amethyst', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'horned_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Astral Sovereign', values: { colorway: 'astral_obsidian', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'void_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['void_rift_staff', 'arcane_grimoire_tome', 'obsidian_rune_altar', 'abyssal_familiar_imp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'abyssal_crimson', 'astral_obsidian'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.16, 1.02);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['deep_hood', 'horned_cowl', 'void_crown'], 'deep_hood');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        void_amethyst: {
            robe: '#2E2346', tabard: '#3D2B5C', leather: '#2B2638', iron: '#3A3E4D',
            metal: '#C4A05A', skin: '#E6D4DA', hair: '#241F36', rune: '#B84DFF', blush: '#C97BA8'
        },
        abyssal_crimson: {
            robe: '#3D1E2C', tabard: '#522234', leather: '#2C2228', iron: '#3A353C',
            metal: '#D4A24C', skin: '#EDD4CC', hair: '#281D24', rune: '#FF3B6B', blush: '#D97B84'
        },
        astral_obsidian: {
            robe: '#1F2B40', tabard: '#273854', leather: '#252B36', iron: '#37404E',
            metal: '#B8C4D0', skin: '#DCE2EC', hair: '#212938', rune: '#00E5FF', blush: '#8FA8C8'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        tabardW: 0.195 * S * buildWidth, tabardFrontLen: 0.45 * S, tabardBackLen: 0.50 * S
    });

    const matSkin = makeMat('mat_warlock_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matRobe = makeMat('mat_warlock_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTabard = makeMat('mat_warlock_tabard', 'cloth_accent', { color: pal.tabard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matLeather = makeMat('mat_warlock_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkIron = makeMat('mat_warlock_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matMetal = makeMat('mat_warlock_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_warlock_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_warlock_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matGlass = makeMat('mat_warlock_glass', 'glass_clear', {
        color: '#C8E6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matRune = makeMat('mat_warlock_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matRune, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matTabardDecal = makeCanvasDecal('decal_tabard_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(5, w * 0.026);
        const cx = w * 0.5;
        const cy = h * 0.44;
        const rOuter = w * 0.28;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 1.18);
        ctx.lineTo(cx + rOuter * 0.78, cy);
        ctx.lineTo(cx, cy + rOuter * 1.18);
        ctx.lineTo(cx - rOuter * 0.78, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.34, rOuter * 0.16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#141022';
        ctx.beginPath();
        ctx.ellipse(cx, cy, rOuter * 0.08, rOuter * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = Math.max(4, w * 0.018);
        for (let i = 0; i < 3; i++) {
            const ry = h * (0.76 + i * 0.06);
            const rw = w * (0.24 - i * 0.05);
            ctx.beginPath();
            ctx.moveTo(cx - rw, ry);
            ctx.lineTo(cx, ry + h * 0.03);
            ctx.lineTo(cx + rw, ry);
            ctx.stroke();
        }
    }, {
        width: 512, height: 512, roughness: 0.45, metalness: 0.12,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_warlock_skin) matByName.mat_warlock_skin.color.set(p.skin);
        if (matByName.mat_warlock_robe) matByName.mat_warlock_robe.color.set(p.robe);
        if (matByName.mat_warlock_tabard) matByName.mat_warlock_tabard.color.set(p.tabard);
        if (matByName.mat_warlock_leather) matByName.mat_warlock_leather.color.set(p.leather);
        if (matByName.mat_warlock_iron) matByName.mat_warlock_iron.color.set(p.iron);
        if (matByName.mat_warlock_metal) matByName.mat_warlock_metal.color.set(p.metal);
        if (matByName.mat_warlock_hair) matByName.mat_warlock_hair.color.set(p.hair);
        if (matByName.mat_warlock_blush) matByName.mat_warlock_blush.color.set(p.blush);
        if (matByName.mat_warlock_rune) {
            matByName.mat_warlock_rune.color.set(g);
            setDayEmissive(matByName.mat_warlock_rune, g, 0.35);
            setNightEmissive(matByName.mat_warlock_rune, g, 1.45);
        }
        if (matByName.decal_tabard_rune) {
            setDayEmissive(matByName.decal_tabard_rune, g, 0.25);
            setNightEmissive(matByName.decal_tabard_rune, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('warlock_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const robeTunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_robe_tunic', robeTunicGeo, matRobe)));
    robeTunicGeo.dispose();

    const mantleVestGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.016 * S
    });
    const mantleVest = markNamedPart(makeMesh('warlock_mantle_vest', mantleVestGeo, matDarkIron));
    mantleVest.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleVest);
    mantleVestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.024 * S, 0.010 * S, 2, 2.4);
    const buckleFrame = makeMesh('warlock_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.14);
    const buckleGem = makeMesh('belt_rune_gem', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    buckleGem.scale.set(0.95, 1.25, 0.55);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const chestBibPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0, 0.009 * S);
    const bibW = 0.155 * S * buildWidth;
    const bibH = 0.185 * S;
    const chestBibGeo = makeCurvedPatch(bibW, bibH, 0.014 * S, 1.4 / Math.max(0.08, bibW), 0.35, { segX: 8, segY: 8 });
    const chestBib = markNamedPart(makeMesh('tabard_chest_bib', chestBibGeo, matTabard));
    chestBib.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), chestBibPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(chestBib);
    chestBibGeo.dispose();

    mountSurfaceDecal('decal_tabard_chest', chestBib, matTabardDecal, [bibW * 0.86, bibH * 0.88], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const tabardFrontZ = pelvisD * 0.5 + 0.026 * S;
    const tabardFrontPivot = makeBonePivot('tabard_front_pivot', trunk.hipsPivot, [0, 0.065 * S, tabardFrontZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 35], z: [-14, 14] }
    });
    const tabardFrontGeo = makeSubdividedSheet(L.tabardW, L.tabardFrontLen, 0.011 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.84, bottomWidthRatio: 1.18,
        curveZ: 0.026 * S, slopeZ: 0.018 * S, wrapCurvX: 0.85, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
    });
    const tabardFrontRig = bindAutoSkinByAxis('tabard_front_sheet', tabardFrontGeo, matTabard, {
        boneCount: 2, bonePrefix: 'tabard_front', axis: 'y', invert: true, pinRoot: true, parent: tabardFrontPivot
    });
    tabardFrontRig.mesh.receiveShadow = false;
    markNamedPart(tabardFrontRig.mesh);
    tabardFrontGeo.dispose();
    for (const b of tabardFrontRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 30], z: [-12, 12] } });
    }

    const frontTatterSpecs = [
        { x: -0.062 * S, len: 0.115 * S, w: 0.048 * S, tiltZ: 0.09 },
        { x: 0.004 * S, len: 0.145 * S, w: 0.056 * S, tiltZ: -0.04 },
        { x: 0.064 * S, len: 0.095 * S, w: 0.044 * S, tiltZ: -0.11 }
    ];
    for (const [idx, ts] of frontTatterSpecs.entries()) {
        const pts = [
            [-ts.w * 0.5, 0.015 * S], [ts.w * 0.5, 0.015 * S],
            [ts.w * 0.36, -ts.len * 0.55], [ts.w * 0.10, -ts.len],
            [-ts.w * 0.18, -ts.len * 0.72], [-ts.w * 0.44, -ts.len * 0.92]
        ];
        const tGeo = makeBeveledExtrude(pts, 0.009 * S, 0.002 * S, { axis: 'z' });
        const tMesh = makeMesh(`tabard_front_tatter_${idx + 1}`, tGeo, matTabard);
        tMesh.position.set(
            tabardFrontRig.tipLocalPos[0] + ts.x,
            tabardFrontRig.tipLocalPos[1] + 0.012 * S,
            tabardFrontRig.tipLocalPos[2]
        );
        tMesh.rotation.set(0.05, 0, ts.tiltZ + (rand() - 0.5) * 0.06);
        tabardFrontRig.tipBone.add(tMesh);
        tGeo.dispose();
    }

    const hemSealGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.016 * S, 0.008 * S, 2, 2.4);
    const hemSeal = makeMesh('tabard_hem_seal', hemSealGeo, matMetal);
    hemSeal.position.set(tabardFrontRig.tipLocalPos[0], tabardFrontRig.tipLocalPos[1] + 0.065 * S, tabardFrontRig.tipLocalPos[2] + 0.008 * S);
    tabardFrontRig.tipBone.add(hemSeal);
    hemSealGeo.dispose();

    const hemRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
    const hemRune = makeMesh('tabard_hem_rune', hemRuneGeo, matRune, false);
    hemRune.position.set(tabardFrontRig.tipLocalPos[0], tabardFrontRig.tipLocalPos[1] + 0.065 * S, tabardFrontRig.tipLocalPos[2] + 0.018 * S);
    hemRune.scale.set(0.85, 1.35, 0.45);
    tabardFrontRig.tipBone.add(hemRune);
    hemRuneGeo.dispose();

    const tabardBackZ = -(pelvisD * 0.5 + 0.024 * S);
    const tabardBackPivot = makeBonePivot('tabard_back_pivot', trunk.hipsPivot, [0, 0.065 * S, tabardBackZ], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 42], z: [-14, 14] }
    });
    const tabardBackGeo = makeSubdividedSheet(L.tabardW * 1.18, L.tabardBackLen, 0.011 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.042 * S, slopeZ: -0.024 * S, wrapCurvX: -0.75, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const tabardBackRig = bindAutoSkinByAxis('tabard_back_sheet', tabardBackGeo, matRobe, {
        boneCount: 2, bonePrefix: 'tabard_back', axis: 'y', invert: true, pinRoot: true, parent: tabardBackPivot
    });
    tabardBackRig.mesh.receiveShadow = false;
    markNamedPart(tabardBackRig.mesh);
    tabardBackGeo.dispose();
    for (const b of tabardBackRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 36], z: [-12, 12] } });
    }

    for (const [idx, xOff] of [-0.075 * S, 0, 0.075 * S].entries()) {
        const len = (idx === 1 ? 0.13 : 0.10) * S;
        const pts = [
            [-0.026 * S, 0.015 * S], [0.026 * S, 0.015 * S],
            [0.016 * S, -len * 0.65], [0, -len], [-0.020 * S, -len * 0.72]
        ];
        const bGeo = makeBeveledExtrude(pts, 0.009 * S, 0.002 * S, { axis: 'z' });
        const bMesh = makeMesh(`tabard_back_tatter_${idx + 1}`, bGeo, matRobe);
        bMesh.position.set(
            tabardBackRig.tipLocalPos[0] + xOff,
            tabardBackRig.tipLocalPos[1] + 0.012 * S,
            tabardBackRig.tipLocalPos[2]
        );
        bMesh.rotation.set(-0.08, 0, (rand() - 0.5) * 0.12);
        tabardBackRig.tipBone.add(bMesh);
        bGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.34, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.36, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, vFrac] of [0.68, 0.44].entries()) {
        const az = idx === 0 ? 0.36 : -0.18;
        const vp = torsoSpec.evalOuterSurfaceAt(L.torsoH * vFrac, az, 0.018 * S);
        const vialGeo = makeLatheProfile([
            [0, -0.028 * S], [0.014 * S, -0.024 * S], [0.016 * S, 0.012 * S],
            [0.010 * S, 0.024 * S], [0.012 * S, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const vialMesh = makeMesh(`soul_vial_glass_${idx + 1}`, vialGeo, matGlass, false);
        vialMesh.position.set(vp[0], vp[1], vp[2]);
        vialMesh.rotation.set(0.10, 0, -0.35 + idx * 0.08);
        trunk.torsoPivot.add(vialMesh);
        vialGeo.dispose();

        const coreGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
        const coreMesh = makeMesh(`soul_vial_core_${idx + 1}`, coreGeo, matRune, false);
        coreMesh.position.set(0, -0.004 * S, 0);
        coreMesh.scale.set(1.0, 1.55, 1.0);
        vialMesh.add(coreMesh);
        coreGeo.dispose();
    }

    const grimoirePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.56, 0.022 * S);
    const grimoireGeo = makeRoundedBox(0.044 * S, 0.115 * S, 0.095 * S, 0.008 * S, 2, 2.3);
    const grimoireMesh = markNamedPart(makeMesh('belt_grimoire_l', grimoireGeo, matLeather));
    grimoireMesh.position.set(grimoirePos[0], 0.01 * S, grimoirePos[2]);
    grimoireMesh.rotation.set(0.08, 0.14, 0.16);
    trunk.hipsPivot.add(grimoireMesh);
    grimoireGeo.dispose();

    const grimoireClaspGeo = makeRoundedBox(0.050 * S, 0.026 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    const grimoireClasp = makeMesh('grimoire_clasp_l', grimoireClaspGeo, matMetal, false);
    grimoireClasp.position.set(0.004 * S, 0, 0.038 * S);
    grimoireMesh.add(grimoireClasp);
    grimoireClaspGeo.dispose();

    const scrollPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.54, 0.018 * S);
    const scrollGeo = makeLatheProfile([
        [0, -0.052 * S], [0.022 * S, -0.052 * S], [0.019 * S, -0.038 * S],
        [0.019 * S, 0.038 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const scrollMesh = makeMesh('hip_scroll_r', scrollGeo, matMetal);
    scrollMesh.position.set(scrollPos[0], 0.025 * S, scrollPos[2]);
    scrollMesh.rotation.set(Math.PI * 0.44, 0.18, -0.14);
    trunk.hipsPivot.add(scrollMesh);
    scrollGeo.dispose();

    const backReliqPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.024 * S);
    const backReliqY = trunk.toUpperTorsoY(L.torsoH * 0.68);
    const backBaseGeo = makeLatheProfile([
        [0, -0.016 * S], [0.088 * S, -0.012 * S], [0.095 * S, 0.004 * S],
        [0.078 * S, 0.022 * S], [0, 0.018 * S]
    ], 16);
    const backBase = markNamedPart(makeMesh('back_void_reliquary', backBaseGeo, matDarkIron));
    backBase.rotation.x = -Math.PI * 0.5;
    backBase.position.set(0, backReliqY, backReliqPos[2]);
    trunk.upperTorsoHost.add(backBase);
    backBaseGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, backReliqY, backReliqPos[2] - 0.028 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.006, bobHz: 1.1 }
    });
    const rRing = 0.068 * S;
    const runeRingPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        runeRingPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
    }
    const runeRingGeo = makeTaperedTube(runeRingPts, 0.009 * S, 18, 8, { closed: true, profile: 'd_trim' });
    corePivot.add(makeMesh('reliquary_rune_ring', runeRingGeo, matMetal));
    runeRingGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), 0.16);
    const coreCrystal = markNamedPart(makeMesh('reliquary_void_core', coreCrystalGeo, matRune, false));
    coreCrystal.scale.set(0.78, 1.32, 0.78);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prongGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const prong = makeMesh(`reliquary_prong_${i + 1}`, prongGeo, matMetal, false);
        prong.position.set(Math.cos(a) * (rRing + 0.012 * S), Math.sin(a) * (rRing + 0.012 * S), 0);
        prong.rotation.z = a - Math.PI * 0.5;
        corePivot.add(prong);
        prongGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.066 * S, -0.024 * S], [0.088 * S, -0.020 * S], [0.106 * S, 0.026 * S],
        [0.098 * S, 0.044 * S], [0.082 * S, 0.038 * S], [0.066 * S, -0.010 * S], [0.066 * S, -0.024 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('warlock_neck_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), -0.008 * S);
    collarMesh.rotation.x = 0.10;
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const collarPinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14);
    const collarPin = makeMesh('collar_brooch_gem', collarPinGeo, matRune, false);
    collarPin.position.set(0.022 * S, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0.098 * S);
    collarPin.scale.set(0.9, 1.3, 0.5);
    trunk.upperTorsoHost.add(collarPin);
    collarPinGeo.dispose();

    const headMesh = markNamedPart(makeMesh('warlock_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: runeHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.024 * L.headH, 8, 6);
        const blushMesh = makeMesh(`cheek_mark_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.scale.set(1.5, 0.72, 0.42);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 29, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    const isHooded = headgearStyle === 'deep_hood' || headgearStyle === 'horned_cowl';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: !isHooded, underHelmet: isHooded
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (isHooded) {
        const hoodGeo = makeHoodShell(L.headH, {
            style: headgearStyle === 'deep_hood' ? 'mage_deep' : 'assassin_cowl',
            expand: 1.15, crownExpand: 1.19, sideExpand: 1.15, backExpand: 1.18,
            faceOpenHalfWDeg: headgearStyle === 'deep_hood' ? 54 : 50,
            browPeak: 0.036 * S, browOverhang: 0.034 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('warlock_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browGemPos = evalVinylHeadPoint(L.headH, 0, 44, 0.048 * S);
        const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.16);
        const browGem = makeMesh('hood_brow_rune', browGemGeo, matRune, false);
        browGem.position.set(browGemPos[0], L.headH * 0.46 + browGemPos[1], browGemPos[2] + 0.018 * S);
        browGem.scale.set(0.85, 1.35, 0.65);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        if (headgearStyle === 'horned_cowl') {
            for (const sgn of [-1, 1]) {
                const hBase = evalVinylHeadPoint(L.headH, sgn * 44, 46, 0.015 * S);
                const yOff = L.headH * 0.46;
                const hPts = [
                    [hBase[0], yOff + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.055 * S, yOff + hBase[1] + 0.052 * S, hBase[2] + 0.018 * S],
                    [hBase[0] + sgn * 0.095 * S, yOff + hBase[1] + 0.115 * S, hBase[2] - 0.025 * S],
                    [hBase[0] + sgn * 0.072 * S, yOff + hBase[1] + 0.175 * S + (sgn > 0 ? 0.014 * S : 0), hBase[2] - 0.055 * S]
                ];
                const hornGeo = makeTaperedTube(hPts, [0.026 * S, 0.021 * S, 0.014 * S, 0.005 * S], 14, 10);
                trunk.headPivot.add(makeMesh(`warlock_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matDarkIron));
                hornGeo.dispose();

                const ringGeo = new THREE.TorusGeometry(0.023 * S, 0.005 * S, 8, 12);
                const ringMesh = makeMesh(`horn_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matMetal, false);
                ringMesh.position.set(hPts[1][0], hPts[1][1], hPts[1][2]);
                ringMesh.rotation.set(0.4, sgn * 0.5, -sgn * 0.6);
                trunk.headPivot.add(ringMesh);
                ringGeo.dispose();
            }
        }
    } else {
        const crownBandGeo = makeLatheProfile([
            [0.195 * S, -0.014 * S], [0.214 * S, -0.014 * S], [0.222 * S, 0.018 * S],
            [0.205 * S, 0.022 * S], [0.195 * S, -0.014 * S]
        ], 24);
        const crownBand = markNamedPart(makeMesh('void_crown_band', crownBandGeo, matMetal));
        crownBand.position.set(0, L.headH * 0.72, 0);
        crownBand.rotation.x = -0.10;
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireAngles = [-0.72, -0.36, 0, 0.36, 0.72];
        for (const [idx, ang] of spireAngles.entries()) {
            const isCenter = idx === 2;
            const spireH = (isCenter ? 0.125 : idx === 1 || idx === 3 ? 0.088 : 0.064) * S;
            const spireW = (isCenter ? 0.026 : 0.018) * S;
            const sGeo = makeBeveledExtrude([
                [-spireW, 0], [spireW, 0], [spireW * 0.45, spireH * 0.6], [0, spireH], [-spireW * 0.45, spireH * 0.6]
            ], 0.010 * S, 0.002 * S, { axis: 'z' });
            const spire = makeMesh(`crown_spire_${idx + 1}`, sGeo, matMetal);
            spire.position.set(Math.sin(ang) * 0.212 * S, 0.012 * S, Math.cos(ang) * 0.212 * S);
            spire.rotation.y = ang;
            crownBand.add(spire);
            sGeo.dispose();
        }

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
        const crownGem = makeMesh('crown_void_crystal', crownGemGeo, matRune, false);
        crownGem.position.set(0, 0.062 * S, 0.222 * S);
        crownGem.scale.set(0.75, 1.4, 0.65);
        crownBand.add(crownGem);
        crownGemGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.026 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`warlock_sleeve_cuff_${side}`, cuffGeo, matTabard));
        cuffGeo.dispose();

        const wristRingGeo = makeLatheProfile([
            [0.048 * S, -0.012 * S], [0.062 * S, -0.010 * S], [0.064 * S, 0.010 * S],
            [0.048 * S, 0.012 * S], [0.048 * S, -0.012 * S]
        ], 14);
        const wristRing = makeMesh(`wrist_rune_band_${side}`, wristRingGeo, matMetal, false);
        wristRing.position.set(0, -L.lowerArmLen * 0.72, 0);
        arm.lowerAttachFrame.add(wristRing);
        wristRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const padGeo = makeCurvedPatch(0.105 * S, 0.115 * S, 0.018 * S, 2.4 / Math.max(0.05, 0.105 * S), 1.2 / Math.max(0.05, 0.115 * S), { oval: 0.78 });
            const padMesh = makeMesh(`cloth_shoulder_pad_${side}`, padGeo, matTabard);
            padMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            padMesh.position.set(sgn * (L.shoulderHalfW + 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.138 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.138 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matDarkIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(pW * 0.84, 0.016 * S, 0.125 * S, 0.005 * S, 2, 2.4);
            const pRim = makeMesh(`pauldron_trim_${side}`, pRimGeo, matMetal, false);
            pRim.position.set(sgn * (pW * 0.48), 0.004 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const crestGeo = makeBeveledExtrude([
                    [-0.018 * S, 0], [0.018 * S, 0], [0.008 * S, 0.088 * S], [-0.006 * S, 0.072 * S]
                ], 0.016 * S, 0.003 * S, { axis: 'z' });
                const crestMesh = makeMesh(`pauldron_crest_${side}`, crestGeo, matMetal);
                crestMesh.position.set(sgn * (pW * 0.36), 0.048 * S, 0);
                crestMesh.rotation.z = -sgn * 0.32;
                pPivot.add(crestMesh);
                crestGeo.dispose();

                const pGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), 0.15);
                const pGem = makeMesh(`pauldron_rune_${side}`, pGemGeo, matRune, false);
                pGem.position.set(sgn * (pW * 0.56), 0.036 * S, 0.028 * S);
                pGem.scale.set(0.85, 1.35, 0.65);
                pPivot.add(pGem);
                pGemGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.078 * S, 0.016 * S, 2.2 / Math.max(0.04, 0.076 * S), 1.4 / Math.max(0.04, 0.078 * S), { oval: 0.72 }), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matDarkIron);
        kneeMesh.position.set(0, -0.028 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.56)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.95, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_warlock_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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