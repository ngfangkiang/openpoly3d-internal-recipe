// Asset: skeleton_assassin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Undead Skeleton Assassin with Hybrid Soft-Rigging & Exposed Ribcage Soul Core
export const meta = {
    id: 'skeleton_assassin',
    name: 'Skeleton Assassin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'assassin', 'undead', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_shadow', options: ['crypt_shadow', 'crimson_reaper', 'frost_wraith'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.12, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'skull_bare', 'ranger_pointed'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Shadow', values: { colorway: 'crypt_shadow', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Crypt Scout', values: { colorway: 'crypt_shadow', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'skull_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Grand Reaper', values: { colorway: 'crimson_reaper', accentColor: '', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'ranger_pointed', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Wraith Night', values: { colorway: 'frost_wraith', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'assassin_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pointed Hood Stalker', values: { colorway: 'crimson_reaper', accentColor: '#FF3B6B', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'ranger_pointed', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cursed_shadow_dagger', 'crypt_throwing_knives', 'phantom_poison_vial', 'crypt_assassin_hood'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        mountPivotAtLocal, makeBonePivot, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_shadow', 'crimson_reaper', 'frost_wraith'], 'crypt_shadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.12, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'skull_bare', 'ranger_pointed'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_shadow: { cloak: '#2B3140', leather: '#3C2D26', bone: '#EAE0CC', boneDark: '#232029', metal: '#8F9AA8', brass: '#C99B4E', glow: '#39FF88', vial: '#6EE89A' },
        crimson_reaper: { cloak: '#6E2434', leather: '#2E2224', bone: '#E8DAC6', boneDark: '#261D22', metal: '#A6988E', brass: '#D4A24C', glow: '#FF3B6B', vial: '#FF6E8A' },
        frost_wraith: { cloak: '#25384C', leather: '#29303B', bone: '#DDE7EE', boneDark: '#1C2430', metal: '#A3B8CC', brass: '#B2C8DC', glow: '#00E5FF', vial: '#7AE8FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_shadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.23 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matBone = makeMat('mat_skel_bone', 'organic_skin', { color: pal.bone, roughness: 0.44, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.72 });
    const matBoneDark = makeMat('mat_skel_socket', 'secondary_trim', { color: pal.boneDark, roughness: 0.88, metalness: 0.02 });
    const matCloak = makeMat('mat_skel_cloak', 'cloth_accent', { color: pal.cloak, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_skel_leather', 'primary_surface', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_skel_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matBrass = makeMat('mat_skel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSole = makeMat('mat_skel_sole', 'stone_mineral', { color: '#24272F', roughness: 0.88, metalness: 0.03, microKind: 'rubber' });
    const matSoul = makeMat('mat_skel_soul', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matVialGlass = makeMat('mat_skel_vial', 'glass_clear', {
        color: pal.vial, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matCork = makeMat('mat_skel_cork', 'wood_natural', { color: '#8A6340', roughness: 0.78, metalness: 0.02, microKind: 'cork' });

    const crestDecalMat = makeCanvasDecal('decal_assassin_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1D202A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.16, cy + h * 0.04);
        ctx.lineTo(cx, cy + h * 0.28);
        ctx.lineTo(cx - w * 0.16, cy + h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - h * 0.16);
        ctx.lineTo(cx + w * 0.22, cy + h * 0.16);
        ctx.moveTo(cx + w * 0.22, cy - h * 0.16);
        ctx.lineTo(cx - w * 0.22, cy + h * 0.16);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_shadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skel_bone) matByName.mat_skel_bone.color.set(p.bone);
        if (matByName.mat_skel_socket) matByName.mat_skel_socket.color.set(p.boneDark);
        if (matByName.mat_skel_cloak) matByName.mat_skel_cloak.color.set(p.cloak);
        if (matByName.mat_skel_leather) matByName.mat_skel_leather.color.set(p.leather);
        if (matByName.mat_skel_metal) matByName.mat_skel_metal.color.set(p.metal);
        if (matByName.mat_skel_brass) matByName.mat_skel_brass.color.set(p.brass);
        if (matByName.mat_skel_vial) matByName.mat_skel_vial.color.set(p.vial);
        if (matByName.mat_skel_soul) {
            matByName.mat_skel_soul.color.set(g);
            setDayEmissive(matByName.mat_skel_soul, g, 0.35);
            setNightEmissive(matByName.mat_skel_soul, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.26 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.195 * S), 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.095 * S, 0.125 * S, 0.016 * S, 2.2 / (0.095 * S), 0.9 / (0.125 * S), { oval: 0.55 }), 0.10);
        const hipPlate = makeMesh(`hip_tasset_${side}`, hipPlateGeo, matLeather);
        hipPlate.position.set(sgn * (pelvisW * 0.48), 0.005 * S, 0.01 * S);
        hipPlate.rotation.set(0, sgn * Math.PI * 0.46, -sgn * 0.14);
        trunk.hipsPivot.add(hipPlate);
        hipPlateGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matBoneDark));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.015 * S, openFrontDeg: 62, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matCloak)));
    tunicGeo.dispose();

    const ribFracs = [0.46, 0.62, 0.78];
    for (let i = 0; i < ribFracs.length; i++) {
        const ry = L.torsoH * ribFracs[i];
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (-0.54 + (k / 6) * 1.08);
            pts.push(torsoSpec.evalSurfaceAt(ry + Math.cos(ang * 2.2) * 0.008 * S, ang, 0.009 * S));
        }
        const ribGeo = makeTaperedTube(pts, [0.009 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const ribMesh = makeMesh(`rib_arch_${i + 1}`, ribGeo, matBone);
        ribMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(ribMesh);
        ribGeo.dispose();
    }

    const sternBot = torsoSpec.evalSurfaceAt(L.torsoH * 0.42, 0, 0.010 * S);
    const sternTop = torsoSpec.evalSurfaceAt(L.torsoH * 0.84, 0, 0.010 * S);
    const sternGeo = makeTaperedTube([sternBot, [0, (sternBot[1] + sternTop[1]) * 0.5, Math.max(sternBot[2], sternTop[2]) + 0.006 * S], sternTop], [0.011 * S, 0.018 * S, 0.020 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const sternumMesh = makeMesh('sternum_bone', sternGeo, matBone);
    sternumMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(sternumMesh);
    sternGeo.dispose();

    const coreAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.64, 0, 0.016 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    });
    const coreCrystalGeo = makeLatheProfile([[0, -0.028 * S], [0.018 * S, 0], [0, 0.028 * S]], 6);
    corePivot.add(markNamedPart(makeMesh('soul_core_crystal', coreCrystalGeo, matSoul, false)));
    coreCrystalGeo.dispose();

    const coreRingGeo = makeLatheProfile([[0.018 * S, -0.008 * S], [0.025 * S, 0], [0.018 * S, 0.008 * S], [0.014 * S, 0.004 * S], [0.014 * S, -0.004 * S], [0.018 * S, -0.008 * S]], 10);
    const coreRing = makeMesh('soul_core_bezel', coreRingGeo, matBrass);
    coreRing.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] - 0.004 * S);
    coreRing.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(coreRing);
    coreRingGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 1.38, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.058 * S, 0.072 * S, 0.044 * S, 0.012 * S, 2, 2.3);
    const beltPouch = makeMesh('belt_pouch_mesh', pouchGeo, matLeather);
    beltPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    beltPouch.rotation.y = 1.38;
    trunk.torsoPivot.add(beltPouch);
    pouchGeo.dispose();

    const vialPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, -1.25, 0.018 * S);
    const vialGroup = new THREE.Group();
    vialGroup.name = 'poison_vial_assembly';
    vialGroup.position.set(vialPos[0], vialPos[1], vialPos[2]);
    vialGroup.rotation.set(0.12, -1.25, 0.16);
    const rVial = 0.020 * S;
    const vialGlassGeo = makeLatheProfile([[0, -0.036 * S], [rVial, -0.026 * S], [rVial, 0.008 * S], [rVial * 0.55, 0.024 * S], [rVial * 0.65, 0.032 * S], [0, 0.032 * S]], 10);
    vialGroup.add(makeMesh('poison_vial_glass', vialGlassGeo, matVialGlass, false));
    vialGlassGeo.dispose();
    const vialLiqGeo = makeLatheProfile([[0, -0.030 * S], [rVial * 0.78, -0.022 * S], [rVial * 0.78, 0.004 * S], [0, 0.004 * S]], 10);
    vialGroup.add(makeMesh('poison_vial_liquid', vialLiqGeo, matSoul, false));
    vialLiqGeo.dispose();
    const corkGeo = makeLatheProfile([[0, 0.026 * S], [rVial * 0.48, 0.026 * S], [rVial * 0.54, 0.042 * S], [0, 0.042 * S]], 8);
    vialGroup.add(makeMesh('poison_vial_cork', corkGeo, matCork));
    corkGeo.dispose();
    trunk.torsoPivot.add(vialGroup);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const u = 0.24 + k * 0.20;
        const ky = L.torsoH * (0.82 - u * 0.46);
        const kAng = 0.62 - u * 1.15;
        const kp = torsoSpec.evalOuterSurfaceAt(ky, kAng, 0.018 * S);
        const kunaiGeo = makeLatheProfile([[0, -0.034 * S], [0.008 * S, -0.022 * S], [0.007 * S, 0.018 * S], [0.013 * S, 0.028 * S], [0, 0.034 * S]], 6);
        const kunai = makeMesh(`throwing_knife_${k + 1}`, kunaiGeo, matMetal);
        kunai.position.set(kp[0], kp[1], kp[2]);
        kunai.rotation.set(0.15, kAng, -0.62 + (rand() - 0.5) * 0.08);
        trunk.torsoPivot.add(kunai);
        kunaiGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.006 * S);
    const backPlateGeo = makeRoundedBox(0.135 * S, 0.145 * S, 0.026 * S, 0.010 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('back_harness_plate', backPlateGeo, matLeather));
    backPlate.position.set(backPlatePos[0], trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('decal_back_crest', backPlate, crestDecalMat, [0.095 * S, 0.095 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (let s = 0; s < 3; s++) {
        const sy = L.torsoH * (0.26 + s * 0.11);
        const sp = torsoSpec.evalOuterSurfaceAt(sy, Math.PI, 0.005 * S);
        const studGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.4);
        const stud = makeMesh(`spine_vertebra_${s + 1}`, studGeo, matBone);
        stud.position.set(sp[0], trunk.toUpperTorsoY(sp[1]), sp[2] - 0.006 * S);
        trunk.upperTorsoHost.add(stud);
        studGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sheathGroup = new THREE.Group();
        sheathGroup.name = `back_scabbard_${side}`;
        sheathGroup.position.set(sgn * 0.012 * S, trunk.toUpperTorsoY(L.torsoH * 0.62), backPlatePos[2] - 0.028 * S - (side === 'l' ? 0.0 : 0.014 * S));
        sheathGroup.rotation.set(0.06, 0, sgn * 0.62);
        const scabbardGeo = makeRoundedBox(0.036 * S, 0.30 * S, 0.020 * S, 0.007 * S, 2, 2.3, 0.78);
        sheathGroup.add(makeMesh(`scabbard_body_${side}`, scabbardGeo, matLeather));
        scabbardGeo.dispose();
        const chapeGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const chape = makeMesh(`scabbard_chape_${side}`, chapeGeo, matBrass);
        chape.position.set(0, -0.135 * S, 0);
        sheathGroup.add(chape);
        chapeGeo.dispose();
        const hiltGeo = makeLatheProfile([[0, 0.145 * S], [0.012 * S, 0.150 * S], [0.010 * S, 0.225 * S], [0.016 * S, 0.242 * S], [0, 0.250 * S]], 8);
        sheathGroup.add(makeMesh(`scabbard_hilt_${side}`, hiltGeo, matMetal));
        hiltGeo.dispose();
        const guardGeo = makeRoundedBox(0.064 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.5);
        const guard = makeMesh(`scabbard_guard_${side}`, guardGeo, matBrass);
        guard.position.set(0, 0.152 * S, 0);
        sheathGroup.add(guard);
        guardGeo.dispose();
        trunk.upperTorsoHost.add(sheathGroup);
    }

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.045 * S, -(hipSlice.rz + 0.028 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 42], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.24, curveZ: -0.06 * S, wrapCurvX: 1.25, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('assassin_coattail', coattailGeo, matCloak, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: coattailPivot
    });
    coattailGeo.dispose();
    coattailRig.bones.forEach((b, idx) => {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 38], y: [-18, 18], z: [-18, 18] } });
        if (idx === 0) markNamedPart(b);
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.115 * S, 10), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let v = 0; v < 3; v++) {
        const ringGeo = makeLatheProfile([[0, -0.008 * S], [0.064 * S, -0.006 * S], [0.068 * S, 0], [0.064 * S, 0.006 * S], [0, 0.008 * S]], 10);
        const ring = makeMesh(`neck_vertebra_${v + 1}`, ringGeo, matBone);
        ring.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S + v * 0.028 * S), 0);
        trunk.upperTorsoHost.add(ring);
        ringGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const sockGeo = makeRoundedBox(rEye * 2.55, rEye * 2.25, rEye * 1.15, rEye * 0.55, 2, 2.3);
        const sockMesh = makeMesh(`skull_socket_${sideTag}`, sockGeo, matBoneDark, false);
        snapToSurface(sockMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.44 });
        sockGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${sideTag}`, {
            radius: rEye, irisColor: glowHex, scleraColor: '#171922', pupilShape: 'slit',
            highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.16 });

        const cheekPt = evalVinylHeadPoint(L.headH, sgn * 36, -18, 0.003 * S);
        const cheekGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.032 * S, 0.011 * S, 2, 2.3);
        const cheekMesh = makeMesh(`skull_cheekbone_${sideTag}`, cheekGeo, matBone);
        cheekMesh.position.set(cheekPt[0], L.headH * 0.46 + cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0.08, sgn * 0.52, -sgn * 0.18);
        trunk.headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    const nasalPt = evalVinylHeadPoint(L.headH, 0, -14, -0.002 * S);
    const nasalGeo = makeLatheProfile([[0, -0.018 * S], [0.014 * S, -0.012 * S], [0.008 * S, 0.014 * S], [0, 0.020 * S]], 6);
    const nasalMesh = makeMesh('skull_nasal_cavity', nasalGeo, matBoneDark, false);
    nasalMesh.position.set(nasalPt[0], L.headH * 0.46 + nasalPt[1], nasalPt[2]);
    nasalMesh.scale.set(1.0, 1.0, 0.55);
    trunk.headPivot.add(nasalMesh);
    nasalGeo.dispose();

    for (let t = -2; t <= 2; t++) {
        const toothPt = evalVinylHeadPoint(L.headH, t * 7.5, -31, 0.004 * S);
        const toothGeo = makeRoundedBox(0.015 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.2);
        const tooth = makeMesh(`skull_tooth_${t + 3}`, toothGeo, matBone, false);
        tooth.position.set(toothPt[0], L.headH * 0.46 + toothPt[1], toothPt[2]);
        tooth.rotation.y = (t * 7.5 * Math.PI) / 180;
        trunk.headPivot.add(tooth);
        toothGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone, lip: matBoneDark, oralCavity: matBoneDark, teeth: matBone }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'assassin_cowl' || headgearStyle === 'ranger_pointed') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: headgearStyle, expand: 1.09, faceOpenHalfWDeg: headgearStyle === 'assassin_cowl' ? 54 : 58,
            browOverhang: headgearStyle === 'assassin_cowl' ? 0.042 * S : 0.052 * S,
            tailLength: headgearStyle === 'assassin_cowl' ? 0.16 * S : 0.24 * S,
            neckDrapeDrop: 0.055 * S
        });
        const hoodMesh = markNamedPart(makeMesh('assassin_hood', hoodGeo, matCloak));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, 34, 0.036 * S);
        const hoodBroochGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
        const hoodBrooch = makeMesh('hood_brow_clasp', hoodBroochGeo, matBrass);
        hoodBrooch.position.set(claspPt[0], L.headH * 0.46 + claspPt[1], claspPt[2]);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();
    } else {
        const circletPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -110 + (i / 12) * 220;
            const pt = evalVinylHeadPoint(L.headH, az, 30 + Math.sin((az * Math.PI) / 180) * 5, 0.012 * S);
            circletPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const circletGeo = makeTaperedTube(circletPts, 0.012 * S, 16, 6, { profile: 'strap', normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('skull_iron_circlet', circletGeo, matMetal)));
        circletGeo.dispose();

        const crownPt = evalVinylHeadPoint(L.headH, 16, 48, 0.006 * S);
        const crackGeo = makeRoundedBox(0.014 * S, 0.055 * S, 0.010 * S, 0.003 * S, 1, 2.0);
        const crack = makeMesh('skull_temple_crack', crackGeo, matBoneDark, false);
        crack.position.set(crownPt[0], L.headH * 0.46 + crownPt[1], crownPt[2]);
        crack.rotation.set(-0.35, 0.25, 0.32);
        trunk.headPivot.add(crack);
        crackGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.050 * S, rJoint: 0.042 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.05, yEndFrac: 0.62, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matCloak));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bladeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.115 * S, 0.026 * S, 0.005 * S, 2, 2.4), 0.12);
        const bladeHousing = makeMesh(`wrist_blade_housing_${side}`, bladeHousingGeo, matMetal);
        bladeHousing.position.set(sgn * 0.048 * S, -L.lowerArmLen * 0.56, 0.010 * S);
        arm.lowerAttachFrame.add(bladeHousing);
        bladeHousingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.14);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.82, 0.095 * S, 0.016 * S, 2.6 / Math.max(0.05, pW * 0.82), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.65 }), 0.12);
                const subMesh = makeMesh(`pauldron_tier_${side}`, subGeo, matBrass);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.50), -0.022 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    let legRRef = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        if (side === 'r') legRRef = leg;
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-48, 48], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.072 * S, 0.078 * S, 0.016 * S, 2.6 / (0.072 * S), 1.4 / (0.078 * S), { oval: 0.68 }), 0.12);
        const kneeGuard = makeMesh(`knee_guard_${side}`, kneeGeo, matBone);
        kneeGuard.position.set(0, -0.018 * S, 0.050 * S);
        leg.lowerAttachFrame.add(kneeGuard);
        kneeGeo.dispose();

        if (side === 'r') {
            const strapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_holster_strap_r', strapGeo, matBrass));
            strapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSole, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloak, { scale: S, side: 'l', tasselMat: matBrass });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('quiver_slot', trunk.upperTorsoHost, [0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.58], [0, Math.PI, 0.35], {
        accepts: ['ammo_quiver']
    });
    if (legRRef) {
        addSocket('thigh_holster_r', legRRef.upperAttachFrame, [-0.078 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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