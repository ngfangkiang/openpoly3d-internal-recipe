// Asset: mecha_pilot | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl chibi mecha pilot with conformal plugsuit, hinged flight visor, neural core, and twin gimbaled micro-thrusters.

export const meta = {
    id: 'mecha_pilot',
    name: 'Mecha Pilot',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hinged_visor'],
    sceneTags: ['character', 'mecha', 'pilot', 'scifi', 'plugsuit', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ace_crimson', options: ['ace_crimson', 'vanguard_cobalt', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'open_visor', options: ['open_visor', 'sealed_visor', 'headset_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ace Pilot', values: { colorway: 'ace_crimson', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'open_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cadet Pilot', values: { colorway: 'vanguard_cobalt', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'headset_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Commander', values: { colorway: 'ace_crimson', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'sealed_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Sortie', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'sealed_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hangar Briefing', values: { colorway: 'vanguard_cobalt', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'headset_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['assault_combat_mech', 'pilot_flight_helmet', 'plasma_sidearm_pistol', 'mech_hangar_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ace_crimson', 'vanguard_cobalt', 'stealth_obsidian'], 'ace_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['open_visor', 'sealed_visor', 'headset_only'], 'open_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ace_crimson: { suit: '#D83B48', armor: '#EEF3F8', under: '#2A303C', metal: '#B8C4D0', trim: '#D4A24C', skin: '#F4C6A8', hair: '#2B303C', visor: '#5AC8FA', core: '#00E5FF', unit: 'UNIT-01' },
        vanguard_cobalt: { suit: '#2F6FD6', armor: '#EEF3F8', under: '#242B38', metal: '#B8C4D0', trim: '#D4A24C', skin: '#F2C1A0', hair: '#3B2820', visor: '#7EE8FA', core: '#00E5FF', unit: 'UNIT-04' },
        stealth_obsidian: { suit: '#323946', armor: '#525B6B', under: '#1F2430', metal: '#8E99A8', trim: '#D4A24C', skin: '#EBC0A4', hair: '#262A34', visor: '#FF9E2C', core: '#FF9E2C', unit: 'UNIT-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.ace_crimson;
    const coreHex = resolveHex(accentColor, pal.core);
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        backPackW: 0.21 * S * buildWidth, backPackH: 0.25 * S, backPackD: 0.095 * S
    });

    const matSkin = makeMat('mat_pilot_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_pilot_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0, transparent: true, opacity: 0.45 });
    const matHair = makeMat('mat_pilot_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSuit = makeMat('mat_pilot_suit', 'primary_surface', { color: pal.suit, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_pilot_armor', 'secondary_trim', { color: pal.armor, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.20 });
    const matUnder = makeMat('mat_pilot_undersuit', 'cloth_accent', { color: pal.under, roughness: 0.78, metalness: 0.05, microKind: 'carbon_weave' });
    const matMetal = makeMat('mat_pilot_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matTrim = makeMat('mat_pilot_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matVisor = makeMat('mat_pilot_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.28,
        transparent: true, opacity: headgearStyle === 'sealed_visor' ? 0.84 : 0.58,
        depthWrite: false, side: THREE.FrontSide,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_pilot_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.8, pulseAmpRange: [0.22, 0.55] });

    const decalCore = makeCanvasDecal('decal_pilot_core', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#182230';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF3F8';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.22, -Math.PI * 0.2, Math.PI * 1.2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.12, dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });

    const decalBackUnit = makeCanvasDecal('decal_pilot_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.suit;
        ctx.fillRect(w * 0.10, h * 0.18, w * 0.80, h * 0.14);
        ctx.fillStyle = pal.under;
        ctx.fillRect(w * 0.10, h * 0.36, w * 0.80, h * 0.44);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.10, h * 0.36, w * 0.80, h * 0.44);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = `bold ${Math.round(h * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unit, w * 0.5, h * 0.58, w * 0.72);
    }, { size: 256, roughness: 0.38, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ace_crimson;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_pilot_suit) matByName.mat_pilot_suit.color.set(p.suit);
        if (matByName.mat_pilot_armor) matByName.mat_pilot_armor.color.set(p.armor);
        if (matByName.mat_pilot_undersuit) matByName.mat_pilot_undersuit.color.set(p.under);
        if (matByName.mat_pilot_metal) matByName.mat_pilot_metal.color.set(p.metal);
        if (matByName.mat_pilot_hair) matByName.mat_pilot_hair.color.set(p.hair);
        if (matByName.mat_pilot_visor) {
            matByName.mat_pilot_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_pilot_visor, c, 0.12);
            setNightEmissive(matByName.mat_pilot_visor, c, 0.55);
        }
        if (matByName.mat_pilot_core) {
            matByName.mat_pilot_core.color.set(c);
            setDayEmissive(matByName.mat_pilot_core, c, 0.30);
            setNightEmissive(matByName.mat_pilot_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & hip armor
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUnder);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const pelvisGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.115 * S, 0.055 * S, 0.016 * S, 2, 2.4, 1.12), 0.10);
    const pelvisGuard = makeMesh('pelvis_front_guard', pelvisGuardGeo, matArmor);
    pelvisGuard.position.set(0, 0.025 * S, pelvisD * 0.44);
    trunk.hipsPivot.add(pelvisGuard);
    pelvisGuardGeo.dispose();

    const pelvisRearGeo = makeRoundedBox(0.14 * S, 0.095 * S, 0.048 * S, 0.014 * S, 2, 2.3);
    const pelvisRear = makeMesh('pelvis_rear_pad', pelvisRearGeo, matSuit);
    pelvisRear.position.set(0, 0.03 * S, -pelvisD * 0.44);
    trunk.hipsPivot.add(pelvisRear);
    pelvisRearGeo.dispose();

    // Base torso + plugsuit + chest cuirass + waist belt
    const torsoMesh = markNamedPart(makeMesh('pilot_torso', torsoSpec.makeTorsoGeo(), matUnder));
    trunk.torsoPivot.add(torsoMesh);

    const plugsuitGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.95, { clearance: 0.010 * S, thickness: 0.014 * S, hemFlare: 0.014 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pilot_plugsuit', plugsuitGeo, matSuit)));
    plugsuitGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('pilot_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('pilot_waist_belt', beltGeo, matUnder));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('pilot_belt_buckle', makeRoundedBox(0.068 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const beltLed = makeMesh('pilot_belt_led', makeRoundedBox(0.038 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4), matCore, false);
    beltLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(beltLed);

    // Neural-sync chest core pivot
    const coreSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.006 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreSurf[0], trunk.toUpperTorsoY(coreSurf[1]), coreSurf[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreBezelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.010 * S], [0.032 * S, 0.020 * S], [0, 0.020 * S]], 16);
    const coreBezel = makeMesh('pilot_core_bezel', coreBezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0, -0.006 * S);
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCapGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.010 * S, 16);
    const coreCap = markNamedPart(makeMesh('pilot_core_lens', coreCapGeo, matCore, false));
    coreCap.rotation.x = Math.PI * 0.5;
    coreCap.position.set(0, 0, 0.014 * S);
    corePivot.add(coreCap);
    coreCapGeo.dispose();
    mountSurfaceDecal('pilot_core_decal', coreCap, decalCore, [0.044 * S, 0.044 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    // Sculpted flight collar around neck
    const collarGeo = makeLatheProfile([
        [0.064 * S, 0], [0.088 * S, 0.008 * S], [0.092 * S, 0.034 * S],
        [0.078 * S, 0.056 * S], [0.066 * S, 0.052 * S], [0.062 * S, 0.010 * S], [0.064 * S, 0]
    ], 18);
    const collarMesh = makeMesh('pilot_neck_collar', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const latch = makeMesh(`collar_latch_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4), matTrim);
        latch.position.set(sgn * 0.062 * S, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0.064 * S);
        trunk.upperTorsoHost.add(latch);
    }

    // Hero Asymmetry 1: Diagonal flight harness strap + chest comm beacon + right hip tactical pouch
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.15, 0.016 * S);
    const harnessGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.011 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('pilot_flight_harness', harnessGeo, matUnder));
    harnessGeo.dispose();

    const claspSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.42, 0.016 * S);
    const claspMesh = makeMesh('pilot_harness_clasp', makeRoundedBox(0.038 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.4), matTrim);
    claspMesh.position.set(claspSurf[0], trunk.toUpperTorsoY(claspSurf[1]), claspSurf[2]);
    claspMesh.rotation.set(0, 0.35, -0.32);
    trunk.upperTorsoHost.add(claspMesh);

    const beaconLed = makeMesh('pilot_chest_beacon', makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.003 * S, 2, 2.4), matCore, false);
    beaconLed.position.set(claspSurf[0] + 0.004 * S, trunk.toUpperTorsoY(claspSurf[1] + 0.010 * S), claspSurf[2] + 0.010 * S);
    trunk.upperTorsoHost.add(beaconLed);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.54, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('pilot_hip_pouch_r', pouchGeo, matArmor));
    hipPouch.position.set(pouchPos[0] - 0.012 * S, pouchPos[1], pouchPos[2]);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlap = makeMesh('pilot_hip_pouch_flap', makeRoundedBox(0.062 * S, 0.032 * S, 0.076 * S, 0.008 * S, 2, 2.4), matSuit);
    pouchFlap.position.set(pouchPos[0] - 0.012 * S, pouchPos[1] + 0.032 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchFlap);

    // Back-View Focal Anchor: Dorsal neural spine housing + twin gimbaled micro-thrusters
    const backSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.002 * S);
    const packZ = backSurf[2] - L.backPackD * 0.42;
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backPackW, L.backPackH, L.backPackD, 0.020 * S, 2, 2.4, 1.06), 0.12);
    const backPack = markNamedPart(makeMesh('dorsal_spine_housing', backPackGeo, matArmor));
    backPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    mountSurfaceDecal('dorsal_unit_decal', backPack, decalBackUnit, [L.backPackW * 0.72, L.backPackH * 0.46], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.035 * S]
    });

    for (let i = 0; i < 3; i++) {
        const sy = packY - 0.08 * S + i * 0.044 * S;
        const spineNode = makeMesh(`spine_node_${i + 1}`, makeRoundedBox(0.052 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
        spineNode.position.set(0, sy, packZ - L.backPackD * 0.50);
        trunk.upperTorsoHost.add(spineNode);
        const spineLed = makeMesh(`spine_led_${i + 1}`, makeRoundedBox(0.024 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4), matCore, false);
        spineLed.position.set(0, sy, packZ - L.backPackD * 0.56);
        trunk.upperTorsoHost.add(spineLed);
    }

    let thrusterLPivot = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tX = sgn * (L.backPackW * 0.48 + 0.032 * S);
        const tY = packY - 0.02 * S;
        const tZ = packZ - 0.012 * S;
        makeStrutBetween(`thruster_arm_${side}`, [sgn * L.backPackW * 0.32, tY + 0.01 * S, packZ], [tX, tY, tZ], 0.016 * S, matMetal, { embed: 0.018 * S, parent: trunk.upperTorsoHost });
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [tX, tY, tZ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        });
        if (side === 'l') thrusterLPivot = tPivot;
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [-0.28, 0, sgn * 0.14] });
        const podGeo = makeLatheProfile([
            [0, 0.055 * S], [0.028 * S, 0.048 * S], [0.036 * S, 0.018 * S],
            [0.030 * S, -0.042 * S], [0.038 * S, -0.072 * S], [0.026 * S, -0.072 * S], [0, -0.056 * S]
        ], 14);
        const podMesh = makeMesh(`thruster_pod_${side}`, podGeo, matMetal);
        tOffset.add(podMesh);
        podGeo.dispose();

        const nozzleGlow = makeMesh(`thruster_glow_${side}`, new THREE.CylinderGeometry(0.022 * S, 0.016 * S, 0.018 * S, 12), matCore, false);
        nozzleGlow.position.set(0, -0.062 * S, 0);
        tOffset.add(nozzleGlow);
    }

    // Neck & Vinyl Chibi Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('pilot_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.024 * S, 10, 8), matBlush, false);
        blush.scale.set(1.35, 0.65, 0.35);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.001 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity', accentColor: coreHex
    });

    // Headgear: Open/Sealed Flight Helmet + Hinged Visor OR Neural Interface Headset
    if (headgearStyle === 'open_visor' || headgearStyle === 'sealed_visor') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { underHelmet: true, hasAhoge: false });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'open_face',
            expand: 1.13, crownExpand: 1.15, sideExpand: 1.13, backExpand: 1.15,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -34,
            browPeak: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('pilot_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Helmet crown aero fin for top-down & 3/4 silhouette
        const finPts = [[-0.08 * S, 0], [0.06 * S, 0], [0.03 * S, 0.042 * S], [-0.07 * S, 0.032 * S]];
        const finGeo = makeBeveledExtrude(finPts, 0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const crownFin = makeMesh('helmet_crown_fin', finGeo, matSuit);
        crownFin.position.set(0, L.headH * 0.96, -0.01 * S);
        trunk.headPivot.add(crownFin);
        finGeo.dispose();

        // Twin ear comm pods + asymmetric left comms antenna
        for (const sgn of [-1, 1]) {
            const earGeo = makeLatheProfile([[0, 0], [0.048 * S, 0.004 * S], [0.046 * S, 0.024 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 14);
            const earPod = makeMesh(`helmet_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSuit);
            earPod.rotation.z = -sgn * Math.PI * 0.5;
            earPod.position.set(sgn * L.headRx * 1.10, L.headH * 0.46, -0.005 * S);
            trunk.headPivot.add(earPod);
            earGeo.dispose();

            const earRing = makeMesh(`helmet_ear_ring_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.012 * S, 12), matMetal);
            earRing.rotation.z = Math.PI * 0.5;
            earRing.position.set(sgn * (L.headRx * 1.10 + 0.030 * S), L.headH * 0.46, -0.005 * S);
            trunk.headPivot.add(earRing);
        }

        const antPts = [
            [L.headRx * 1.18, L.headH * 0.48, -0.01 * S],
            [L.headRx * 1.24, L.headH * 0.68, -0.03 * S],
            [L.headRx * 1.20, L.headH * 0.96, -0.06 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.009 * S, 0.006 * S, 0.004 * S], 10, 8);
        trunk.headPivot.add(makeMesh('helmet_antenna_l', antGeo, matMetal));
        antGeo.dispose();

        const antTip = makeMesh('helmet_antenna_tip', new THREE.SphereGeometry(0.011 * S, 10, 8), matCore, false);
        antTip.position.set(antPts[2][0], antPts[2][1], antPts[2][2]);
        trunk.headPivot.add(antTip);

        // Hinged conformal visor
        const visorPivotRel = [0, 0.018 * S, 0.008 * S];
        const isOpen = headgearStyle === 'open_visor';
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [visorPivotRel[0], L.headH * 0.46 + visorPivotRel[1], visorPivotRel[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-62, 4] }, defaultOpenRatio: isOpen ? 1 : 0
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [isOpen ? -0.92 : 0, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: isOpen ? 'riot_shield' : 'tactical_armored',
            pivotOrigin: visorPivotRel
        });
        const visorMesh = markNamedPart(makeMesh('pilot_visor', visorGeo, matVisor, false));
        visorOffset.add(visorMesh);
        visorGeo.dispose();
    } else {
        const hairFull = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hairFull.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairFull.group);

        const bandPts = [-82, -55, -28, 0, 28, 55, 82].map((az) => {
            const el = 90 - Math.abs(az) * 0.82;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.032 * S);
            return [p[0], p[1] + L.headH * 0.46, p[2]];
        });
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.45 });
        trunk.headPivot.add(markNamedPart(makeMesh('neural_headband', bandGeo, matArmor)));
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pClip = evalVinylHeadPoint(L.headH, sgn * 76, 18, 0.030 * S);
            const clipMesh = makeMesh(`neural_clip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.048 * S, 0.056 * S, 0.008 * S, 2, 2.4), matSuit);
            clipMesh.position.set(pClip[0], pClip[1] + L.headH * 0.46, pClip[2]);
            clipMesh.rotation.set(0, sgn * 0.25, -sgn * 0.18);
            trunk.headPivot.add(clipMesh);

            const clipLed = makeMesh(`neural_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.4), matCore, false);
            clipLed.position.set(pClip[0] + sgn * 0.012 * S, pClip[1] + L.headH * 0.46, pClip[2]);
            trunk.headPivot.add(clipLed);
        }

        const micBase = evalVinylHeadPoint(L.headH, 76, 10, 0.032 * S);
        const micTip = evalVinylHeadPoint(L.headH, 24, -22, 0.034 * S);
        const micPts = [
            [micBase[0], micBase[1] + L.headH * 0.46, micBase[2]],
            [(micBase[0] + micTip[0]) * 0.55 + 0.018 * S, (micBase[1] + micTip[1]) * 0.5 + L.headH * 0.46, (micBase[2] + micTip[2]) * 0.5 + 0.025 * S],
            [micTip[0], micTip[1] + L.headH * 0.46, micTip[2]]
        ];
        const micGeo = makeTaperedTube(micPts, 0.0055 * S, 10, 6);
        trunk.headPivot.add(makeMesh('comms_boom_l', micGeo, matMetal));
        micGeo.dispose();
    }

    // Skinned Arms, Gauntlets, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bicepCuff = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.34, yEndFrac: 0.68, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.upperAttachFrame.add(makeMesh(`bicep_band_${side}`, bicepCuff, matArmor));
        bicepCuff.dispose();

        const gauntletGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_${side}`, gauntletGeo, matArmor));
        gauntletGeo.dispose();

        const wristLed = makeMesh(`wrist_led_${side}`, makeRoundedBox(0.018 * S, 0.044 * S, 0.018 * S, 0.004 * S, 2, 2.4), matCore, false);
        wristLed.position.set(sgn * 0.052 * S, -L.lowerArmLen * 0.55, 0.012 * S);
        arm.lowerAttachFrame.add(wristLed);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matUnder, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matArmor);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(pW * 0.65, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.4), matSuit);
            pTrim.position.set(sgn * (pW * 0.34), 0.036 * S, 0);
            pTrim.rotation.z = -sgn * 0.34;
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const finMesh = makeMesh(`pauldron_fin_${side}`, makeRoundedBox(0.024 * S, 0.095 * S, 0.068 * S, 0.006 * S, 2, 2.4, 0.72), matMetal);
                finMesh.position.set(sgn * (pW * 0.54), 0.068 * S, -0.01 * S);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
            }
        }
    }

    // Skinned Legs, Thigh Cuffs, Knee Pads & Flight Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuff_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneePad = makeMesh(`knee_pad_${side}`, makeRoundedBox(0.072 * S, 0.074 * S, 0.038 * S, 0.012 * S, 2, 2.4), matMetal);
        kneePad.position.set(0, -0.022 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matUnder, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Sockets & Analytical Capsule Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packZ - L.backPackD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.85), trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0, -0.075 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    addAutoCollider(animGroup, { name: 'col_pilot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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