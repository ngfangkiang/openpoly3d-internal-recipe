// Asset: astral_astromancer_mage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Astral Astromancer Mage with Floating Astrolabe Halo, Layered Celestial Robes & Hybrid Rig

export const meta = {
    id: 'astral_astromancer_mage',
    name: 'Astral Astromancer Mage with Floating Halo',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'floating_halo_vfx'],
    sceneTags: ['character', 'mage', 'astromancer', 'astral', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_indigo', options: ['celestial_indigo', 'solar_eclipse', 'nebula_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'astromancer_hat', options: ['astromancer_hat', 'astral_hood', 'circlet_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Celestial Astromancer',
            values: { colorway: 'celestial_indigo', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'astromancer_hat', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Starlight Apprentice',
            values: { colorway: 'celestial_indigo', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'circlet_only', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Arch-Astromancer',
            values: { colorway: 'solar_eclipse', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'astromancer_hat', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nebula Eclipse',
            values: { colorway: 'nebula_rose', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 3, headgearStyle: 'astral_hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hooded Stargazer',
            values: { colorway: 'solar_eclipse', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'astral_hood', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['astral_orrery_staff', 'celestial_grimoire_tome', 'starlight_familiar_owl', 'observatory_arcane_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead,
        makeHoodShell, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_indigo', 'solar_eclipse', 'nebula_rose'], 'celestial_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['astromancer_hat', 'astral_hood', 'circlet_only'], 'astromancer_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        celestial_indigo: {
            robe: '#273059', innerRobe: '#1B203B', trim: '#4A3628', cream: '#EDE5D5',
            brass: '#D8A84E', skin: '#F5C9AC', blush: '#FF8A80', hair: '#343B54', star: '#38E8FF'
        },
        solar_eclipse: {
            robe: '#2B2238', innerRobe: '#1A1824', trim: '#3D2E22', cream: '#EFE7D8',
            brass: '#E3B448', skin: '#F2C2A2', blush: '#FF8A80', hair: '#282936', star: '#FFAE34'
        },
        nebula_rose: {
            robe: '#4A2B5E', innerRobe: '#261836', trim: '#3E2A38', cream: '#F3E8E2',
            brass: '#DFA46E', skin: '#F6CEB4', blush: '#FF8A80', hair: '#32243B', star: '#FF4D94'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.celestial_indigo;
    const starHex = resolveHex(accentColor, pal.star);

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
        soleH: 0.044 * S,
        rHaloInner: 0.27 * S,
        rHaloMid: 0.34 * S,
        rHaloOuter: 0.41 * S,
        haloZ: -(0.204 * S + 0.13 * S)
    });

    const matSkin = makeMat('mat_astro_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_astro_blush', 'organic_skin', { color: pal.blush, roughness: 0.50, metalness: 0.0 });
    const matRobe = makeMat('mat_astro_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matInnerRobe = makeMat('mat_astro_inner_robe', 'cloth_accent', { color: pal.innerRobe, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_astro_cream', 'cloth_accent', { color: pal.cream, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_astro_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_astro_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_astro_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matStarCore = makeMat('mat_astro_star_core', 'emissive_core', {
        color: starHex, roughness: 0.12, metalness: 0.14,
        emissive: starHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: starHex, dayEmissiveIntensity: 0.35,
        nightEmissive: starHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_astro_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matRobeBack = makeMat('mat_astro_robe_hem', 'cloth_accent', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });

    registerMaterialEffect(matStarCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const decalStarChart = makeCanvasDecal('mat_astro_chart_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#181E38';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.25, cy + Math.sin(a) * r * 0.25);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = starHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? r * 0.36 : r * 0.14;
            const a = (i / 8) * Math.PI * 2 - Math.PI * 0.5;
            if (i === 0) ctx.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            else ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.35, metalness: 0.25, nightEmissive: starHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    const decalScroll = makeCanvasDecal('mat_astro_scroll_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EFE5CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9C7338';
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.strokeStyle = '#2B3560';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3A4678';
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ASTRAL', w * 0.5, h * 0.72, w * 0.78);
        ctx.fillText('CODEX', w * 0.5, h * 0.86, w * 0.78);
    }, { size: 256, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_indigo;
        const sHex = rHex(applied.accentColor, p.star);
        if (matByName.mat_astro_robe) matByName.mat_astro_robe.color.set(p.robe);
        if (matByName.mat_astro_robe_hem) matByName.mat_astro_robe_hem.color.set(p.robe);
        if (matByName.mat_astro_inner_robe) matByName.mat_astro_inner_robe.color.set(p.innerRobe);
        if (matByName.mat_astro_cream) matByName.mat_astro_cream.color.set(p.cream);
        if (matByName.mat_astro_leather) matByName.mat_astro_leather.color.set(p.trim);
        if (matByName.mat_astro_brass) matByName.mat_astro_brass.color.set(p.brass);
        if (matByName.mat_astro_hair) matByName.mat_astro_hair.color.set(p.hair);
        if (matByName.mat_astro_star_core) {
            matByName.mat_astro_star_core.color.set(sHex);
            setDayEmissive(matByName.mat_astro_star_core, sHex, 0.35);
            setNightEmissive(matByName.mat_astro_star_core, sHex, 1.45);
        }
        if (matByName.mat_astro_chart_decal) {
            setNightEmissive(matByName.mat_astro_chart_decal, sHex, 0.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const rLegTop = 0.068 * S;
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + rLegTop * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matInnerRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matInnerRobe));
    trunk.torsoPivot.add(torsoMesh);

    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('astro_surcoat_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.66, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.014 * S
    });
    const mantleMesh = markNamedPart(makeMesh('astro_shoulder_mantle', mantleGeo, matBrass));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('astro_waist_obi', beltGeo, matLeather));
    beltGeo.dispose();

    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0, 0.008 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const broochBezelGeo = makeLatheProfile([
        [0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0], [0.042 * S, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const broochBezel = makeMesh('chest_astrolabe_bezel', broochBezelGeo, matBrass);
    broochBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(broochBezel);
    broochBezelGeo.dispose();

    const chestGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const chestGem = markNamedPart(makeMesh('chest_astral_crystal', chestGemGeo, matStarCore, false));
    chestGem.position.set(0, 0, 0.010 * S);
    chestGem.scale.set(0.88, 1.15, 0.55);
    corePivot.add(chestGem);
    chestGemGeo.dispose();

    const backMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, Math.PI, 0.006 * S);
    const backDiscGeo = makeLatheProfile([
        [0, -0.010 * S], [0.068 * S, -0.010 * S], [0.072 * S, 0], [0.066 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const backDisc = makeMesh('back_zodiac_medallion', backDiscGeo, matBrass);
    backDisc.rotation.x = -Math.PI * 0.5;
    backDisc.position.set(backMedPos[0], trunk.toUpperTorsoY(backMedPos[1]), backMedPos[2]);
    trunk.upperTorsoHost.add(backDisc);
    backDiscGeo.dispose();
    mountSurfaceDecal('back_zodiac_chart_decal', backDisc, decalStarChart, [0.112 * S, 0.112 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: backDisc
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.92, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('astral_constellation_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const compassPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, 0.42, 0.014 * S);
    const compassGeo = makeLatheProfile([
        [0, -0.008 * S], [0.032 * S, -0.008 * S], [0.034 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const compassMesh = makeMesh('chest_star_compass', compassGeo, matBrass);
    compassMesh.rotation.set(Math.PI * 0.5, 0.35, 0);
    compassMesh.position.set(compassPos[0], compassPos[1], compassPos[2]);
    trunk.torsoPivot.add(compassMesh);
    compassGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('astro_belt_buckle', makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5), matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const buckleGem = makeMesh('astro_buckle_gem', buckleGemGeo, matStarCore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.52, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.125 * S, 0.092 * S, 0.012 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_grimoire_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] - 0.03 * S, pouchPos[2]);
    pouchMesh.rotation.z = -0.14;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();
    mountSurfaceDecal('grimoire_cover_decal', pouchMesh, decalScroll, [0.068 * S, 0.094 * S], {
        face: '+x', surfaceOffset: 0.004 * S, parent: pouchMesh
    });

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.07 * S, -Math.PI * 0.52, 0.012 * S);
    const vialBodyGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.006 * S], [0.028 * S, 0.032 * S], [0.014 * S, 0.068 * S], [0.016 * S, 0.088 * S], [0, 0.092 * S]
    ], 12);
    const vialMesh = makeMesh('hip_starlight_vial_r', vialBodyGeo, matGlass);
    vialMesh.position.set(vialPos[0] - 0.016 * S, vialPos[1] - 0.055 * S, vialPos[2]);
    vialMesh.rotation.z = 0.12;
    trunk.hipsPivot.add(vialMesh);
    vialBodyGeo.dispose();
    const vialCoreGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const vialCore = makeMesh('hip_starlight_vial_core', vialCoreGeo, matStarCore, false);
    vialCore.position.set(0, 0.030 * S, 0);
    vialMesh.add(vialCore);
    vialCoreGeo.dispose();

    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-16, 16] }
    });
    const robeHemGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.48 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.28,
        curveZ: -0.055 * S, slopeZ: -0.06 * S, wrapCurvX: 1.35, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('astro_robe_coattail', robeHemGeo, matRobeBack, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot, ignoreGroundAlign: true
    });
    robeHemRig.mesh.receiveShadow = false;
    robeHemGeo.dispose();
    for (let i = 0; i < robeHemRig.bones.length; i++) {
        registerJoint(robeHemRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-14, 34], y: [-16, 16], z: [-16, 16] }
        });
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.072 * S, 0.016 * S], [0.092 * S, 0.056 * S],
        [0.082 * S, 0.062 * S], [0.062 * S, 0.022 * S], [0, 0.018 * S]
    ], 18);
    const collarMesh = makeMesh('astro_high_collar', collarGeo, matCream);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headGeo = makeVinylHead(L.headH, 20);
    const headMesh = markNamedPart(makeMesh('char_head', headGeo, matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: starHex, pupilShape: 'round', highlightStyle: 'star',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'circlet_only',
        underHelmet: headgearStyle !== 'circlet_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const makeStarPoints2D = (rOuter, rInner) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? rOuter : rInner;
            const a = (i / 8) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    if (headgearStyle === 'astromancer_hat') {
        const hatOffset = makeOffsetGroup(trunk.headPivot, 'astromancer_hat_offset', {
            rot: [-0.10, 0, -0.08],
            pos: [0, L.headH * 0.80, -0.015 * S]
        });
        const brimGeo = makeLatheProfile([
            [0, -0.012 * S], [0.14 * S, -0.008 * S], [0.28 * S, -0.024 * S], [0.35 * S, -0.012 * S],
            [0.34 * S, 0.006 * S], [0.22 * S, 0.018 * S], [0.15 * S, 0.036 * S], [0, 0.038 * S]
        ], 24);
        const brimMesh = markNamedPart(makeMesh('astro_hat_brim', brimGeo, matRobe));
        hatOffset.add(brimMesh);
        brimGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, 0.026 * S], [0.168 * S, 0.026 * S], [0.158 * S, 0.072 * S], [0, 0.072 * S]
        ], 20);
        const bandMesh = makeMesh('astro_hat_band', bandGeo, matBrass);
        hatOffset.add(bandMesh);
        bandGeo.dispose();

        const coneGeo = makeTaperedTube([
            [0, 0.04 * S, 0],
            [0.01 * S, 0.16 * S, -0.02 * S],
            [0.04 * S, 0.29 * S, -0.08 * S],
            [0.09 * S, 0.37 * S, -0.17 * S],
            [0.12 * S, 0.33 * S, -0.24 * S]
        ], [0.155 * S, 0.120 * S, 0.076 * S, 0.034 * S, 0.008 * S], 18, 14, { capEnds: true });
        const coneMesh = markNamedPart(makeMesh('astro_hat_spire', coneGeo, matRobe));
        hatOffset.add(coneMesh);
        coneGeo.dispose();

        const hatStarGeo = makeBeveledExtrude(makeStarPoints2D(0.038 * S, 0.014 * S), 0.012 * S, 0.003 * S, { axis: 'z' });
        const hatStar = makeMesh('astro_hat_emblem', hatStarGeo, matStarCore, false);
        hatStar.position.set(0, 0.068 * S, 0.162 * S);
        hatOffset.add(hatStar);
        hatStarGeo.dispose();

        const tipCharmGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const tipCharm = makeMesh('astro_hat_tip_charm', tipCharmGeo, matBrass);
        tipCharm.position.set(0.12 * S, 0.305 * S, -0.245 * S);
        hatOffset.add(tipCharm);
        tipCharmGeo.dispose();
    } else if (headgearStyle === 'astral_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.12, wallThick: 0.016 * S,
            browOverhang: 0.042 * S, tailLength: 0.18 * S, foldAmp: 0.008 * S
        });
        const hoodMesh = markNamedPart(makeMesh('astral_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 38, 0.024 * S);
        const browStarGeo = makeBeveledExtrude(makeStarPoints2D(0.028 * S, 0.011 * S), 0.010 * S, 0.002 * S, { axis: 'z' });
        const browStar = makeMesh('hood_brow_star', browStarGeo, matBrass);
        browStar.position.set(browPt[0], L.headH * 0.46 + browPt[1], browPt[2]);
        trunk.headPivot.add(browStar);
        browStarGeo.dispose();
    } else {
        const circletPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -115 + (i / 12) * 230;
            const p = evalVinylHeadPoint(L.headH, az, 30, 0.010 * S);
            circletPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.011 * S, 20, 8, { profile: 'strap', aspect: 1.4, capEnds: true });
        trunk.headPivot.add(markNamedPart(makeMesh('astral_diadem_circlet', circletGeo, matBrass)));
        circletGeo.dispose();

        const gemPt = evalVinylHeadPoint(L.headH, 0, 34, 0.018 * S);
        const diademStarGeo = makeBeveledExtrude(makeStarPoints2D(0.032 * S, 0.012 * S), 0.012 * S, 0.002 * S, { axis: 'z' });
        const diademStar = makeMesh('diadem_center_star', diademStarGeo, matStarCore, false);
        diademStar.position.set(gemPt[0], L.headH * 0.46 + gemPt[1], gemPt[2]);
        trunk.headPivot.add(diademStar);
        diademStarGeo.dispose();
    }

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.torsoH + L.headH * 0.44), L.haloZ
    ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0.015 * S, bobHz: 0.8 }
    });

    const markFloat = (m) => { m.userData.allowFloat = true; return m; };

    const innerRingGeo = new THREE.TorusGeometry(L.rHaloInner, 0.011 * S, 10, 36);
    haloPivot.add(markFloat(markNamedPart(makeMesh('halo_inner_brass_ring', innerRingGeo, matBrass, false))));
    innerRingGeo.dispose();

    const innerGlowGeo = new THREE.TorusGeometry(L.rHaloInner - 0.020 * S, 0.0055 * S, 8, 32);
    haloPivot.add(markFloat(makeMesh('halo_inner_starlight_ring', innerGlowGeo, matStarCore, false)));
    innerGlowGeo.dispose();

    const cardinalStarGeo = makeBeveledExtrude(makeStarPoints2D(0.032 * S, 0.012 * S), 0.010 * S, 0.002 * S, { axis: 'z' });
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const sp = markFloat(makeMesh(`halo_cardinal_star_${i + 1}`, cardinalStarGeo, i % 2 === 0 ? matStarCore : matBrass, false));
        sp.position.set(Math.cos(ang) * L.rHaloInner, Math.sin(ang) * L.rHaloInner, 0);
        sp.rotation.z = ang;
        haloPivot.add(sp);
    }
    cardinalStarGeo.dispose();

    if (pauldronsTier >= 2) {
        const midRingGeo = new THREE.TorusGeometry(L.rHaloMid, 0.0085 * S, 10, 40);
        const midRing = markFloat(markNamedPart(makeMesh('halo_mid_astrolabe_ring', midRingGeo, matBrass, false)));
        midRing.rotation.set(0.24, -0.18, 0);
        haloPivot.add(midRing);
        midRingGeo.dispose();

        const crescentPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -Math.PI * 0.68 + (i / 10) * Math.PI * 1.36;
            crescentPts.push([Math.cos(a) * 0.052 * S, Math.sin(a) * 0.052 * S, 0]);
        }
        const crescentGeo = makeTaperedTube(crescentPts, [0.003 * S, 0.011 * S, 0.016 * S, 0.011 * S, 0.003 * S], 16, 8, { capEnds: true });
        const crescentMesh = markFloat(makeMesh('halo_zenith_crescent', crescentGeo, matBrass, false));
        crescentMesh.position.set(0, L.rHaloMid + 0.032 * S, 0);
        crescentMesh.rotation.z = Math.PI * 0.5;
        haloPivot.add(crescentMesh);
        crescentGeo.dispose();

        const rMote = 0.018 * S;
        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(rMote, 0));
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const mote = markFloat(makeMesh(`halo_star_mote_${i + 1}`, moteGeo, matStarCore, false));
            mote.position.set(Math.cos(ang) * (L.rHaloMid + 0.035 * S), Math.sin(ang) * (L.rHaloMid + 0.035 * S), (i % 2 === 0 ? 1 : -1) * 0.025 * S);
            haloPivot.add(mote);
        }
        moteGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const outerRingGeo = new THREE.TorusGeometry(L.rHaloOuter, 0.007 * S, 8, 44);
        const outerRing = markFloat(markNamedPart(makeMesh('halo_outer_zodiac_ring', outerRingGeo, matBrass, false)));
        outerRing.rotation.set(-0.20, 0.22, 0);
        haloPivot.add(outerRing);
        outerRingGeo.dispose();

        const tickGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const tick = markFloat(makeMesh(`halo_zodiac_tick_${i + 1}`, tickGeo, i % 2 === 0 ? matBrass : matStarCore, false));
            tick.position.set(Math.cos(ang) * L.rHaloOuter, Math.sin(ang) * L.rHaloOuter, 0);
            tick.rotation.z = ang + Math.PI * 0.5;
            outerRing.add(tick);
        }
        tickGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matInnerRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bellCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.030 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_sleeve_cuff_${side}`, bellCuffGeo, matRobe));
        bellCuffGeo.dispose();

        const trimCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.72, yEndFrac: 0.95,
            clearance: 0.020 * S, flareTop: 0.022 * S, flareBot: 0.032 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`mage_cuff_trim_${side}`, trimCuffGeo, matBrass));
        trimCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`astro_pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude(makeStarPoints2D(0.032 * S, 0.013 * S), 0.012 * S, 0.002 * S, { axis: 'z' });
                const finMesh = makeMesh(`pauldron_star_crest_${side}`, finGeo, matStarCore, false);
                finMesh.position.set(sgn * (pW * 0.54), 0.044 * S, 0);
                finMesh.rotation.y = sgn * Math.PI * 0.5;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matInnerRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: rLegTop, rJoint: 0.055 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const tightenedLegUpper = { ...leg.jointSpecs.upper, limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, tightenedLegUpper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matInnerRobe, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.045 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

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