// Asset: rocket_launcher_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Heavy Ordnance Specialist with Conformal Ballistic Armor, Hinged Visor & Spare Rocket Backpack

export const meta = {
    id: 'rocket_launcher_trooper',
    name: 'Rocket Launcher Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'heavy_ordnance'],
    sceneTags: ['character', 'trooper', 'scifi', 'military', 'rocket', 'heavy_ordnance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'od_vanguard', options: ['od_vanguard', 'arctic_recon', 'hazard_corps'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'combat_visor', options: ['combat_visor', 'eva_sealed', 'open_comms'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'OD Vanguard', values: { colorway: 'od_vanguard', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'combat_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Spotter', values: { colorway: 'arctic_recon', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'open_comms', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'hazard_corps', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'eva_sealed', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'od_vanguard', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'eva_sealed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Commando', values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 3, headgearStyle: 'open_comms', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shoulder_rocket_launcher', 'anti_armor_warhead', 'tactical_ammo_crate', 'mobile_missile_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, makeHelmetShell, makeHelmetVisor,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['od_vanguard', 'arctic_recon', 'hazard_corps'], 'od_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['combat_visor', 'eva_sealed', 'open_comms'], 'combat_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        od_vanguard: { armor: '#4B6344', bdu: '#354234', webbing: '#5A3E28', rubber: '#2B3038', metal: '#9BA6B2', trim: '#D4A24C', skin: '#F4C6A8', hair: '#2A2D36', visor: '#1C2E3D', optic: '#FF9E2C', warhead: '#C93B4B' },
        arctic_recon: { armor: '#D6E0EA', bdu: '#475568', webbing: '#364150', rubber: '#262C36', metal: '#B4C2D0', trim: '#E06D38', skin: '#F2C3A6', hair: '#323844', visor: '#1A3447', optic: '#00E5FF', warhead: '#D95338' },
        hazard_corps: { armor: '#C98A2C', bdu: '#333942', webbing: '#4A3628', rubber: '#23272E', metal: '#A6B0BC', trim: '#C93B4B', skin: '#EAB998', hair: '#24272E', visor: '#26202E', optic: '#FF3B6B', warhead: '#2E333B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.od_vanguard;
    const opticHex = resolveHex(accentColor, pal.optic);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.35 * S * buildWidth, torsoD: 0.25 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        packW: 0.25 * S * buildWidth, packH: 0.32 * S, packD: 0.14 * S,
        rTube: 0.044 * S, tubeLen: 0.44 * S
    });

    const matArmor = makeMat('mat_trooper_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.24, microKind: 'panel_lines' });
    const matBdu = makeMat('mat_trooper_bdu', 'cloth_accent', { color: pal.bdu, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matWebbing = makeMat('mat_trooper_webbing', 'secondary_trim', { color: pal.webbing, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_trooper_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_trooper_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matTrim = makeMat('mat_trooper_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86 });
    const matWarhead = makeMat('mat_trooper_warhead', 'primary_surface', { color: pal.warhead, roughness: 0.38, metalness: 0.18 });
    const matSkin = makeMat('mat_trooper_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_trooper_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_trooper_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matVisor = makeMat('mat_trooper_visor', 'glass_clear', { color: pal.visor, roughness: 0.10, metalness: 0.38, clearcoat: 0.85, clearcoatRoughness: 0.08 });
    const matOptic = makeMat('mat_trooper_optic', 'emissive_core', {
        color: opticHex, roughness: 0.12, metalness: 0.10,
        emissive: opticHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: opticHex, dayEmissiveIntensity: 0.25, nightEmissive: opticHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalHazard = makeCanvasDecal('decal_trooper_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6B84C';
        const stripeW = w * 0.18;
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 1.6, h);
            ctx.lineTo(i * stripeW * 1.6 + stripeW, h);
            ctx.lineTo(i * stripeW * 1.6 + stripeW + h * 0.55, 0);
            ctx.lineTo(i * stripeW * 1.6 + h * 0.55, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.08, h * 0.26, w * 0.84, h * 0.48);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORD-07', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.08, transparent: false });

    const decalUnit = makeCanvasDecal('decal_trooper_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#262C36';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2F5F8';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.64, h * 0.44);
        ctx.lineTo(w * 0.57, h * 0.44);
        ctx.lineTo(w * 0.57, h * 0.76);
        ctx.lineTo(w * 0.43, h * 0.76);
        ctx.lineTo(w * 0.43, h * 0.44);
        ctx.lineTo(w * 0.36, h * 0.44);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.od_vanguard;
        const oHex = rHex(applied.accentColor, p.optic);
        if (matByName.mat_trooper_armor) matByName.mat_trooper_armor.color.set(p.armor);
        if (matByName.mat_trooper_bdu) matByName.mat_trooper_bdu.color.set(p.bdu);
        if (matByName.mat_trooper_webbing) matByName.mat_trooper_webbing.color.set(p.webbing);
        if (matByName.mat_trooper_rubber) matByName.mat_trooper_rubber.color.set(p.rubber);
        if (matByName.mat_trooper_metal) matByName.mat_trooper_metal.color.set(p.metal);
        if (matByName.mat_trooper_trim) matByName.mat_trooper_trim.color.set(p.trim);
        if (matByName.mat_trooper_warhead) matByName.mat_trooper_warhead.color.set(p.warhead);
        if (matByName.mat_trooper_visor) matByName.mat_trooper_visor.color.set(p.visor);
        if (matByName.mat_trooper_optic) {
            matByName.mat_trooper_optic.color.set(oHex);
            setDayEmissive(matByName.mat_trooper_optic, oHex, 0.25);
            setNightEmissive(matByName.mat_trooper_optic, oHex, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.040 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBdu);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const groinGuardGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.045 * S, 0.014 * S, 2, 2.4, 0.82);
    const groinGuard = makeMesh('armor_groin_guard', groinGuardGeo, matArmor);
    groinGuard.position.set(0, 0.015 * S, Math.max(hipSlice.rz, 0.105 * S) + 0.004 * S);
    trunk.hipsPivot.add(groinGuard);
    groinGuardGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('trooper_torso', torsoSpec.makeTorsoGeo(), matBdu));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trooper_bdu_vest', tunicGeo, matBdu)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.009 * S, thickness: 0.022 * S });
    const cuirassMesh = markNamedPart(makeMesh('trooper_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trooper_utility_belt', beltGeo, matWebbing)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('trooper_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    // Recessed chest telemetry core (core_pivot)
    const chestFrontPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.006 * S);
    const chestHousingGeo = makeRecessedPanel(0.115 * S, 0.082 * S, 0.032 * S, 0.014 * S, 0.014 * S, 0.006 * S, { face: '+z' });
    const chestHousing = makeMesh('chest_telemetry_housing', chestHousingGeo, matRubber);
    chestHousing.position.set(0, trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2] + 0.006 * S);
    trunk.upperTorsoHost.add(chestHousing);
    chestHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(chestFrontPt[1]), chestFrontPt[2] + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const coreGeo = makeRoundedBox(0.058 * S, 0.034 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    corePivot.add(markNamedPart(makeMesh('chest_telemetry_core', coreGeo, matOptic, false)));
    coreGeo.dispose();

    if (pauldronsTier >= 3) {
        for (const sgn of [-1, 1]) {
            const eraPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, sgn * 0.42, 0.008 * S);
            const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.3), 0.10);
            const eraPlate = makeMesh(`chest_era_block_${sgn > 0 ? 'l' : 'r'}`, eraGeo, matTrim);
            eraPlate.position.set(eraPt[0], trunk.toUpperTorsoY(eraPt[1]), eraPt[2]);
            eraPlate.rotation.set(0, sgn * 0.34, 0);
            trunk.upperTorsoHost.add(eraPlate);
            eraGeo.dispose();
        }
    }

    // Hero Asymmetry 1: Cross-chest ordnance bandolier with 3 mini warhead grenades
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.85, 0.014 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.014 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('ordnance_bandolier', bandolierGeo, matWebbing)));
    bandolierGeo.dispose();

    const rGrenade = 0.017 * S;
    const grenadeGeo = makeLatheProfile([
        [0, 0], [rGrenade * 0.85, 0], [rGrenade, 0.012 * S], [rGrenade, 0.048 * S],
        [rGrenade * 0.72, 0.068 * S], [0, 0.078 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.24;
        const gY = L.torsoH * (0.78 - u * 0.56);
        const gAz = 0.58 - u * 1.18;
        const gPos = torsoSpec.evalOuterSurfaceAt(gY, gAz, 0.028 * S);
        const gren = makeMesh(`bandolier_grenade_${i + 1}`, grenadeGeo, i === 1 ? matWarhead : matTrim);
        gren.position.set(gPos[0], gPos[1], gPos[2]);
        gren.rotation.set(0.18, gAz, -0.52);
        trunk.torsoPivot.add(gren);
    }
    grenadeGeo.dispose();

    // Hero Asymmetry 2: Left hip heavy ammo pouch & right rear utility canister
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.52, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.092 * S, 0.088 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_ammo_pouch_l', pouchGeo, matWebbing));
    hipPouch.position.set(pouchPos[0] + 0.012 * S, pouchPos[1] - 0.01 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const canisterPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.68, 0.014 * S);
    const canisterGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.012 * S], [0.030 * S, 0.072 * S],
        [0.018 * S, 0.082 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const hipCanister = makeMesh('hip_flare_canister_r', canisterGeo, matMetal);
    hipCanister.position.set(canisterPos[0], canisterPos[1] - 0.04 * S, canisterPos[2]);
    trunk.torsoPivot.add(hipCanister);
    canisterGeo.dispose();

    // Hero Asymmetry 3: Right-shoulder launcher stabilizer rail & targeting laser pod
    const cradleGeo = makeRoundedBox(0.078 * S, 0.036 * S, 0.145 * S, 0.008 * S, 2, 2.3);
    const shoulderCradle = markNamedPart(makeMesh('shoulder_launcher_cradle_r', cradleGeo, matMetal));
    shoulderCradle.position.set(-L.shoulderHalfW * 0.78, trunk.toUpperTorsoY(L.torsoH + 0.008 * S), -0.01 * S);
    trunk.upperTorsoHost.add(shoulderCradle);
    cradleGeo.dispose();

    const laserPodGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.076 * S, 0.010 * S, 2, 2.4);
    const laserPod = makeMesh('shoulder_target_pod_r', laserPodGeo, matArmor);
    laserPod.position.set(-L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.torsoH + 0.040 * S), 0.022 * S);
    trunk.upperTorsoHost.add(laserPod);
    laserPodGeo.dispose();

    const laserLensGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8);
    laserLensGeo.rotateX(Math.PI * 0.5);
    const laserLens = makeMesh('shoulder_target_lens', laserLensGeo, matOptic, false);
    laserLens.position.set(-L.shoulderHalfW * 0.82, trunk.toUpperTorsoY(L.torsoH + 0.040 * S), 0.058 * S);
    trunk.upperTorsoHost.add(laserLens);
    laserLensGeo.dispose();

    // Back-View Focal Anchor: Armored Rocket Ordnance Backpack + Spare Rocket Tubes + Recoil Thrusters
    const backZ = -L.torsoD * 0.52;
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const packBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.35, 0.94), 0.10);
    const packBody = markNamedPart(makeMesh('ordnance_backpack_body', packBodyGeo, matArmor));
    packBody.position.set(0, packY, backZ - L.packD * 0.42);
    trunk.upperTorsoHost.add(packBody);
    packBodyGeo.dispose();

    const packVentGeo = makeRecessedPanel(L.packW * 0.68, L.packH * 0.36, 0.028 * S, 0.012 * S, 0.014 * S, 0.005 * S, { face: '-z' });
    const packVent = makeMesh('ordnance_backpack_vent', packVentGeo, matRubber);
    packVent.position.set(0, packY - L.packH * 0.22, backZ - L.packD * 0.88);
    trunk.upperTorsoHost.add(packVent);
    packVentGeo.dispose();

    mountSurfaceDecal('decal_pack_hazard', packBody, decalHazard, [L.packW * 0.72, L.packH * 0.24], {
        face: '-z', surfaceOffset: 0.005, offsetUV: [0, L.packH * 0.28]
    });

    const tubeCount = pauldronsTier >= 3 ? 3 : 2;
    const tubeGeo = makeLatheProfile([
        [0, -L.tubeLen * 0.5], [L.rTube * 1.12, -L.tubeLen * 0.5], [L.rTube * 1.12, -L.tubeLen * 0.42],
        [L.rTube, -L.tubeLen * 0.40], [L.rTube, L.tubeLen * 0.36],
        [L.rTube * 1.14, L.tubeLen * 0.38], [L.rTube * 1.14, L.tubeLen * 0.46], [0, L.tubeLen * 0.46]
    ], 12);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.84, 0], [L.rTube * 0.82, 0.036 * S],
        [L.rTube * 0.48, 0.082 * S], [0, 0.105 * S]
    ], 12);
    const nozzleGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rTube * 1.18, -0.042 * S], [L.rTube * 0.78, 0], [0, 0]
    ], 10);

    for (let i = 0; i < tubeCount; i++) {
        const frac = tubeCount === 2 ? (i === 0 ? -0.5 : 0.5) : (i - 1);
        const tx = frac * (L.rTube * 2.35);
        const tz = backZ - L.packD * 0.94 - (tubeCount === 3 && i === 1 ? 0.028 * S : 0);
        const ty = packY + 0.05 * S;

        const tubeMesh = markNamedPart(makeMesh(`spare_rocket_tube_${i + 1}`, tubeGeo, matMetal));
        tubeMesh.position.set(tx, ty, tz);
        tubeMesh.rotation.set(0.08, 0, 0);
        trunk.upperTorsoHost.add(tubeMesh);

        const tipMesh = makeMesh(`spare_rocket_warhead_${i + 1}`, warheadGeo, matWarhead);
        tipMesh.position.set(tx, ty + L.tubeLen * 0.44, tz + 0.015 * S);
        tipMesh.rotation.set(0.08, 0, 0);
        trunk.upperTorsoHost.add(tipMesh);

        const nozMesh = makeMesh(`spare_rocket_nozzle_${i + 1}`, nozzleGeo, matRubber);
        nozMesh.position.set(tx, ty - L.tubeLen * 0.49, tz - 0.018 * S);
        nozMesh.rotation.set(0.08, 0, 0);
        trunk.upperTorsoHost.add(nozMesh);
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    nozzleGeo.dispose();

    const clampBandGeo = makeRoundedBox(L.packW * 0.96, 0.036 * S, 0.068 * S, 0.008 * S, 2, 2.3);
    for (const [idx, cy] of [packY + 0.10 * S, packY - 0.08 * S].entries()) {
        const band = makeMesh(`rocket_rack_clamp_${idx + 1}`, clampBandGeo, matTrim);
        band.position.set(0, cy, backZ - L.packD * 0.86);
        trunk.upperTorsoHost.add(band);
    }
    clampBandGeo.dispose();

    // Articulated Recoil-Stabilizer Thrusters on backpack flanks
    let thrusterLPivot = null;
    const thrustGeo = makeLatheProfile([
        [0, -0.055 * S], [0.032 * S, -0.055 * S], [0.022 * S, 0], [0.028 * S, 0.022 * S], [0, 0.026 * S]
    ], 10);
    const thrustGlowGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.012 * S, 8);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
            sgn * (L.packW * 0.52), packY - L.packH * 0.34, backZ - L.packD * 0.52
        ], {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        });
        if (side === 'l') thrusterLPivot = tPivot;
        const tMesh = makeMesh(`recoil_thruster_${side}`, thrustGeo, matMetal);
        tMesh.rotation.set(0.32, 0, -sgn * 0.16);
        tPivot.add(tMesh);
        const tGlow = makeMesh(`recoil_thruster_glow_${side}`, thrustGlowGeo, matOptic, false);
        tGlow.position.set(sgn * 0.008 * S, -0.048 * S, -0.016 * S);
        tGlow.rotation.set(0.32, 0, -sgn * 0.16);
        tPivot.add(tGlow);
    }
    thrustGeo.dispose();
    thrustGlowGeo.dispose();

    // Neck bridge + sculpted armored neck collar
    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const rCollar = 0.074 * S;
    const collarGeo = makeLatheProfile([
        [0, 0], [rCollar * 1.15, 0], [rCollar * 1.24, 0.022 * S], [rCollar * 1.05, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const collarMesh = makeMesh('armor_neck_collar', collarGeo, matRubber);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Face & Headgear
    const headMesh = markNamedPart(makeMesh('trooper_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    if (headgearStyle !== 'eva_sealed') {
        const rEye = 0.062 * L.headH;
        const blushGeo = new THREE.SphereGeometry(0.026 * L.headH, 8, 6);
        blushGeo.scale(1.4, 0.72, 0.45);
        for (const sgn of [-1, 1]) {
            const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
                radius: rEye, irisColor: opticHex, showLash: roleProfile.showLash, showEyelid: true, skinMat: matSkin
            });
            snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
            const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
            snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        }
        blushGeo.dispose();
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
            headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
        });
    } else {
        buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
            skin: matSkin, vocoderFrame: matRubber, vocoderGlow: matOptic
        }, {
            headH: L.headH, noseStyle: 'none', mouthStyle: 'visor_vocoder'
        });
    }

    if (headgearStyle === 'combat_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.022 * S, crownExpand: 0.028 * S, sideExpand: 0.022 * S, backExpand: 0.026 * S,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 24, faceBotElevDeg: -22, browOverhang: 0.020 * S, napeFlare: 0.014 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('trooper_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const vOrigin = [0, 0.036 * S, 0.016 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + vOrigin[1], vOrigin[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: vOrigin });
        visorPivot.add(markNamedPart(makeMesh('trooper_combat_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        // Asymmetric left rangefinder antenna
        const rfPt = evalVinylHeadPoint(L.headH, 86, 12, 0.036 * S);
        const rfHousingGeo = makeRoundedBox(0.034 * S, 0.056 * S, 0.054 * S, 0.008 * S, 2, 2.4);
        const rfHousing = makeMesh('helmet_rangefinder_base', rfHousingGeo, matRubber);
        rfHousing.position.set(rfPt[0], L.headH * 0.46 + rfPt[1], rfPt[2]);
        trunk.headPivot.add(rfHousing);
        rfHousingGeo.dispose();

        const antGeo = makeTaperedTube([[0, 0, 0], [0.006 * S, 0.14 * S, -0.015 * S]], [0.008 * S, 0.004 * S], 8, 6);
        const antMesh = makeMesh('helmet_comm_antenna', antGeo, matMetal);
        antMesh.position.set(rfPt[0] + 0.012 * S, L.headH * 0.46 + rfPt[1] + 0.02 * S, rfPt[2]);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();

        mountSurfaceDecal('decal_helm_badge', helmMesh, decalUnit, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, L.headH * 0.24]
        });
    } else if (headgearStyle === 'eva_sealed') {
        const helmCfg = {
            style: 'eva_helmet', expand: 0.026 * S, crownExpand: 0.032 * S, sideExpand: 0.026 * S, backExpand: 0.030 * S,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -30
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('trooper_eva_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const vOrigin = [0, 0.030 * S, 0.012 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + vOrigin[1], vOrigin[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', pivotOrigin: vOrigin });
        visorPivot.add(markNamedPart(makeMesh('trooper_eva_visor', visorGeo, matVisor)));
        visorGeo.dispose();

        const earPodGeo = makeLatheProfile([[0, -0.02 * S], [0.038 * S, -0.02 * S], [0.044 * S, 0.006 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]], 10);
        for (const sgn of [-1, 1]) {
            const ePt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.038 * S);
            const pod = makeMesh(`eva_ear_pod_${sgn > 0 ? 'l' : 'r'}`, earPodGeo, matRubber);
            pod.position.set(ePt[0], L.headH * 0.46 + ePt[1], ePt[2]);
            pod.rotation.set(0, 0, -sgn * Math.PI * 0.5);
            trunk.headPivot.add(pod);
        }
        earPodGeo.dispose();

        const antPt = evalVinylHeadPoint(L.headH, 92, 16, 0.046 * S);
        const antGeo = makeTaperedTube([[0, 0, 0], [0.008 * S, 0.16 * S, -0.022 * S]], [0.009 * S, 0.004 * S], 8, 6);
        const antMesh = makeMesh('eva_comm_mast', antGeo, matTrim);
        antMesh.position.set(antPt[0], L.headH * 0.46 + antPt[1], antPt[2]);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        // Tactical comms headset over crown (az ±90 over el 90)
        const bandPts = [
            evalVinylHeadPoint(L.headH, 90, 4, 0.028 * S),
            evalVinylHeadPoint(L.headH, 90, 48, 0.034 * S),
            evalVinylHeadPoint(L.headH, 0, 90, 0.038 * S),
            evalVinylHeadPoint(L.headH, -90, 48, 0.034 * S),
            evalVinylHeadPoint(L.headH, -90, 4, 0.028 * S)
        ];
        const bandGeo = makeTaperedTube(bandPts, 0.015 * S, 16, 8, { profile: 'strap', aspect: 0.45 });
        const bandMesh = markNamedPart(makeMesh('comms_headband', bandGeo, matRubber));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const cupGeo = makeRoundedBox(0.034 * S, 0.088 * S, 0.072 * S, 0.012 * S, 2, 2.4);
        for (const sgn of [-1, 1]) {
            const cPt = evalVinylHeadPoint(L.headH, sgn * 90, -4, 0.022 * S);
            const cup = makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matArmor);
            cup.position.set(cPt[0], L.headH * 0.46 + cPt[1], cPt[2]);
            trunk.headPivot.add(cup);
        }
        cupGeo.dispose();

        const micStart = evalVinylHeadPoint(L.headH, 88, -14, 0.034 * S);
        const micMid = evalVinylHeadPoint(L.headH, 52, -26, 0.044 * S);
        const micEnd = evalVinylHeadPoint(L.headH, 16, -32, 0.036 * S);
        const micGeo = makeTaperedTube([micStart, micMid, micEnd], [0.007 * S, 0.006 * S, 0.010 * S], 10, 6);
        const micMesh = makeMesh('comms_boom_mic', micGeo, matRubber);
        micMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(micMesh);
        micGeo.dispose();
    }

    // Arms, Bracers, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBdu, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        if (side === 'l') {
            const wristHudGeo = makeRoundedBox(0.038 * S, 0.058 * S, 0.016 * S, 0.006 * S, 2, 2.4);
            const wristHud = makeMesh('wrist_targeting_pad_l', wristHudGeo, matRubber);
            wristHud.position.set(0.056 * S, -L.lowerArmLen * 0.56, 0.014 * S);
            wristHud.rotation.set(0, Math.PI * 0.35, 0);
            arm.lowerAttachFrame.add(wristHud);
            wristHudGeo.dispose();

            const wristGlowGeo = makeRoundedBox(0.026 * S, 0.040 * S, 0.008 * S, 0.003 * S, 2, 2.4);
            const wristGlow = makeMesh('wrist_targeting_screen_l', wristGlowGeo, matOptic, false);
            wristGlow.position.set(0.062 * S, -L.lowerArmLen * 0.56, 0.016 * S);
            wristGlow.rotation.set(0, Math.PI * 0.35, 0);
            arm.lowerAttachFrame.add(wristGlow);
            wristGlowGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.145 * S * (0.92 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.026 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.42, 0.026 * S, pH * 0.72, 0.008 * S, 2, 2.3);
                const trimPlate = makeMesh(`pauldron_blast_rib_${side}`, trimGeo, matTrim);
                trimPlate.position.set(sgn * (pW * 0.44), 0.050 * S, 0);
                trimPlate.rotation.set(0, 0, -sgn * 0.42);
                pPivot.add(trimPlate);
                trimGeo.dispose();
            }
        }
    }

    // Legs, Armored Knee Pads & Heavy Combat Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBdu, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.086 * S, 0.020 * S, 18 / S, 10 / S, { oval: 0.78 }), 0.10);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matArmor);
        kneePad.position.set(0, -0.012 * S, 0.064 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const thighPlateGeo = makeRoundedBox(0.032 * S, 0.11 * S, 0.082 * S, 0.010 * S, 2, 2.4);
            const thighPlate = makeMesh('thigh_holster_plate_r', thighPlateGeo, matWebbing);
            thighPlate.position.set(-0.072 * S, -L.upperLegLen * 0.52, 0.008 * S);
            leg.upperAttachFrame.add(thighPlate);
            thighPlateGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matWebbing, sole: matRubber, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, backZ - L.packD * 0.92], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [
        -L.shoulderHalfW * 0.78, trunk.toUpperTorsoY(L.torsoH + 0.048 * S), 0.01 * S
    ], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0.008 * S, -0.056 * S, -0.020 * S], [Math.PI * 0.5, 0, 0], {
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