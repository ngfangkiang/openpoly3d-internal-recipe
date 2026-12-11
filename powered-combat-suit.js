// Asset: powered_combat_suit | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: scifi_trooper
// Features: Conformal EVA/Combat Helmet + Hinged Visor, Reactor Core, Jump-Pack Thrusters, Pauldrons

export const meta = {
    id: 'powered_combat_suit',
    name: 'Powered Combat Suit',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor', 'thruster_fx'],
    sceneTags: ['character', 'scifi', 'trooper', 'powered_armor', 'combat_suit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'orbital_white', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.10, min: 0.96, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_sealed', options: ['tactical_sealed', 'recon_goggle', 'command_crest'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Heavy',
            values: { colorway: 'vanguard_olive', accentColor: '', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'tactical_sealed', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Orbital Recon',
            values: { colorway: 'orbital_white', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'recon_goggle', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Juggernaut Commander',
            values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'command_crest', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Obsidian Night Ops',
            values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', buildWidth: 1.10, pauldronsTier: 2, headgearStyle: 'command_crest', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Breacher Specialist',
            values: { colorway: 'orbital_white', accentColor: '#FF3B6B', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'recon_goggle', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pulse_assault_rifle', 'orbital_drop_pod', 'tactical_shield_emitter', 'scifi_armory_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'orbital_white', 'stealth_obsidian'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.10);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_sealed', 'recon_goggle', 'command_crest'], 'tactical_sealed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        vanguard_olive: {
            armor: '#4E6346', undersuit: '#2A3038', trim: '#3D444E', metal: '#B8C4D0',
            visor: '#D49A38', core: '#00E5FF', strap: '#4D463A', skin: '#F0C0A0', hair: '#2A2D36'
        },
        orbital_white: {
            armor: '#DCE4EC', undersuit: '#28303B', trim: '#46515E', metal: '#9AA7B5',
            visor: '#2F6FD6', core: '#00E5FF', strap: '#3A434F', skin: '#F4C6A8', hair: '#3B2820'
        },
        stealth_obsidian: {
            armor: '#2D3440', undersuit: '#1B2028', trim: '#3E4654', metal: '#7D8896',
            visor: '#1E3A5F', core: '#FF3B6B', strap: '#262B34', skin: '#E6B89A', hair: '#232732'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const coreHex = resolveHex(accentColor, pal.core);
    const visorHex = resolveHex(accentColor, pal.visor);
    const isOpenFace = headgearStyle === 'recon_goggle';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packW: 0.25 * S * Math.min(1.12, buildWidth),
        packH: 0.29 * S,
        packD: 0.13 * S
    });

    const matArmor = makeMat('mat_suit_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matUndersuit = makeMat('mat_suit_undersuit', 'secondary_trim', {
        color: pal.undersuit, roughness: 0.84, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_suit_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.24, hdrMetalness: 0.48, microKind: 'metal'
    });
    const matMetal = makeMat('mat_suit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30
    });
    const matRubber = makeMat('mat_suit_rubber', 'stone_mineral', {
        color: '#232830', roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matStrap = makeMat('mat_suit_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.76, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matVisor = makeMat('mat_suit_visor', 'glass_clear', {
        color: visorHex, roughness: 0.10, metalness: 0.44, hdrMetalness: 0.86,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: visorHex, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: visorHex, dayEmissiveIntensity: 0.12,
        nightEmissive: visorHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_suit_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.82, 1.18] });

    const matSkin = makeMat('mat_suit_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_suit_hair', 'cloth_accent', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });

    const matSquadDecal = makeCanvasDecal('decal_suit_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.18);
        ctx2d.lineTo(w * 0.86, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.84);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = Math.max(4, w * 0.03);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V-07', w * 0.5, h * 0.46, w * 0.56);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(w * 0.28, h * 0.68, w * 0.44, h * 0.07);
    }, { width: 256, height: 256, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const cHex = rHex(applied.accentColor, p.core);
        const vHex = rHex(applied.accentColor, p.visor);
        if (matByName.mat_suit_armor) matByName.mat_suit_armor.color.set(p.armor);
        if (matByName.mat_suit_undersuit) matByName.mat_suit_undersuit.color.set(p.undersuit);
        if (matByName.mat_suit_trim) matByName.mat_suit_trim.color.set(p.trim);
        if (matByName.mat_suit_metal) matByName.mat_suit_metal.color.set(p.metal);
        if (matByName.mat_suit_strap) matByName.mat_suit_strap.color.set(p.strap);
        if (matByName.mat_suit_visor) {
            matByName.mat_suit_visor.color.set(vHex);
            setDayEmissive(matByName.mat_suit_visor, vHex, 0.12);
            setNightEmissive(matByName.mat_suit_visor, vHex, 0.55);
        }
        if (matByName.mat_suit_core) {
            matByName.mat_suit_core.color.set(cHex);
            setDayEmissive(matByName.mat_suit_core, cHex, 0.35);
            setNightEmissive(matByName.mat_suit_core, cHex, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    // Pelvis & armored codpiece
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.32);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, pelvisD, 0.042 * S, 2, 2.35, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('suit_pelvis_wrap', pelvisGeo, matUndersuit));
    pelvisWrap.position.set(0, 0.025 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codpieceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.055 * S, 0.016 * S, 2, 2.4, 0.82), 0.10);
    const codpiece = makeMesh('suit_codpiece_plate', codpieceGeo, matArmor);
    codpiece.position.set(0, 0.015 * S, pelvisD * 0.5 + 0.010 * S);
    trunk.hipsPivot.add(codpiece);
    codpieceGeo.dispose();

    const rearPelvisGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.048 * S, 0.014 * S, 2, 2.35, 0.92);
    const rearPelvis = makeMesh('suit_rear_pelvis_plate', rearPelvisGeo, matArmor);
    rearPelvis.position.set(0, 0.025 * S, -(pelvisD * 0.5 + 0.008 * S));
    trunk.hipsPivot.add(rearPelvis);
    rearPelvisGeo.dispose();

    // Torso undersuit & 3-layer conformed armor shells
    const torsoMesh = markNamedPart(makeMesh('suit_torso_undersuit', torsoSpec.makeTorsoGeo(), matUndersuit));
    trunk.torsoPivot.add(torsoMesh);

    const abRibGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.22, L.torsoH * 0.42, {
        isTrimBand: true, thickness: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('suit_ab_lamellar', abRibGeo, matTrim)));
    abRibGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.012 * S, thickness: 0.022 * S
    }), 0.12);
    const cuirassMesh = markNamedPart(makeMesh('suit_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.13 * S, {
        overOuterGarment: true, thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('suit_utility_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('suit_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Asymmetric tactical hip pouches
    for (const [idx, ang] of [0.88, -0.78, -2.25].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, ang, 0.006 * S);
        const pouchW = (idx === 0 ? 0.068 : 0.056) * S;
        const pouchH = (idx === 0 ? 0.082 : 0.068) * S;
        const pouchGeo = makeRoundedBox(pouchW, pouchH, 0.042 * S, 0.010 * S, 2, 2.35);
        const pouch = makeMesh(`suit_belt_pouch_${idx + 1}`, pouchGeo, idx === 0 ? matStrap : matTrim);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.y = ang;
        trunk.torsoPivot.add(pouch);
        pouchGeo.dispose();
    }

    // Chest Arc-Reactor Core Housing + Spinning Core Pivot
    const chestCorePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const rCore = 0.036 * S;
    const bezelGeo = makeLatheProfile([
        [0, -0.010 * S], [rCore * 1.42, -0.010 * S], [rCore * 1.38, 0.012 * S],
        [rCore * 1.04, 0.016 * S], [rCore * 0.96, 0.004 * S], [0, 0.004 * S]
    ], 18);
    const reactorBezel = markNamedPart(makeMesh('suit_reactor_bezel', bezelGeo, matMetal));
    reactorBezel.position.set(chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2]);
    reactorBezel.rotation.x = Math.PI * 0.5;
    trunk.upperTorsoHost.add(reactorBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        chestCorePos[0], trunk.toUpperTorsoY(chestCorePos[1]), chestCorePos[2] + 0.010 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore * 0.88, 0)), 0.16);
    const coreMesh = markNamedPart(makeMesh('suit_reactor_core', coreGeo, matCore, false));
    coreMesh.scale.set(1, 1, 0.45);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Hero Asymmetry 1: Diagonal Tactical Chest Bandolier + Ammo Cells
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.52, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, -0.92, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S
    });
    const strapMesh = makeMesh('suit_chest_bandolier', strapGeo, matStrap);
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    for (const [idx, u] of [0.34, 0.62].entries()) {
        const cy = L.torsoH * (0.82 - u * 0.52);
        const cAng = 0.42 - u * 1.15;
        const cPos = torsoSpec.evalOuterSurfaceAt(cy, cAng, 0.014 * S);
        const cellGeo = makeRoundedBox(0.026 * S, 0.048 * S, 0.024 * S, 0.005 * S, 2, 2.4);
        const cell = makeMesh(`suit_bandolier_cell_${idx + 1}`, cellGeo, matMetal);
        cell.position.set(cPos[0], cPos[1], cPos[2]);
        cell.rotation.set(0, cAng, -0.45);
        trunk.torsoPivot.add(cell);
        cellGeo.dispose();
    }

    // Hero Asymmetry 2: Chest Collar Insignia Plate + Decal (left pectoral)
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.42, 0.006 * S);
    const badgeGeo = makeRoundedBox(0.072 * S, 0.054 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    const badgePlate = makeMesh('suit_insignia_plate', badgeGeo, matTrim);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.y = 0.36;
    trunk.upperTorsoHost.add(badgePlate);
    badgeGeo.dispose();
    mountSurfaceDecal('suit_insignia_decal', badgePlate, matSquadDecal, [0.056 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Armored Neck Column & Gorget Collar
    const neckGeo = new THREE.CylinderGeometry(0.060 * S, 0.068 * S, 0.12 * S, 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matUndersuit);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const gorgetGeo = makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.106 * S, 0.020 * S],
        [0.092 * S, 0.050 * S], [0.072 * S, 0.052 * S], [0, 0.040 * S]
    ], 18);
    const gorgetMesh = makeMesh('suit_gorget_collar', gorgetGeo, matTrim);
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    // Head, Conformal Helmet & Hinged Visor
    const headMesh = markNamedPart(makeMesh('suit_head_base', makeVinylHead(L.headH, 20), isOpenFace ? matSkin : matUndersuit));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const visorPivotLocal = [0, L.headH * 0.46 + 0.055 * S, -0.020 * S];
    const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
        role: 'visor_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 0] }
    });

    if (isOpenFace) {
        const rEye = 0.064 * L.headH;
        for (const sgn of [-1, 1]) {
            const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
                radius: rEye, irisColor: coreHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
            });
            snapToSurface(eyeObj.group, headMesh, {
                parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
            });
        }
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
            headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
        });
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true, hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.022 * S, wallThick: 0.016 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -22, browPeak: 0.012 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('suit_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const goggleGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.010 * S,
            pivotOrigin: [0, 0.055 * S, -0.020 * S]
        });
        const goggleMesh = markNamedPart(makeMesh('suit_visor_shield', goggleGeo, matVisor));
        visorPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else {
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
            skin: matUndersuit, vocoderFrame: matTrim, vocoderGlow: matCore
        }, {
            headH: L.headH, noseStyle: 'none', mouthStyle: 'visor_vocoder', accentColor: coreHex
        });

        const helmCfg = {
            style: 'eva_helmet', expand: 0.024 * S, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 54, faceTopElevDeg: 28, faceBotElevDeg: -26, browPeak: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('suit_eva_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'tactical_armored', visorThick: 0.012 * S,
            domeBulge: 0.016 * S, keelRidge: 0.008 * S,
            pivotOrigin: [0, 0.055 * S, -0.020 * S]
        });
        const visorMesh = markNamedPart(makeMesh('suit_visor_shield', visorGeo, matVisor));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        // Twin cheek respirator canisters
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cPt = evalVinylHeadPoint(L.headH, sgn * 38, -32, 0.022 * S);
            const respGeo = makeLatheProfile([
                [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0.016 * S],
                [0.018 * S, 0.024 * S], [0, 0.024 * S]
            ], 12);
            const resp = makeMesh(`suit_respirator_${side}`, respGeo, matTrim);
            resp.position.set(cPt[0], L.headH * 0.46 + cPt[1], cPt[2]);
            resp.rotation.set(Math.PI * 0.44, sgn * 0.55, 0);
            trunk.headPivot.add(resp);
            respGeo.dispose();
        }
    }

    // Ear Comm Pods + Asymmetric Right Comms Antenna
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.024 * S);
        const podGeo = makeRoundedBox(0.036 * S, 0.088 * S, 0.082 * S, 0.012 * S, 2, 2.35);
        const pod = makeMesh(`suit_ear_comm_${side}`, podGeo, matTrim);
        pod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(pod);
        podGeo.dispose();

        const ledGeo = makeRoundedBox(0.010 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const led = makeMesh(`suit_ear_led_${side}`, ledGeo, matCore, false);
        led.position.set(earPt[0] + sgn * 0.017 * S, L.headH * 0.46 + earPt[1] + 0.010 * S, earPt[2] + 0.018 * S);
        trunk.headPivot.add(led);
        ledGeo.dispose();
    }

    const antBase = evalVinylHeadPoint(L.headH, -90, 12, 0.034 * S);
    const antGeo = makeTaperedTube([
        [antBase[0], L.headH * 0.46 + antBase[1], antBase[2]],
        [antBase[0] - 0.012 * S, L.headH * 0.46 + antBase[1] + 0.11 * S, antBase[2] - 0.018 * S],
        [antBase[0] - 0.016 * S, L.headH * 0.46 + antBase[1] + 0.21 * S, antBase[2] - 0.032 * S]
    ], [0.010 * S, 0.006 * S, 0.0035 * S], 10, 8, { capEnds: true });
    trunk.headPivot.add(makeMesh('suit_comms_antenna_r', antGeo, matMetal));
    antGeo.dispose();

    // Command Crest Fin (headgearStyle === 'command_crest')
    if (headgearStyle === 'command_crest') {
        const crestPts = [
            [-0.14 * S, 0], [0.10 * S, 0], [0.13 * S, 0.055 * S],
            [0.02 * S, 0.088 * S], [-0.15 * S, 0.068 * S]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.028 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 }), 0.14);
        const crestMesh = markNamedPart(makeMesh('suit_command_crest', crestGeo, matArmor));
        crestMesh.position.set(0, L.headH * 0.92, -0.012 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const crestLightGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.038 * S, 0.004 * S, 1, 2.2);
        const crestLight = makeMesh('suit_crest_beacon', crestLightGeo, matCore, false);
        crestLight.position.set(0, L.headH * 0.92 + 0.052 * S, 0.098 * S);
        trunk.headPivot.add(crestLight);
        crestLightGeo.dispose();
    }

    // Dorsal Exo-Reactor & Twin Jump-Thruster Pack (Back-3/4 Hero Focal)
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.42);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.4, 0.92), 0.10);
    const packMesh = markNamedPart(makeMesh('suit_dorsal_pack', packGeo, matArmor));
    packMesh.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const ventPanelGeo = makeRecessedPanel(L.packW * 0.66, L.packH * 0.52, 0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S, { face: '-z' });
    const ventPanel = makeMesh('suit_pack_heat_sink', ventPanelGeo, matTrim);
    ventPanel.position.set(0, packY + 0.012 * S, packZ - L.packD * 0.5 - 0.006 * S);
    trunk.upperTorsoHost.add(ventPanel);
    ventPanelGeo.dispose();

    const spineCoreGeo = makeRoundedBox(0.032 * S, L.packH * 0.36, 0.016 * S, 0.005 * S, 1, 2.2);
    const spineCore = makeMesh('suit_pack_core_bar', spineCoreGeo, matCore, false);
    spineCore.position.set(0, packY + 0.012 * S, packZ - L.packD * 0.5 - 0.012 * S);
    trunk.upperTorsoHost.add(spineCore);
    spineCoreGeo.dispose();

    // Twin Spine Coolant Conduits
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const conduitGeo = makeTaperedTube([
            [sgn * L.packW * 0.34, packY + L.packH * 0.38, packZ + 0.015 * S],
            [sgn * L.packW * 0.44, packY + L.packH * 0.54, packZ + 0.045 * S],
            [sgn * L.torsoW * 0.28, trunk.toUpperTorsoY(L.torsoH * 0.90), -0.02 * S]
        ], 0.015 * S, 10, 8, { capEnds: true });
        trunk.upperTorsoHost.add(makeMesh(`suit_coolant_conduit_${side}`, conduitGeo, matMetal));
        conduitGeo.dispose();
    }

    // Articulated Twin Jump-Thrusters
    const thrusterScale = pauldronsTier >= 2 ? 1.0 : 0.72;
    let thrusterLeftPivot = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.46), packY - L.packH * 0.26, packZ - L.packD * 0.14
        ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-25, 35] }
        });
        if (side === 'l') thrusterLeftPivot = tPivot;

        const rNozzle = 0.036 * S * thrusterScale;
        const nozzleGeo = makeLatheProfile([
            [0, 0.045 * S * thrusterScale],
            [rNozzle * 0.92, 0.045 * S * thrusterScale],
            [rNozzle * 0.74, 0.010 * S * thrusterScale],
            [rNozzle * 1.15, -0.068 * S * thrusterScale],
            [rNozzle * 0.86, -0.072 * S * thrusterScale],
            [0, -0.055 * S * thrusterScale]
        ], 14);
        const nozzle = markNamedPart(makeMesh(`suit_thruster_nozzle_${side}`, nozzleGeo, matTrim));
        tPivot.add(nozzle);
        nozzleGeo.dispose();

        const glowGeo = makeLatheProfile([
            [0, -0.056 * S * thrusterScale],
            [rNozzle * 0.74, -0.056 * S * thrusterScale],
            [rNozzle * 0.68, -0.068 * S * thrusterScale],
            [0, -0.068 * S * thrusterScale]
        ], 12);
        tPivot.add(makeMesh(`suit_thruster_glow_${side}`, glowGeo, matCore, false));
        glowGeo.dispose();

        if (pauldronsTier >= 2) {
            const cowlGeo = makeRoundedBox(0.072 * S, 0.135 * S, 0.078 * S, 0.016 * S, 2, 2.35, 0.88);
            const cowl = makeMesh(`suit_thruster_cowl_${side}`, cowlGeo, matArmor);
            cowl.position.set(0, 0.055 * S, 0.006 * S);
            tPivot.add(cowl);
            cowlGeo.dispose();
        }
    }

    // Skinned Arms, Armored Gauntlets, Pauldrons & Shoulder Mount
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUndersuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.78,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        }), 0.10);
        arm.upperAttachFrame.add(makeMesh(`suit_bicep_armor_${side}`, bicepGeo, matArmor));
        bicepGeo.dispose();

        const gauntletGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.08, yEndFrac: 0.86,
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        }), 0.10);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`suit_gauntlet_${side}`, gauntletGeo, matArmor)));
        gauntletGeo.dispose();

        const elbowGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.034 * S, 0.012 * S, 2, 2.4);
        const elbowCap = makeMesh(`suit_elbow_cap_${side}`, elbowGeo, matTrim);
        elbowCap.position.set(0, 0, -0.050 * S);
        arm.lowerAttachFrame.add(elbowCap);
        elbowGeo.dispose();

        if (side === 'l') {
            const hudGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.2);
            const hudBar = makeMesh('suit_wrist_hud_l', hudGeo, matCore, false);
            hudBar.position.set(0.048 * S, -L.lowerArmLen * 0.48, 0.020 * S);
            hudBar.rotation.y = Math.PI * 0.38;
            arm.lowerAttachFrame.add(hudBar);
            hudGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.145 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.78 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`suit_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(pW * 0.62, 0.024 * S, pH * 0.72, 0.008 * S, 2, 2.3);
            const pTrim = makeMesh(`suit_pauldron_trim_${side}`, pTrimGeo, matTrim);
            pTrim.position.set(sgn * (pW * 0.28), 0.058 * S, 0);
            pTrim.rotation.z = -sgn * 0.35;
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier === 3) {
                const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.095 * S, 0.135 * S, 0.010 * S, 2, 2.35, 0.85), 0.12);
                const flange = makeMesh(`suit_pauldron_flange_${side}`, flangeGeo, matMetal);
                flange.position.set(sgn * (pW * 0.62), 0.058 * S, 0);
                flange.rotation.z = -sgn * 0.22;
                pPivot.add(flange);
                flangeGeo.dispose();
            }
        }
    }

    // Shoulder-mounted Tactical Sensor / Micro-Pod on Right Shoulder
    const podMountPos = [-L.shoulderHalfW * 0.74, trunk.toUpperTorsoY(L.torsoH * 0.94), -0.025 * S];
    const podBracketGeo = makeRoundedBox(0.044 * S, 0.058 * S, 0.044 * S, 0.008 * S, 2, 2.3);
    const podBracket = makeMesh('suit_shoulder_bracket_r', podBracketGeo, matMetal);
    podBracket.position.set(podMountPos[0], podMountPos[1] + 0.020 * S, podMountPos[2]);
    trunk.upperTorsoHost.add(podBracket);
    podBracketGeo.dispose();

    if (pauldronsTier >= 2) {
        const sensorGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.096 * S, 0.014 * S, 2, 2.35);
        const sensorPod = markNamedPart(makeMesh('suit_shoulder_pod_r', sensorGeo, matTrim));
        sensorPod.position.set(podMountPos[0] - 0.010 * S, podMountPos[1] + 0.062 * S, podMountPos[2] + 0.010 * S);
        trunk.upperTorsoHost.add(sensorPod);
        sensorGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.014 * S], [0, 0.016 * S]
        ], 12);
        const lens = makeMesh('suit_shoulder_lens_r', lensGeo, matCore, false);
        lens.position.set(podMountPos[0] - 0.010 * S, podMountPos[1] + 0.064 * S, podMountPos[2] + 0.058 * S);
        lens.rotation.x = Math.PI * 0.5;
        trunk.upperTorsoHost.add(lens);
        lensGeo.dispose();
    }

    // Skinned Legs, Thigh Cuisses, Knee Armor, Shin Greaves & Combat Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndersuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-16, 16] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.80,
            clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), 0.10);
        leg.upperAttachFrame.add(makeMesh(`suit_thigh_cuisse_${side}`, cuisseGeo, matArmor));
        cuisseGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.090 * S, 0.044 * S, 0.016 * S, 2, 2.4, 0.88), 0.12);
        const kneePad = markNamedPart(makeMesh(`suit_knee_pad_${side}`, kneeGeo, matArmor));
        kneePad.position.set(0, 0.010 * S, 0.062 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.62,
            clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), 0.10);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`suit_shin_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [podMountPos[0] - 0.010 * S, podMountPos[1] + 0.095 * S, podMountPos[2] + 0.010 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLeftPivot) {
        addSocket('thruster_fx', thrusterLeftPivot, [0, -0.072 * S * thrusterScale, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.52), 0.015 * S, 0.015 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    // Analytical Physics Colliders
    addAutoCollider(animGroup, { name: 'col_suit_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(packMesh, { name: 'col_suit_dorsal_pack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'equipment' });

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