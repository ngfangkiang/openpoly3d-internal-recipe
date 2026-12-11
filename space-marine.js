// Asset: space_marine | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Power-Armored Space Marine (vinyl_chibi · biped_humanoid · hybrid_skinned)
// Features: 3 headgear modes, tiered articulated pauldrons, dorsal fusion pack + thrusters, chest reactor core_pivot

export const meta = {
    id: 'space_marine',
    name: 'Space Marine',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_thrusters'],
    sceneTags: ['character', 'scifi', 'space', 'marine', 'trooper', 'power_armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'crimson_assault', 'orbital_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'eva_helm', options: ['eva_helm', 'combat_open', 'comms_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Vanguard', values: { colorway: 'cobalt_vanguard', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'eva_helm', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Marine', values: { colorway: 'orbital_stealth', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'comms_visor', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Juggernaut', values: { colorway: 'crimson_assault', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'eva_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Orbital Night Ops', values: { colorway: 'orbital_stealth', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'combat_open', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Squad Sergeant', values: { colorway: 'crimson_assault', accentColor: '#FF3B6B', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'combat_open', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_pulse_rifle', 'orbital_jump_pack', 'tactical_ammo_crate', 'scifi_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'crimson_assault', 'orbital_stealth'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['eva_helm', 'combat_open', 'comms_visor'], 'eva_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        cobalt_vanguard: {
            armor: '#2F6FD6', undersuit: '#2E333B', trim: '#D4A24C', steel: '#B8C4D0',
            visor: '#8FD3F4', leather: '#5A3A22', skin: '#F4C6A8', hair: '#262A34', core: '#00E5FF'
        },
        crimson_assault: {
            armor: '#C93B4B', undersuit: '#282C34', trim: '#E0B054', steel: '#A8B5C4',
            visor: '#FFD166', leather: '#4E311D', skin: '#F2C1A0', hair: '#3B2820', core: '#FF9E2C'
        },
        orbital_stealth: {
            armor: '#444E5E', undersuit: '#1F242D', trim: '#8E99A8', steel: '#7B8796',
            visor: '#5EEAD4', leather: '#3B322C', skin: '#E8BCA0', hair: '#232732', core: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S, buildWidth, pauldronsTier,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.45 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.21 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.048 * S,
        packW: 0.27 * S * (0.92 + buildWidth * 0.08), packH: 0.30 * S, packD: 0.13 * S
    });

    const matArmor = makeMat('mat_marine_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.22,
        hdrMetalness: 0.48, hdrClearcoat: 0.42, microKind: 'panel_lines'
    });
    const matUndersuit = makeMat('mat_marine_undersuit', 'cloth_accent', {
        color: pal.undersuit, roughness: 0.84, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_marine_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSteel = makeMat('mat_marine_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLeather = makeMat('mat_marine_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matVisor = makeMat('mat_marine_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.38,
        hdrMetalness: 0.72, hdrClearcoat: 0.85,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.45 : 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matSkin = makeMat('mat_marine_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_marine_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_marine_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.01 });
    const matCore = makeMat('mat_marine_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.4, pulseAmpRange: [0.85, 1.15] });

    const decalEmblem = makeCanvasDecal('mat_marine_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2430';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.62, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.44);
        ctx.lineTo(w * 0.38, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V-01', w * 0.5, h * 0.68, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_marine_armor) matByName.mat_marine_armor.color.set(p.armor);
        if (matByName.mat_marine_undersuit) matByName.mat_marine_undersuit.color.set(p.undersuit);
        if (matByName.mat_marine_trim) matByName.mat_marine_trim.color.set(p.trim);
        if (matByName.mat_marine_steel) matByName.mat_marine_steel.color.set(p.steel);
        if (matByName.mat_marine_leather) matByName.mat_marine_leather.color.set(p.leather);
        if (matByName.mat_marine_visor) {
            matByName.mat_marine_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_marine_visor, c, 0.12);
            setNightEmissive(matByName.mat_marine_visor, c, 0.45);
        }
        if (matByName.mat_marine_core) {
            matByName.mat_marine_core.color.set(c);
            setDayEmissive(matByName.mat_marine_core, c, 0.45);
            setNightEmissive(matByName.mat_marine_core, c, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUndersuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codpiece = makeMesh('pelvis_codpiece', makeRoundedBox(0.11 * S, 0.12 * S, 0.065 * S, 0.018 * S, 2, 2.3, 1.15), matArmor);
    codpiece.position.set(0, 0.025 * S, pelvisD * 0.46);
    trunk.hipsPivot.add(codpiece);

    const codTrim = makeMesh('pelvis_codpiece_trim', makeRoundedBox(0.056 * S, 0.064 * S, 0.024 * S, 0.008 * S, 2, 2.4), matTrim);
    codTrim.position.set(0, 0.03 * S, pelvisD * 0.46 + 0.028 * S);
    trunk.hipsPivot.add(codTrim);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasset = makeMesh(`hip_tasset_${side}`, makeRoundedBox(0.042 * S, 0.115 * S, 0.135 * S, 0.014 * S, 2, 2.3), matArmor);
        tasset.position.set(sgn * (pelvisW * 0.5 + 0.012 * S), 0.015 * S, 0.01 * S);
        tasset.rotation.z = sgn * 0.16;
        trunk.hipsPivot.add(tasset);
    }

    const torsoMesh = markNamedPart(makeMesh('marine_torso', torsoSpec.makeTorsoGeo(), matUndersuit));
    trunk.torsoPivot.add(torsoMesh);

    const abRibsGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.16, L.torsoH * 0.46, {
        isTrimBand: true, clearance: 0.009 * S, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(makeMesh('marine_ab_plate', abRibsGeo, matSteel));
    abRibsGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.022 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('marine_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('marine_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('marine_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.009 * S, 2, 2.5), matTrim);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.38, 0.012 * S);
    const pouchL = makeMesh('belt_ammo_pouch_l', makeRoundedBox(0.068 * S, 0.082 * S, 0.044 * S, 0.012 * S, 2, 2.3), matLeather);
    pouchL.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchL.rotation.y = Math.PI * 0.38;
    trunk.torsoPivot.add(pouchL);

    const pouchClasp = makeMesh('belt_pouch_clasp_l', makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
    pouchClasp.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.01 * S, pouchPos[2] + 0.008 * S);
    pouchClasp.rotation.y = Math.PI * 0.38;
    trunk.torsoPivot.add(pouchClasp);

    const canPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.42, 0.014 * S);
    const canisterGeo = makeLatheProfile([[0, -0.042 * S], [0.024 * S, -0.042 * S], [0.026 * S, -0.026 * S], [0.026 * S, 0.028 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const canisterR = makeMesh('belt_grenade_r', canisterGeo, matSteel);
    canisterR.position.set(canPos[0], canPos[1], canPos[2]);
    trunk.torsoPivot.add(canisterR);
    canisterGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.38, L.torsoH * 0.88, 0.02 * S],
        [-L.torsoW * 0.40, 0.095 * S, 0.02 * S],
        { inBackMountSpace: false, clearance: 0.032 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('marine_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const coreBezel = makeMesh('chest_reactor_bezel', makeRoundedBox(0.098 * S, 0.088 * S, 0.032 * S, 0.016 * S, 2, 2.5), matTrim);
    coreBezel.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2]);
    trunk.upperTorsoHost.add(coreBezel);

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreLensGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.028 * S, 0.010 * S], [0.016 * S, 0.016 * S], [0, 0.017 * S]], 12);
    const coreLens = markNamedPart(makeMesh('chest_reactor_core', coreLensGeo, matCore, false));
    coreLens.rotation.x = Math.PI * 0.5;
    corePivot.add(coreLens);
    coreLensGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.52, 0.008 * S);
    const badgePlate = makeMesh('chest_badge_plate', makeRoundedBox(0.064 * S, 0.064 * S, 0.014 * S, 0.006 * S, 2, 2.4), matSteel);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.y = 0.42;
    trunk.upperTorsoHost.add(badgePlate);
    mountSurfaceDecal('chest_emblem_decal', badgePlate, decalEmblem, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.066 * S, 0.115 * S, 12), matUndersuit);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile([
        [0.064 * S, -0.028 * S], [0.118 * S, -0.024 * S], [0.126 * S, 0.006 * S],
        [0.104 * S, 0.030 * S], [0.072 * S, 0.026 * S], [0.064 * S, -0.028 * S]
    ], 16);
    const gorgetMesh = markNamedPart(makeMesh('marine_gorget_collar', gorgetGeo, matSteel));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.014 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const headMesh = markNamedPart(makeMesh('marine_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    if (headgearStyle === 'eva_helm') {
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
            headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle, accentColor: coreHex
        });
        const helmCfg = {
            style: 'eva_helmet', expand: 0.022 * S, crownExpand: 0.028 * S, sideExpand: 0.024 * S,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 34, faceBotElevDeg: -26
        };
        const helmShell = markNamedPart(makeMesh('marine_eva_helmet', makeHelmetShell(L.headH, helmCfg), matArmor));
        helmShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmShell);

        const helmVisor = markNamedPart(makeMesh('marine_eva_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matVisor));
        helmVisor.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmVisor);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const vp = evalVinylHeadPoint(L.headH, sgn * 44, -26, 0.036 * S);
            const ventGeo = makeLatheProfile([[0, -0.016 * S], [0.028 * S, -0.016 * S], [0.032 * S, 0.008 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 10);
            const vent = makeMesh(`helmet_rebreather_${side}`, ventGeo, matSteel);
            vent.position.set(vp[0], L.headH * 0.46 + vp[1], vp[2]);
            vent.rotation.set(Math.PI * 0.48, 0, -sgn * 0.65);
            trunk.headPivot.add(vent);
            ventGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
                radius: rEye, irisColor: coreHex, showLash: false, showEyelid: true, skinMat: matSkin
            });
            snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
            const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.016 * S, 0.012 * S, 0.005 * S, 2, 2.4), matBlush, false);
            snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        }
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
            headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
        });
        if (headgearStyle === 'combat_open') {
            const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
            hair.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hair.group);

            const helmCfg = {
                style: 'combat_helm', expand: 0.020 * S, crownExpand: 0.026 * S, sideExpand: 0.022 * S,
                wallThick: 0.016 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 32
            };
            const helmShell = markNamedPart(makeMesh('marine_combat_helmet', makeHelmetShell(L.headH, helmCfg), matArmor));
            helmShell.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(helmShell);

            const goggleVisor = markNamedPart(makeMesh('marine_combat_goggles', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' }), matVisor));
            goggleVisor.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(goggleVisor);
        } else {
            const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
            hair.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hair.group);

            const bandPts = [-88, -50, 0, 50, 88].map((az) => {
                const el = 90 - Math.abs(az) * 0.96;
                const p = evalVinylHeadPoint(L.headH, az < 0 ? -90 : (az > 0 ? 90 : 0), el, 0.028 * S);
                return [az === 0 ? 0 : p[0], L.headH * 0.46 + p[1], p[2] - 0.015 * S];
            });
            const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.45 });
            trunk.headPivot.add(makeMesh('comms_headband', bandGeo, matSteel));
            bandGeo.dispose();

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const ep = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.016 * S);
                const earCup = makeMesh(`comms_earcup_${side}`, makeRoundedBox(0.036 * S, 0.072 * S, 0.064 * S, 0.014 * S, 2, 2.4), matArmor);
                earCup.position.set(ep[0], L.headH * 0.46 + ep[1], ep[2]);
                trunk.headPivot.add(earCup);
            }
            const hudPos = evalVinylHeadPoint(L.headH, -24, -4, 0.024 * S);
            const hudLens = markNamedPart(makeMesh('comms_eye_hud', makeRoundedBox(0.082 * S, 0.044 * S, 0.010 * S, 0.004 * S, 2, 2.3), matVisor, false));
            hudLens.position.set(hudPos[0], L.headH * 0.46 + hudPos[1], hudPos[2]);
            hudLens.rotation.y = -0.34;
            trunk.headPivot.add(hudLens);
        }
    }

    if (headgearStyle !== 'comms_visor') {
        const crownPt = evalVinylHeadPoint(L.headH, 180, 76, 0.034 * S);
        const crestFin = makeMesh('helmet_crown_crest', makeRoundedBox(0.042 * S, 0.044 * S, 0.21 * S, 0.012 * S, 2, 2.3), matTrim);
        crestFin.position.set(0, L.headH * 0.46 + crownPt[1] + 0.016 * S, 0.01 * S);
        trunk.headPivot.add(crestFin);
    }

    const antBasePt = evalVinylHeadPoint(L.headH, -88, 12, 0.032 * S);
    const antPod = makeMesh('helmet_comms_pod_r', makeRoundedBox(0.034 * S, 0.062 * S, 0.056 * S, 0.010 * S, 2, 2.3), matSteel);
    antPod.position.set(antBasePt[0], L.headH * 0.46 + antBasePt[1], antBasePt[2]);
    trunk.headPivot.add(antPod);

    const antWhip = makeMesh('helmet_antenna_r', new THREE.CylinderGeometry(0.004 * S, 0.007 * S, 0.16 * S, 8), matSteel);
    antWhip.position.set(antBasePt[0] - 0.008 * S, L.headH * 0.46 + antBasePt[1] + 0.095 * S, antBasePt[2] - 0.012 * S);
    antWhip.rotation.x = -0.14;
    trunk.headPivot.add(antWhip);

    const antTip = makeMesh('helmet_antenna_tip_r', new THREE.SphereGeometry(0.011 * S, 8, 8), matCore, false);
    antTip.position.set(antBasePt[0] - 0.008 * S, L.headH * 0.46 + antBasePt[1] + 0.175 * S, antBasePt[2] - 0.023 * S);
    trunk.headPivot.add(antTip);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUndersuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuff = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.18, yEndFrac: 0.76, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`arm_bicep_plate_${side}`, bicepCuff, matArmor));
        bicepCuff.dispose();

        const gauntletCuff = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.88, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`arm_gauntlet_${side}`, gauntletCuff, matArmor)));
        gauntletCuff.dispose();

        if (side === 'l') {
            const wristConsole = makeMesh('wrist_tactical_console_l', makeRoundedBox(0.044 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.3), matSteel);
            wristConsole.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0.014 * S);
            arm.lowerAttachFrame.add(wristConsole);
            const wristGlow = makeMesh('wrist_console_screen_l', makeRoundedBox(0.012 * S, 0.042 * S, 0.016 * S, 0.003 * S, 2, 2.2), matCore, false);
            wristGlow.position.set(0.075 * S, -L.lowerArmLen * 0.48, 0.014 * S);
            arm.lowerAttachFrame.add(wristGlow);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSteel, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.115 * S, 0.018 * S, 2.6 / (0.115 * S), 1.4 / (0.115 * S), { oval: 0.72 }), 0.12);
            const capMesh = makeMesh(`shoulder_cap_${side}`, capGeo, matArmor);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.36);
            capMesh.position.set(sgn * 0.028 * S, 0.012 * S, 0);
            arm.upperAttachFrame.add(capMesh);
            capGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.145 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.16 * S * (0.88 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.028 * S, 2.6 / Math.max(0.06, pW), 1.5 / Math.max(0.06, pH), { oval: 0.65 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimBand = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(pW * 0.86, 0.024 * S, pH * 0.92, 0.008 * S, 2, 2.4), matTrim);
            trimBand.rotation.set(0, 0, -sgn * 0.44);
            trimBand.position.set(sgn * (pW * 0.44), -0.028 * S, 0);
            pPivot.add(trimBand);

            if (pauldronsTier >= 3) {
                const finMesh = makeMesh(`pauldron_crest_${side}`, makeRoundedBox(0.026 * S, 0.082 * S, pH * 0.78, 0.008 * S, 2, 2.3), matTrim);
                finMesh.position.set(sgn * 0.018 * S, 0.068 * S, 0);
                finMesh.rotation.z = -sgn * 0.22;
                pPivot.add(finMesh);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndersuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-26, 26], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighCuff = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.78, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighCuff, matArmor));
        thighCuff.dispose();

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.084 * S, 0.088 * S, 0.044 * S, 0.018 * S, 2, 2.4), matTrim);
        kneePad.position.set(0, -0.012 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneePad);

        const greaveCuff = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.72, clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.015 * S });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`greave_armor_${side}`, greaveCuff, matArmor)));
        greaveCuff.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matUndersuit, hardware: matTrim }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const packBody = markNamedPart(makeMesh('power_pack_body', makeRoundedBox(L.packW, L.packH, L.packD, 0.026 * S, 2, 2.35), matArmor));
    packBody.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packBody);

    const packVent = makeMesh('power_pack_grille', makeRecessedPanel(L.packW * 0.62, L.packH * 0.56, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matSteel);
    packVent.position.set(0, packY, packZ - L.packD * 0.5 - 0.004 * S);
    trunk.upperTorsoHost.add(packVent);

    const packCoreStrip = makeMesh('power_pack_core_cell', makeRoundedBox(0.036 * S, L.packH * 0.36, 0.016 * S, 0.006 * S, 2, 2.3), matCore, false);
    packCoreStrip.position.set(0, packY, packZ - L.packD * 0.5 - 0.008 * S);
    trunk.upperTorsoHost.add(packCoreStrip);

    const packTopCap = makeMesh('power_pack_cap', makeRoundedBox(L.packW * 0.78, 0.042 * S, L.packD * 0.82, 0.012 * S, 2, 2.4), matTrim);
    packTopCap.position.set(0, packY + L.packH * 0.5 + 0.008 * S, packZ);
    trunk.upperTorsoHost.add(packTopCap);

    let thrusterLPivot = null;
    const rNozzleTop = 0.034 * S;
    const rNozzleBot = 0.048 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.44), packY - L.packH * 0.24, packZ - 0.01 * S
        ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        });
        if (side === 'l') thrusterLPivot = tPivot;

        const podGeo = makeRoundedBox(0.088 * S, 0.14 * S, 0.092 * S, 0.022 * S, 2, 2.35);
        const podMesh = makeMesh(`thruster_pod_${side}`, podGeo, matArmor);
        podMesh.position.set(sgn * 0.016 * S, 0.055 * S, 0);
        tPivot.add(podMesh);
        podGeo.dispose();

        const bellGeo = makeLatheProfile([
            [0, 0.01 * S], [rNozzleTop, 0.01 * S], [rNozzleTop * 1.05, -0.025 * S],
            [rNozzleBot, -0.085 * S], [rNozzleBot * 0.76, -0.085 * S], [0, -0.055 * S]
        ], 14);
        const bellMesh = markNamedPart(makeMesh(`thruster_nozzle_${side}`, bellGeo, matSteel));
        bellMesh.position.set(sgn * 0.016 * S, -0.012 * S, 0);
        tPivot.add(bellMesh);
        bellGeo.dispose();

        const glowMesh = makeMesh(`thruster_glow_${side}`, new THREE.CylinderGeometry(rNozzleBot * 0.62, rNozzleBot * 0.52, 0.018 * S, 10), matCore, false);
        glowMesh.position.set(sgn * 0.016 * S, -0.086 * S, 0);
        tPivot.add(glowMesh);
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.78), trunk.toUpperTorsoY(L.torsoH * 0.94), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0.016 * S, -0.098 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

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