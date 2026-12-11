// Asset: tesla_coil_trooper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Role: scifi_trooper
// Features: Sealed EVA/Combat Tesla Helmet, Dorsal Coil Towers, Recessed Chest Core, 6-Channel Morphs

export const meta = {
    id: 'tesla_coil_trooper',
    name: 'Tesla Coil Trooper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'scifi', 'trooper', 'tesla', 'electric', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_arc', options: ['cobalt_arc', 'copper_volt', 'obsidian_surge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tesla_dome', options: ['tesla_dome', 'combat_visor', 'open_goggles'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Arc Trooper', values: { colorway: 'cobalt_arc', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'tesla_dome', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Technician', values: { colorway: 'cobalt_arc', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'open_goggles', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Overcharge', values: { colorway: 'copper_volt', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'tesla_dome', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Surge', values: { colorway: 'obsidian_surge', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'combat_visor', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Shock Recon', values: { colorway: 'copper_volt', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'combat_visor', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tesla_arc_rifle', 'high_voltage_power_pack', 'coil_turret_emplacement', 'dynamo_charge_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeLightningBoltGeo,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_arc', 'copper_volt', 'obsidian_surge'], 'cobalt_arc');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tesla_dome', 'combat_visor', 'open_goggles'], 'tesla_dome');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        cobalt_arc: { suit: '#2D4C7C', dark: '#2A303B', steel: '#A6B5C6', copper: '#D4884C', skin: '#F4C6A8', hair: '#262A34', arc: '#00E5FF', glass: '#8FD3F4' },
        copper_volt: { suit: '#3C5B54', dark: '#292D34', steel: '#B4C0CC', copper: '#D4A24C', skin: '#F2C1A0', hair: '#3B2820', arc: '#FF9E2C', glass: '#AEE6F8' },
        obsidian_surge: { suit: '#2E3440', dark: '#1E222A', steel: '#8B98A8', copper: '#B8764A', skin: '#EABCA0', hair: '#232732', arc: '#00E5FF', glass: '#7BC8EE' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.cobalt_arc;
    const arcHex = resolveHex(accentColor, pal.arc);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.375 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packW: 0.25 * S * (0.94 + pauldronsTier * 0.06),
        packH: 0.30 * S,
        packD: 0.145 * S,
        towerH: (pauldronsTier === 1 ? 0.24 : pauldronsTier === 2 ? 0.30 : 0.35) * S
    });

    const matSuit = makeMat('mat_suit_primary', 'primary_surface', { color: pal.suit, roughness: 0.72, metalness: 0.04, microKind: 'rubber' });
    const matDark = makeMat('mat_undersuit_dark', 'secondary_trim', { color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_armor_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matCopper = makeMat('mat_coil_copper', 'metal_hardware', { color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGlass = makeMat('mat_visor_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.56, depthWrite: false });
    const matArc = makeMat('mat_arc_core', 'emissive_core', {
        color: arcHex, roughness: 0.12, metalness: 0.10,
        emissive: arcHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: arcHex, dayEmissiveIntensity: 0.35, nightEmissive: arcHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matArc, { pulseHz: 2.2, pulseAmpRange: [0.65, 1.15] });

    const matGaugeDecal = makeCanvasDecal('mat_voltage_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#18202A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4884C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.8, Math.PI * 1.85);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 1.85, Math.PI * 2.2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('kV', cx, cy + r * 0.55, w * 0.45);
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.10, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_arc;
        const aHex = rHex(applied.accentColor, p.arc);
        if (matByName.mat_suit_primary) matByName.mat_suit_primary.color.set(p.suit);
        if (matByName.mat_undersuit_dark) matByName.mat_undersuit_dark.color.set(p.dark);
        if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
        if (matByName.mat_coil_copper) matByName.mat_coil_copper.color.set(p.copper);
        if (matByName.mat_visor_glass) matByName.mat_visor_glass.color.set(p.glass);
        if (matByName.mat_arc_core) {
            matByName.mat_arc_core.color.set(aHex);
            setDayEmissive(matByName.mat_arc_core, aHex, 0.35);
            setNightEmissive(matByName.mat_arc_core, aHex, 1.55);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('trooper_torso', torsoSpec.makeTorsoGeo(), matDark));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.022 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('trooper_insulated_coat', coatGeo, matSuit)));
    coatGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.93, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.020 * S });
    const cuirassMesh = markNamedPart(makeMesh('trooper_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('trooper_belt', beltGeo, matDark));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.054 * S, 0.026 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('belt_capacitor_buckle', buckleGeo, matCopper);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.48, 0.018 * S);
    const hipPouchGeo = makeRoundedBox(0.058 * S, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_capacitor_pouch_l', hipPouchGeo, matDark));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    hipPouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.036 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matCopper);
    pouchClasp.position.set(hipPouchPos[0] + 0.028 * S, hipPouchPos[1] + 0.018 * S, hipPouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.52, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.38, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.034 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('power_bandolier_strap', bandolierGeo, matCopper)));
    bandolierGeo.dispose();

    const chestOuterZ = torsoSpec.evalOuterAtY(L.torsoH * 0.72).rz;
    const coreHousingGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.062 * S, 0.014 * S], [0.052 * S, 0.026 * S], [0.036 * S, 0.026 * S], [0, 0.022 * S]
    ], 16);
    coreHousingGeo.rotateX(Math.PI * 0.5);
    const coreHousing = makeMesh('chest_dynamo_bezel', coreHousingGeo, matCopper);
    coreHousing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.72), chestOuterZ - 0.008 * S);
    trunk.upperTorsoHost.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.72), chestOuterZ + 0.016 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });
    const rCore = 0.036 * S;
    const coreOrbGeo = new THREE.SphereGeometry(rCore, 14, 10);
    coreOrbGeo.scale(1, 1, 0.65);
    corePivot.add(markNamedPart(makeMesh('chest_arc_core', coreOrbGeo, matArc, false)));
    coreOrbGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const vaneGeo = makeRoundedBox(0.010 * S, 0.032 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        const vane = makeMesh(`core_vane_${i}`, vaneGeo, matSteel, false);
        vane.position.set(Math.cos(ang) * 0.034 * S, Math.sin(ang) * 0.034 * S, 0.004 * S);
        vane.rotation.z = ang;
        corePivot.add(vane);
        vaneGeo.dispose();
    }

    const rGauge = 0.026 * S;
    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, 0.42, 0.004 * S);
    const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge * 1.12, 0], [rGauge * 1.12, 0.018 * S], [rGauge, 0.020 * S], [0, 0.020 * S]], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('chest_voltage_dial', gaugeBezelGeo, matSteel);
    gaugeBezel.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2] - 0.006 * S);
    gaugeBezel.rotation.y = 0.36;
    trunk.upperTorsoHost.add(gaugeBezel);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('decal_voltage_gauge', gaugeBezel, matGaugeDecal, [rGauge * 1.80, rGauge * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * 0.088 * S, trunk.toUpperTorsoY(L.torsoH - 0.004 * S), Math.sin(a) * 0.086 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 16, 10, { closed: true });
    trunk.upperTorsoHost.add(makeMesh('insulator_neck_collar', collarGeo, matCopper));
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matDark);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('trooper_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: arcHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: roleProfile.highlightStyle, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = new THREE.SphereGeometry(0.026 * L.headH, 10, 8);
        blushGeo.scale(1.4, 0.65, 0.45);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, vocoderFrame: matSteel, vocoderGlow: matArc
    }, {
        headH: L.headH,
        noseStyle: headgearStyle === 'tesla_dome' ? 'none' : 'chiseled_bridge',
        mouthStyle: headgearStyle === 'tesla_dome' ? 'visor_vocoder' : 'stoic_line',
        accentColor: arcHex
    });

    if (headgearStyle === 'tesla_dome') {
        const helmCfg = {
            style: 'eva_helmet', crownExpand: 1.15, sideExpand: 1.14, backExpand: 1.14,
            faceOpenHalfWDeg: 58, faceTopElevDeg: 38, faceBotElevDeg: -34
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('tesla_eva_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('tesla_dome_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.040 * S, 0.022 * S], [0.024 * S, 0.028 * S],
            [0.036 * S, 0.042 * S], [0.020 * S, 0.052 * S], [0.032 * S, 0.068 * S],
            [0.014 * S, 0.082 * S], [0.028 * S, 0.102 * S], [0.026 * S, 0.122 * S], [0, 0.132 * S]
        ], 14);
        const finialMesh = markNamedPart(makeMesh('helmet_tesla_finial', finialGeo, matCopper));
        finialMesh.position.set(0, L.headH * 0.46 + L.headH * 0.51, 0);
        trunk.headPivot.add(finialMesh);
        finialGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPodGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.018 * S], [0.036 * S, 0.036 * S], [0, 0.038 * S]], 12);
            earPodGeo.rotateZ(-sgn * Math.PI * 0.5);
            const earPod = makeMesh(`helmet_ear_pod_${sgn > 0 ? 'l' : 'r'}`, earPodGeo, matCopper);
            const ep = evalVinylHeadPoint(L.headH, sgn * 90, 2, 0.024 * S);
            earPod.position.set(ep[0], L.headH * 0.46 + ep[1], ep[2]);
            trunk.headPivot.add(earPod);
            earPodGeo.dispose();
        }
    } else if (headgearStyle === 'combat_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.14, sideExpand: 1.13, backExpand: 1.14,
            faceOpenHalfWDeg: 60, faceTopElevDeg: 34, faceBotElevDeg: -22
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('tesla_combat_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.56, 0], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, L.headH * 0.10, 0] });
        visorPivot.add(markNamedPart(makeMesh('combat_arc_visor', visorGeo, matGlass, false)));
        visorGeo.dispose();

        const antBase = evalVinylHeadPoint(L.headH, -88, 12, 0.026 * S);
        const antMesh = makeStrutBetween('helmet_whip_antenna', [antBase[0], L.headH * 0.46 + antBase[1], antBase[2]], [antBase[0] - 0.028 * S, L.headH * 0.46 + antBase[1] + 0.24 * S, antBase[2] - 0.03 * S], [0.012 * S, 0.005 * S], matCopper, { parent: trunk.headPivot });
        const antTipGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const antTip = makeMesh('antenna_arc_tip', antTipGeo, matArc, false);
        antTip.position.set(antBase[0] - 0.028 * S, L.headH * 0.46 + antBase[1] + 0.24 * S, antBase[2] - 0.03 * S);
        trunk.headPivot.add(antTip);
        antTipGeo.dispose();
        void antMesh;
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        for (const sgn of [-1, 1]) {
            const gPos = evalVinylHeadPoint(L.headH, sgn * 22, 30, 0.022 * S);
            const gRimGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.046 * S, 0.026 * S], [0.038 * S, 0.030 * S], [0, 0.024 * S]], 14);
            gRimGeo.rotateX(Math.PI * 0.5);
            const gRim = makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, gRimGeo, matCopper);
            gRim.position.set(gPos[0], L.headH * 0.46 + gPos[1], gPos[2] - 0.012 * S);
            gRim.rotation.set(-0.35, sgn * 0.28, 0);
            trunk.headPivot.add(gRim);
            gRimGeo.dispose();

            const gLensGeo = new THREE.SphereGeometry(0.034 * S, 12, 8);
            gLensGeo.scale(1, 1, 0.42);
            const gLens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, gLensGeo, matGlass, false);
            gLens.position.set(gPos[0], L.headH * 0.46 + gPos[1] + 0.004 * S, gPos[2] + 0.008 * S);
            gLens.rotation.set(-0.35, sgn * 0.28, 0);
            trunk.headPivot.add(gLens);
            gLensGeo.dispose();
        }
    }

    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packCenterZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.018 * S);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.3), 0.10);
    const packMesh = markNamedPart(makeMesh('tesla_generator_pack', packGeo, matSteel));
    packMesh.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const ventGeo = makeRecessedPanel(L.packW * 0.72, L.packH * 0.52, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const ventMesh = makeMesh('pack_rear_vent', ventGeo, matDark);
    ventMesh.position.set(0, packCenterY - 0.02 * S, packCenterZ - L.packD * 0.5 - 0.004 * S);
    trunk.upperTorsoHost.add(ventMesh);
    ventGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`pack_mount_bracket_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.075 * S, packCenterY + 0.05 * S, -L.torsoD * 0.42], [sgn * 0.075 * S, packCenterY + 0.05 * S, packCenterZ + 0.02 * S], 0.018 * S, matDark, { parent: trunk.upperTorsoHost });
    }

    const buildTeslaTower = (tag, baseX, tiltZ) => {
        const towerGroup = new THREE.Group();
        towerGroup.name = `tesla_tower_${tag}`;
        towerGroup.position.set(baseX, packCenterY + L.packH * 0.42, packCenterZ);
        towerGroup.rotation.z = tiltZ;
        trunk.upperTorsoHost.add(towerGroup);

        const rCoil = 0.032 * S;
        const spireGeo = makeLatheProfile([
            [0, -0.02 * S], [rCoil * 1.35, -0.02 * S], [rCoil * 1.25, 0.035 * S],
            [rCoil * 0.88, 0.045 * S], [rCoil * 1.10, 0.075 * S], [rCoil * 0.85, 0.095 * S],
            [rCoil * 1.06, 0.125 * S], [rCoil * 0.82, 0.145 * S], [rCoil * 0.96, L.towerH * 0.76],
            [rCoil * 0.58, L.towerH * 0.84], [0, L.towerH * 0.86]
        ], 14);
        towerGroup.add(markNamedPart(makeMesh(`coil_spire_${tag}`, spireGeo, matCopper)));
        spireGeo.dispose();

        const rToroid = 0.052 * S;
        const toroidPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            toroidPts.push([Math.cos(a) * rToroid, L.towerH * 0.88, Math.sin(a) * rToroid]);
        }
        const toroidGeo = makeTaperedTube(toroidPts, 0.018 * S, 16, 10, { closed: true });
        towerGroup.add(makeMesh(`coil_toroid_${tag}`, toroidGeo, matCopper));
        toroidGeo.dispose();

        const capOrbGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
        const capOrb = makeMesh(`coil_arc_node_${tag}`, capOrbGeo, matArc, false);
        capOrb.position.set(0, L.towerH * 0.90, 0);
        towerGroup.add(capOrb);
        capOrbGeo.dispose();

        const tipWorldX = baseX - Math.sin(tiltZ) * (L.towerH * 0.90);
        const tipWorldY = packCenterY + L.packH * 0.42 + Math.cos(tiltZ) * (L.towerH * 0.90);
        return [tipWorldX, tipWorldY, packCenterZ];
    };

    if (pauldronsTier === 1) {
        buildTeslaTower('center', 0, 0);
    } else {
        const tipL = buildTeslaTower('l', 0.088 * S, -0.22);
        const tipR = buildTeslaTower('r', -0.088 * S, 0.22);
        if (pauldronsTier === 3) {
            const arcGeo = makeLightningBoltGeo(tipL, tipR, { segments: 10, jaggedness: 0.024 * S, radius: 0.0065 * S, branches: 2, seed: 42 });
            const arcMesh = makeMesh('tesla_crown_arc', arcGeo, matArc, false);
            arcMesh.userData.allowFloat = true;
            trunk.upperTorsoHost.add(arcMesh);
            arcGeo.dispose();

            for (const sgn of [-1, 1]) {
                const cellGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.14 * S], [0.024 * S, 0.16 * S], [0, 0.16 * S]], 12);
                const cellMesh = makeMesh(`pack_capacitor_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matCopper);
                cellMesh.position.set(sgn * (L.packW * 0.5 + 0.022 * S), packCenterY - 0.07 * S, packCenterZ + 0.01 * S);
                trunk.upperTorsoHost.add(cellMesh);
                cellGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matSteel));
        cuffGeo.dispose();

        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const ringPts = [];
            const ringY = -L.lowerArmLen * (0.34 + rIdx * 0.28);
            const rWristCoil = 0.058 * S;
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rWristCoil, ringY, Math.sin(a) * rWristCoil]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.009 * S, 12, 8, { closed: true });
            arm.lowerAttachFrame.add(makeMesh(`wrist_coil_${side}_${rIdx}`, ringGeo, matCopper));
            ringGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDark, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matSteel);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const ribGeo = makeRoundedBox(pW * 0.72, 0.018 * S, 0.028 * S, 0.005 * S, 2, 2.2);
            const ribMesh = makeMesh(`pauldron_coil_rib_${side}`, ribGeo, matCopper);
            ribMesh.position.set(sgn * (pW * 0.34), 0.038 * S, 0);
            ribMesh.rotation.z = -sgn * 0.42;
            pPivot.add(ribMesh);
            ribGeo.dispose();

            if (pauldronsTier === 3) {
                const nubGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.034 * S], [0.024 * S, 0.048 * S], [0, 0.056 * S]], 10);
                const nubMesh = makeMesh(`pauldron_insulator_${side}`, nubGeo, matArc, false);
                nubMesh.position.set(sgn * (pW * 0.36), 0.042 * S, 0);
                nubMesh.rotation.z = -sgn * 0.32;
                pPivot.add(nubMesh);
                nubGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.082 * S, 0.078 * S, 0.042 * S, 0.018 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_armor_${side}`, kneeGeo, matSteel);
        kneePad.position.set(0, -0.024 * S, 0.048 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matDark, sole: matHair, hardware: matCopper }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.72, trunk.toUpperTorsoY(L.torsoH * 0.96), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('thruster_fx', trunk.upperTorsoHost, [0, packCenterY + L.packH * 0.42 + L.towerH * 0.90, packCenterZ], [0, Math.PI, 0], {
        accepts: ['vfx_thruster', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_trooper_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addCollider({
        name: 'col_tesla_pack', type: 'box', parentNode: trunk.upperTorsoHost,
        center: [0, packCenterY + L.packH * 0.15, packCenterZ],
        halfExtents: [L.packW * 0.55, (L.packH + L.towerH) * 0.5, L.packD * 0.65],
        layer: 'equipment'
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