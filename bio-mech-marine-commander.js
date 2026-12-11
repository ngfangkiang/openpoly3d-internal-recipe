// Asset: bio_mech_marine_commander | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'bio_mech_marine_commander',
    name: 'Bio-Mech Exo-Suit Marine Commander',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor', 'thruster_pack'],
    sceneTags: ['character', 'scifi', 'trooper', 'marine', 'commander', 'biomech', 'exosuit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'obsidian_stealth', 'crimson_command'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.24, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'sealed_tactical', options: ['sealed_tactical', 'combat_open', 'unhelmeted'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Commander',
            values: { colorway: 'vanguard_olive', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'sealed_tactical', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Recon Officer',
            values: { colorway: 'vanguard_olive', accentColor: '', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'combat_open', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Juggernaut',
            values: { colorway: 'crimson_command', accentColor: '#FF9E2C', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'sealed_tactical', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Stealth Night Ops',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'sealed_tactical', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Commander',
            values: { colorway: 'crimson_command', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'unhelmeted', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_pulse_carbine', 'tactical_jump_pack', 'biomech_energy_shield', 'orbital_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'obsidian_stealth', 'crimson_command'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.96, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['sealed_tactical', 'combat_open', 'unhelmeted'], 'sealed_tactical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        vanguard_olive: {
            armor: '#4A5D4E', weave: '#2A3038', metal: '#9AA7B4', rubber: '#23272E',
            cloth: '#3A473E', visor: '#D4A24C', core: '#00E5FF', skin: '#EBC0A3', hair: '#262A34'
        },
        obsidian_stealth: {
            armor: '#323846', weave: '#1E222B', metal: '#6E7A8A', rubber: '#191C22',
            cloth: '#282E3A', visor: '#2F6FD6', core: '#00E5FF', skin: '#E6BAA0', hair: '#222630'
        },
        crimson_command: {
            armor: '#9E323E', weave: '#282B33', metal: '#C6B38E', rubber: '#22252C',
            cloth: '#4D2228', visor: '#E0A83E', core: '#FF9E2C', skin: '#F0C4A6', hair: '#322620'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const coreHex = resolveHex(accentColor, pal.core);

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
        chestLocalY: 0.19 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.225 * S,
        lowerArmLen: 0.215 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        packW: 0.23 * S * Math.min(1.12, buildWidth),
        packH: 0.29 * S,
        packD: 0.115 * S
    });

    const matArmor = makeMat('mat_exo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matWeave = makeMat('mat_bio_weave', 'secondary_trim', {
        color: pal.weave, roughness: 0.74, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_exo_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matRubber = makeMat('mat_exo_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_command_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSkin = makeMat('mat_commander_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_commander_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_visor_glass', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.44, hdrMetalness: 0.80, hdrClearcoat: 0.85,
        emissive: pal.visor, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.visor, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_bio_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.22] });

    const matRankDecal = makeCanvasDecal('mat_rank_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242B';
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F2F6FA';
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        for (let i = 0; i < 3; i++) {
            const cy = 78 + i * 42;
            ctx2d.beginPath();
            ctx2d.moveTo(64, cy + 20);
            ctx2d.lineTo(w * 0.5, cy - 16);
            ctx2d.lineTo(w - 64, cy + 20);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CMD-01', w * 0.5, h - 32, w - 48);
    }, { size: 256, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_exo_armor) matByName.mat_exo_armor.color.set(p.armor);
        if (matByName.mat_bio_weave) matByName.mat_bio_weave.color.set(p.weave);
        if (matByName.mat_exo_metal) matByName.mat_exo_metal.color.set(p.metal);
        if (matByName.mat_command_cloth) matByName.mat_command_cloth.color.set(p.cloth);
        if (matByName.mat_visor_glass) {
            matByName.mat_visor_glass.color.set(p.visor);
            setDayEmissive(matByName.mat_visor_glass, p.visor, 0.08);
            setNightEmissive(matByName.mat_visor_glass, c, 0.55);
        }
        if (matByName.mat_bio_core) {
            matByName.mat_bio_core.color.set(c);
            setDayEmissive(matByName.mat_bio_core, c, 0.35);
            setNightEmissive(matByName.mat_bio_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & armored codpiece
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.040 * S, 2, 2.3, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matWeave);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.125 * S, 0.052 * S, 0.016 * S, 2, 2.2, 1.18), 0.10);
    const codPlate = makeMesh('pelvis_cod_plate', codGeo, matArmor);
    codPlate.position.set(0, 0.025 * S, pelvisD * 0.44);
    trunk.hipsPivot.add(codPlate);
    codGeo.dispose();

    // Bio-weave torso core & conformed exo-cuirass
    const torsoMesh = markNamedPart(makeMesh('exo_torso_weave', torsoSpec.makeTorsoGeo(), matWeave));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S }),
        0.10
    );
    const cuirassMesh = markNamedPart(makeMesh('exo_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Waist tactical belt & asymmetric hip pouches
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('exo_waist_belt', beltGeo, matMetal)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('exo_belt_buckle', buckleGeo, matArmor);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const buckleCore = makeMesh('exo_belt_status_bar', buckleCoreGeo, matCore, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    for (const [idx, ang] of [-0.62, -1.08].entries()) {
        const pPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.012 * S);
        const pouchGeo = makeRoundedBox(0.054 * S, 0.078 * S, 0.042 * S, 0.010 * S, 2, 2.3);
        const pouch = makeMesh(`tactical_pouch_${idx + 1}`, pouchGeo, matCloth);
        pouch.position.set(pPos[0], pPos[1], pPos[2]);
        pouch.rotation.y = ang;
        trunk.torsoPivot.add(pouch);
        pouchGeo.dispose();
    }

    // Chest recessed bio-reactor core (core_pivot)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const rCore = 0.042 * S;
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S], [rCore * 1.18, -0.012 * S], [rCore * 1.24, 0.004 * S],
        [rCore * 1.06, 0.018 * S], [rCore * 0.78, 0.018 * S], [rCore * 0.72, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const bezelMesh = markNamedPart(makeMesh('chest_reactor_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const coreOrbGeo = makeLatheProfile([
        [0, -0.006 * S], [rCore * 0.74, 0.002 * S], [rCore * 0.64, 0.016 * S], [0, 0.022 * S]
    ], 12);
    const coreOrb = makeMesh('chest_reactor_core', coreOrbGeo, matCore, false);
    coreOrb.rotation.x = Math.PI * 0.5;
    corePivot.add(coreOrb);
    coreOrbGeo.dispose();

    // Left-chest commander rank plate + decal (asymmetric)
    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.75, 0.44, 0.008 * S);
    const badgePlateGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const badgePlate = makeMesh('chest_rank_plate', badgePlateGeo, matMetal);
    badgePlate.position.set(badgePos[0], trunk.toUpperTorsoY(badgePos[1]), badgePos[2]);
    badgePlate.rotation.y = 0.40;
    trunk.upperTorsoHost.add(badgePlate);
    badgePlateGeo.dispose();
    mountSurfaceDecal('decal_commander_rank', badgePlate, matRankDecal, [0.056 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric diagonal tactical bandolier strap
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.04 * S],
        [-L.torsoW * 0.34, L.torsoH * 0.13, 0.04 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    const bandolierMesh = markNamedPart(makeMesh('tactical_bandolier_strap', bandolierGeo, matCloth));
    bandolierMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(bandolierMesh);
    bandolierGeo.dispose();

    // Neck column & sculpted armored collar ring
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.12 * S, 12), matWeave);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.096 * S, 0], [0.104 * S, 0.022 * S], [0.092 * S, 0.046 * S],
        [0.068 * S, 0.044 * S], [0.062 * S, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const collarMesh = makeMesh('exo_neck_collar', collarGeo, matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, face, eyes & selectable headgear
    const headMesh = markNamedPart(makeMesh('commander_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'single', showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, vocoderFrame: matMetal, vocoderGlow: matCore
    }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'sealed_tactical' ? 'none' : 'chiseled_bridge',
        mouthStyle: headgearStyle === 'sealed_tactical' ? 'visor_vocoder' : 'stoic_line',
        accentColor: coreHex
    });

    if (headgearStyle === 'sealed_tactical') {
        const helmCfg = {
            style: 'eva_helmet',
            expand: 1.11,
            crownExpand: 1.14,
            sideExpand: 1.10,
            backExpand: 1.13,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 28,
            faceBotElevDeg: -24,
            crownRidge: 0.016 * S,
            browOverhang: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('exo_tactical_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivotLocal = [0, L.headH * 0.46 + 0.06 * S, 0.02 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'tactical_armored',
            pivotOrigin: [0, 0.06 * S, 0.02 * S]
        });
        const visorMesh = markNamedPart(makeMesh('exo_armored_visor', visorGeo, matVisor));
        visorPivot.add(visorMesh);
        visorGeo.dispose();

        // Twin cheek bio-rebreather pods & nape cooling vent
        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 62, -26, 0.026 * S);
            const podGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.072 * S, 0.012 * S, 2, 2.3);
            const podMesh = makeMesh(`helm_rebreather_${sgn > 0 ? 'l' : 'r'}`, podGeo, matMetal);
            podMesh.position.set(podPt[0], L.headH * 0.46 + podPt[1], podPt[2]);
            podMesh.rotation.y = sgn * 0.55;
            trunk.headPivot.add(podMesh);
            podGeo.dispose();
        }
        const napePt = evalVinylHeadPoint(L.headH, 180, -8, 0.026 * S);
        const napeVentGeo = makeRecessedPanel(0.11 * S, 0.072 * S, 0.028 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
        const napeVent = makeMesh('helm_nape_vent', napeVentGeo, matMetal);
        napeVent.position.set(napePt[0], L.headH * 0.46 + napePt[1], napePt[2]);
        trunk.headPivot.add(napeVent);
        napeVentGeo.dispose();

        // Asymmetric left-side helmet tactical sensor fin
        const finPt = evalVinylHeadPoint(L.headH, 86, 20, 0.022 * S);
        const finGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.062 * S, 0.006 * S, 2, 2.4);
        const finMesh = makeMesh('helm_sensor_fin_l', finGeo, matMetal);
        finMesh.position.set(finPt[0] + 0.010 * S, L.headH * 0.46 + finPt[1] + 0.024 * S, finPt[2] - 0.01 * S);
        trunk.headPivot.add(finMesh);
        finGeo.dispose();
    } else if (headgearStyle === 'combat_open') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const combatCfg = {
            style: 'combat_helm',
            expand: 1.10,
            crownExpand: 1.13,
            sideExpand: 1.09,
            backExpand: 1.12,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 62,
            faceTopElevDeg: 22,
            chinGuard: false,
            crownRidge: 0.014 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, combatCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('exo_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const goggleGeo = makeHelmetVisor(L.headH, { ...combatCfg, visorStyle: 'combat_goggle' });
        const goggleMesh = markNamedPart(makeMesh('exo_combat_goggle', goggleGeo, matVisor));
        goggleMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(goggleMesh);
        goggleGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        // Tactical commander comms headset on right ear (asymmetric)
        const earPt = evalVinylHeadPoint(L.headH, -90, -2, 0.014 * S);
        const earpieceGeo = makeRoundedBox(0.028 * S, 0.052 * S, 0.044 * S, 0.008 * S, 2, 2.4);
        const earpiece = makeMesh('comms_earpiece_r', earpieceGeo, matMetal);
        earpiece.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earpiece);
        earpieceGeo.dispose();

        const micTip = evalVinylHeadPoint(L.headH, -38, -22, 0.016 * S);
        makeStrutBetween('comms_boom_mic',
            [earPt[0], L.headH * 0.46 + earPt[1] - 0.012 * S, earPt[2] + 0.010 * S],
            [micTip[0], L.headH * 0.46 + micTip[1], micTip[2]],
            [0.005 * S, 0.004 * S], matMetal, { parent: trunk.headPivot, embed: 0.004 * S }
        );
    }

    // Back-view hero anchor: Dorsal Bio-Mech Spine & Articulated Twin Thruster Pack
    const backZ = -(L.torsoD * 0.5 + 0.022 * S);
    const packGroup = makeGroup('exo_dorsal_pack');
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), backZ);
    trunk.upperTorsoHost.add(packGroup);

    const packHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.3, 1.08), 0.10);
    const packHousing = markNamedPart(makeMesh('exo_pack_housing', packHousingGeo, matArmor));
    packHousing.position.set(0, 0, -L.packD * 0.36);
    packGroup.add(packHousing);
    packHousingGeo.dispose();

    const spineRecessGeo = makeRecessedPanel(L.packW * 0.46, L.packH * 0.72, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
    const spineRecess = makeMesh('exo_pack_spine_bay', spineRecessGeo, matMetal);
    spineRecess.position.set(0, 0.01 * S, -L.packD * 0.86);
    packGroup.add(spineRecess);
    spineRecessGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const vy = (i - 1) * 0.052 * S;
        const cellGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const cellMesh = makeMesh(`bio_spine_cell_${i + 1}`, cellGeo, matCore, false);
        cellMesh.position.set(0, vy + 0.01 * S, -L.packD * 0.88);
        packGroup.add(cellMesh);
        cellGeo.dispose();
    }

    // Left-side asymmetric commander comms antenna on dorsal pack
    const antBase = [L.packW * 0.42, L.packH * 0.42, -L.packD * 0.38];
    const antTip = [L.packW * 0.46, L.packH * 0.42 + 0.24 * S, -L.packD * 0.44];
    makeStrutBetween('pack_comms_antenna', antBase, antTip, [0.008 * S, 0.004 * S], matMetal, { parent: packGroup, embed: 0.012 * S });
    const antBeaconGeo = makeLatheProfile([[0, -0.008 * S], [0.011 * S, 0], [0, 0.014 * S]], 10);
    const antBeacon = makeMesh('pack_antenna_beacon', antBeaconGeo, matCore, false);
    antBeacon.position.set(antTip[0], antTip[1], antTip[2]);
    packGroup.add(antBeacon);
    antBeaconGeo.dispose();

    // Articulated twin jump thrusters (thruster_l_pivot / thruster_r_pivot)
    const rNozzle = 0.036 * S;
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.50),
            trunk.toUpperTorsoY(L.torsoH * 0.54),
            backZ - L.packD * 0.46
        ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 34] }
        });

        const cowlGeo = makeLatheProfile([
            [0, 0.072 * S], [rNozzle * 0.92, 0.072 * S], [rNozzle * 1.18, 0.024 * S],
            [rNozzle * 1.08, -0.068 * S], [rNozzle * 1.24, -0.095 * S],
            [rNozzle * 0.88, -0.095 * S], [rNozzle * 0.72, -0.055 * S], [0, -0.055 * S]
        ], 14);
        const cowlMesh = markNamedPart(makeMesh(`thruster_cowl_${side}`, cowlGeo, matMetal));
        tPivot.add(cowlMesh);
        cowlGeo.dispose();

        const glowGeo = makeLatheProfile([
            [0, -0.052 * S], [rNozzle * 0.68, -0.058 * S], [rNozzle * 0.56, -0.088 * S], [0, -0.082 * S]
        ], 12);
        const glowMesh = makeMesh(`thruster_glow_${side}`, glowGeo, matCore, false);
        tPivot.add(glowMesh);
        glowGeo.dispose();

        addSocket(`thruster_fx_${idx + 1}`, tPivot, [0, -0.10 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // Skinned Arms, Exo-Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matWeave, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`bicep_armor_${side}`, bicepCuffGeo, matArmor));
        bicepCuffGeo.dispose();

        const gauntletGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.84, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), 0.08);
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, gauntletGeo, matArmor)));
        gauntletGeo.dispose();

        if (side === 'l') {
            const holoPadGeo = makeRoundedBox(0.044 * S, 0.072 * S, 0.018 * S, 0.005 * S, 2, 2.4);
            const holoPad = makeMesh('wrist_tac_pad_l', holoPadGeo, matMetal);
            holoPad.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0.010 * S);
            arm.lowerAttachFrame.add(holoPad);
            holoPadGeo.dispose();

            const holoScreenGeo = makeRoundedBox(0.008 * S, 0.052 * S, 0.032 * S, 0.002 * S, 2, 2.4);
            const holoScreen = makeMesh('wrist_tac_screen_l', holoScreenGeo, matCore, false);
            holoScreen.position.set(0.076 * S, -L.lowerArmLen * 0.48, 0.010 * S);
            arm.lowerAttachFrame.add(holoScreen);
            holoScreenGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matMetal, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S),
                trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S),
                0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });

            const pW = 0.135 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.148 * S * (0.92 + pauldronsTier * 0.08);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, pH), { oval: 0.65 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(0.026 * S, 0.028 * S, pH * 0.72, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_ridge_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.28), 0.048 * S, 0);
            trimMesh.rotation.z = -sgn * 0.38;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.125 * S, 0.007 * S, 2, 2.3, 0.85), 0.10);
                const finMesh = makeMesh(`pauldron_heavy_fin_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * (pW * 0.14), 0.082 * S, -0.008 * S);
                finMesh.rotation.z = -sgn * 0.22;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    // Skinned Legs, Armored Greaves, Knee Pads, Exo-Struts & Heavy Exo-Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matWeave, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: side === 'l' ? [-12, 28] : [-28, 12] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.12, yEndFrac: 0.78, clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.088 * S, 0.044 * S, 0.014 * S, 2, 2.3), 0.10);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matMetal);
        kneePad.position.set(0, 0.016 * S, 0.068 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const greaveGeo = bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72, clearance: 0.016 * S, flareTop: 0.010 * S, flareBot: 0.008 * S
        }), 0.08);
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matArmor)));
        greaveGeo.dispose();

        makeStrutBetween(`calf_exo_strut_${side}`,
            [sgn * 0.066 * S, -0.025 * S, -0.015 * S],
            [sgn * 0.060 * S, -L.lowerLegLen * 0.76, -0.018 * S],
            [0.012 * S, 0.010 * S], matMetal, { parent: leg.lowerAttachFrame, embed: 0.008 * S }
        );

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard Humanoid & Role-Specific Sci-Fi Commander Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - L.packD * 0.78], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.torsoW * 0.44), trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.54), 0.02 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(packGroup, { name: 'col_dorsal_pack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'equipment' });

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